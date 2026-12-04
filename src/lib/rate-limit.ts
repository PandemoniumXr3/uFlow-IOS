/**
 * Best-effort, per-instance sliding-window limiter. Serverless instances don't
 * share memory, so this blunts bursts rather than guaranteeing a global limit.
 */
const buckets = new Map<string, number[]>();

export function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 10_000) buckets.clear();
  return hits.length > max;
}

export function clientIp(req: Request) {
  return req.headers.get("x-nf-client-connection-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}
