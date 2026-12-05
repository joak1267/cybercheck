export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface BucketEntry {
  timestamps: number[];
}

export class SlidingWindowRateLimiter {
  private store = new Map<string, BucketEntry>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, now: number = Date.now()): RateLimitResult {
    const windowStart = now - this.windowMs;
    const entry = this.store.get(key) ?? { timestamps: [] };

    entry.timestamps = entry.timestamps.filter((ts) => ts > windowStart);

    if (entry.timestamps.length >= this.maxRequests) {
      const oldestInWindow = entry.timestamps[0];
      const retryAfterMs = Math.max(oldestInWindow + this.windowMs - now, 1000);
      this.store.set(key, entry);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    entry.timestamps.push(now);
    this.store.set(key, entry);

    // Opportunistic cleanup to prevent unbounded memory growth
    if (this.store.size > 1000) {
      for (const [k, v] of this.store.entries()) {
        if (v.timestamps.every((ts) => ts <= windowStart)) {
          this.store.delete(k);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(this.maxRequests - entry.timestamps.length, 0),
      retryAfterSeconds: 0,
    };
  }

  reset(key?: string): void {
    if (key) {
      this.store.delete(key);
    } else {
      this.store.clear();
    }
  }
}

// Shared limiters for critical endpoints
export const loginRateLimiter = new SlidingWindowRateLimiter(10, 15 * 60 * 1000); // 10 attempts / 15 min
export const scanRateLimiter = new SlidingWindowRateLimiter(5, 5 * 60 * 1000); // 5 scans / 5 min

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}
