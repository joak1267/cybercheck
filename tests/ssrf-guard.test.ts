import { describe, it, expect } from "vitest";
import { isPrivateOrRestrictedIPv4, isPrivateOrRestrictedIPv6, validateScanTarget } from "../src/lib/scanner-engine/ssrf-guard";

describe("SSRFGuard - Anti-SSRF & Target Validation", () => {
  it("should detect private and restricted IPv4 addresses", () => {
    // Loopback
    expect(isPrivateOrRestrictedIPv4("127.0.0.1")).toBe(true);
    expect(isPrivateOrRestrictedIPv4("127.100.0.5")).toBe(true);

    // RFC 1918 Private
    expect(isPrivateOrRestrictedIPv4("10.0.0.1")).toBe(true);
    expect(isPrivateOrRestrictedIPv4("10.255.255.254")).toBe(true);
    expect(isPrivateOrRestrictedIPv4("172.16.0.1")).toBe(true);
    expect(isPrivateOrRestrictedIPv4("172.31.255.255")).toBe(true);
    expect(isPrivateOrRestrictedIPv4("192.168.1.1")).toBe(true);
    expect(isPrivateOrRestrictedIPv4("192.168.0.254")).toBe(true);

    // AWS/GCP/Azure Cloud Metadata (169.254.169.254)
    expect(isPrivateOrRestrictedIPv4("169.254.169.254")).toBe(true);
    expect(isPrivateOrRestrictedIPv4("169.254.0.1")).toBe(true);

    // 0.0.0.0
    expect(isPrivateOrRestrictedIPv4("0.0.0.0")).toBe(true);

    // Valid Public IPs
    expect(isPrivateOrRestrictedIPv4("8.8.8.8")).toBe(false);
    expect(isPrivateOrRestrictedIPv4("1.1.1.1")).toBe(false);
    expect(isPrivateOrRestrictedIPv4("142.250.190.46")).toBe(false);
  });

  it("should detect restricted IPv6 addresses", () => {
    expect(isPrivateOrRestrictedIPv6("::1")).toBe(true);
    expect(isPrivateOrRestrictedIPv6("fc00::1")).toBe(true);
    expect(isPrivateOrRestrictedIPv6("fe80::1")).toBe(true);
  });

  it("should reject malicious hostname inputs and command injection attempts", async () => {
    const r1 = await validateScanTarget("localhost");
    expect(r1.allowed).toBe(false);

    const r2 = await validateScanTarget("127.0.0.1");
    expect(r2.allowed).toBe(false);

    const r3 = await validateScanTarget("169.254.169.254");
    expect(r3.allowed).toBe(false);

    const r4 = await validateScanTarget("test.domain.com; rm -rf /");
    expect(r4.allowed).toBe(false);

    const r5 = await validateScanTarget("`whoami`.evil.com");
    expect(r5.allowed).toBe(false);
  });

  it("should allow valid public domains", async () => {
    const result = await validateScanTarget("google.com");
    expect(result.allowed).toBe(true);
    expect(result.cleanHost).toBe("google.com");
    expect(result.resolvedIp).toBeDefined();
  });
});
