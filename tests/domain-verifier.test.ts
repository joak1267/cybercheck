import { describe, it, expect } from "vitest";
import {
  buildVerificationTxtRecord,
  verifyDomainOwnershipTxt,
} from "../src/lib/scanner-engine/domain-verifier";

describe("DNS TXT Domain Ownership Verifier", () => {
  it("verifies domain when expected TXT record is present", async () => {
    const token = "abc-123-token";
    const mockResolver = async () => [
      ["v=spf1 include:_spf.google.com ~all"],
      [buildVerificationTxtRecord(token)],
    ];

    const result = await verifyDomainOwnershipTxt("ejemplo.com", token, mockResolver);
    expect(result.verified).toBe(true);
    expect(result.expectedRecord).toBe("cybercheck-verify=abc-123-token");
  });

  it("rejects domain when TXT record does not match", async () => {
    const mockResolver = async () => [["v=spf1 -all"], ["cybercheck-verify=other-token"]];

    const result = await verifyDomainOwnershipTxt("ejemplo.com", "expected-token", mockResolver);
    expect(result.verified).toBe(false);
    expect(result.foundRecords.length).toBe(2);
  });

  it("handles DNS lookup failures gracefully", async () => {
    const mockResolver = async () => {
      throw new Error("ENOTFOUND");
    };

    const result = await verifyDomainOwnershipTxt("inexistente.invalid", "tok", mockResolver);
    expect(result.verified).toBe(false);
    expect(result.reason).toContain("ENOTFOUND");
  });
});
