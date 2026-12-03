// Simple per-IP sliding-window limiter. It lives in memory, so each serverless
// instance keeps its own counts — fine to start. For stronger protection, swap in
// Upstash Redis (@upstash/ratelimit) or Vercel's firewall rate limiting.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;
const hits = new Map<string, number[]>();

export function rateLimit(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}
