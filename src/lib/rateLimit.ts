interface RateEntry {
  timestamps: number[];
}

const store = new Map<string, RateEntry>();

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = store.get(key) ?? { timestamps: [] };
  const fresh = entry.timestamps.filter((t) => now - t < windowMs);

  if (fresh.length >= limit) {
    const oldest = fresh[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, { timestamps: fresh });
    return { allowed: false, retryAfterSec };
  }

  fresh.push(now);
  store.set(key, { timestamps: fresh });
  return { allowed: true, retryAfterSec: 0 };
}
