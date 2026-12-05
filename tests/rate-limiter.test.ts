import { describe, it, expect } from "vitest";
import { SlidingWindowRateLimiter } from "../src/lib/rate-limiter";

describe("SlidingWindowRateLimiter", () => {
  it("allows requests up to the limit and blocks subsequent ones", () => {
    const limiter = new SlidingWindowRateLimiter(3, 60_000);
    const t0 = 1_000_000;

    expect(limiter.check("ip:1.2.3.4", t0).allowed).toBe(true);
    expect(limiter.check("ip:1.2.3.4", t0 + 1000).allowed).toBe(true);
    expect(limiter.check("ip:1.2.3.4", t0 + 2000).allowed).toBe(true);

    const blocked = limiter.check("ip:1.2.3.4", t0 + 3000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("resets allowance after the sliding window expires", () => {
    const limiter = new SlidingWindowRateLimiter(2, 10_000);
    const t0 = 1_000_000;

    expect(limiter.check("org:1", t0).allowed).toBe(true);
    expect(limiter.check("org:1", t0 + 1000).allowed).toBe(true);
    expect(limiter.check("org:1", t0 + 2000).allowed).toBe(false);

    // After window passes for t0
    expect(limiter.check("org:1", t0 + 10_001).allowed).toBe(true);
  });

  it("isolates limits per key", () => {
    const limiter = new SlidingWindowRateLimiter(1, 60_000);
    const t0 = 1_000_000;

    expect(limiter.check("org:A", t0).allowed).toBe(true);
    expect(limiter.check("org:A", t0 + 100).allowed).toBe(false);
    expect(limiter.check("org:B", t0 + 100).allowed).toBe(true);
  });
});
