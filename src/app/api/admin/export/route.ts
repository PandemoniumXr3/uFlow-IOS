import { NextResponse } from "next/server";
import { adminEnabled, checkAdmin, listApplicants, toCsv } from "@/lib/beta";

export async function GET(req: Request) {
  if (!adminEnabled()) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (!checkAdmin(req.headers.get("authorization"))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(toCsv(await listApplicants()), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="uflow-beta-applicants-${date}.csv"`,
      "cache-control": "no-store",
    },
  });
}
