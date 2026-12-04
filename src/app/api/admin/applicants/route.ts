import { NextResponse } from "next/server";
import { STATUSES, adminEnabled, checkAdmin, listApplicants, removeApplicant, setStatus, type ApplicantStatus } from "@/lib/beta";
import { clientIp, limited } from "@/lib/rate-limit";

/** Returns a response when the request must be rejected, or null when it's authorised. */
function guard(req: Request) {
  if (!adminEnabled()) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (limited(`admin:${clientIp(req)}`, 60, 60_000)) return NextResponse.json({ error: "rate" }, { status: 429 });
  if (!checkAdmin(req.headers.get("authorization"))) {
    // Slow down guessing a little more after each failure.
    if (limited(`adminfail:${clientIp(req)}`, 8, 15 * 60_000)) return NextResponse.json({ error: "rate" }, { status: 429 });
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET(req: Request) {
  const deny = guard(req);
  if (deny) return deny;
  return NextResponse.json({ applicants: await listApplicants() });
}

export async function PATCH(req: Request) {
  const deny = guard(req);
  if (deny) return deny;
  const { id, status } = (await req.json().catch(() => ({}))) as { id?: string; status?: string };
  if (!id || !STATUSES.includes(status as ApplicantStatus)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const row = await setStatus(id, status as ApplicantStatus);
  return row ? NextResponse.json({ applicant: row }) : NextResponse.json({ error: "not_found" }, { status: 404 });
}

export async function DELETE(req: Request) {
  const deny = guard(req);
  if (deny) return deny;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "invalid" }, { status: 400 });
  return (await removeApplicant(id))
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "not_found" }, { status: 404 });
}
