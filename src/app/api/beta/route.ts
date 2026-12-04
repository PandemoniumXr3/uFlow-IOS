import { NextResponse } from "next/server";
import { register, storeKind, validate } from "@/lib/beta";
import { clientIp, limited } from "@/lib/rate-limit";

const json = (body: object, status: number) => NextResponse.json(body, { status });

export async function POST(req: Request) {
  if (!storeKind()) return json({ ok: false, error: "closed" }, 503);

  if (limited(`reg:${clientIp(req)}`, 10, 10 * 60_000)) return json({ ok: false, error: "rate" }, 429);
  if (Number(req.headers.get("content-length") ?? 0) > 8_000) return json({ ok: false, error: "invalid" }, 413);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }

  // Spam traps: a hidden field people never fill, and a minimum time on the form.
  const elapsed = Number(body.elapsed);
  if ((typeof body.company === "string" && body.company !== "") || !Number.isFinite(elapsed) || elapsed < 2500) {
    return json({ ok: false, error: "invalid" }, 400);
  }

  const v = validate(body);
  if (!v.ok) return json({ ok: false, error: "invalid", fields: v.errors }, 422);

  try {
    const result = await register(v.data);
    if (result === "duplicate") return json({ ok: false, error: "duplicate" }, 409);
    return json({ ok: true }, 201);
  } catch (e) {
    console.error("[beta] store error", e instanceof Error ? e.message : e);
    return json({ ok: false, error: "upstream" }, 502);
  }
}
