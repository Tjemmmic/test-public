/**
 * Minimal in-memory fixed-window rate limiter. Tracks a request count per key
 * within a rolling window and reports whether a new request may proceed. Not
 * distributed — per-process only, which is sufficient for the single-instance
 * demo service.
 */
interface WindowState {
  count: number;
  resetAt: number;
}

/** Window length and per-key request cap. */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;

const windows = new Map<string, WindowState>();

/**
 * Whether a request keyed by `key` is within the rate limit; records the hit.
 * A key gets a fresh window on its first request (or after the prior window
 * expires) and is rejected once it exceeds {@link MAX_PER_WINDOW} within it.
 */
export function allowRequest(key: string, now: number = Date.now()): boolean {
  const existing = windows.get(key);
  if (!existing || now >= existing.resetAt) {
    windows.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (existing.count >= MAX_PER_WINDOW) {
    return false;
  }
  existing.count += 1;
  return true;
}
