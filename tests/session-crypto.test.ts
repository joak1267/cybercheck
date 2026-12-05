import { describe, it, expect } from "vitest";
import { signSessionToken, verifySessionToken } from "../src/lib/session-crypto";

const TEST_SECRET = "super-secret-key-for-vitest-123456";
const SAMPLE_USER = {
  userId: "user-123",
  email: "analyst@empresa.com",
  name: "Analista Demo",
  organizationId: "org-456",
  organizationName: "Empresa Demo",
  role: "SECURITY_ANALYST",
};

describe("Session Crypto (HMAC-SHA256)", () => {
  it("signs and verifies a valid session token", () => {
    const token = signSessionToken(SAMPLE_USER, 3600, TEST_SECRET);
    const verified = verifySessionToken(token, TEST_SECRET);

    expect(verified).not.toBeNull();
    expect(verified?.userId).toBe(SAMPLE_USER.userId);
    expect(verified?.organizationId).toBe(SAMPLE_USER.organizationId);
    expect(verified?.role).toBe("SECURITY_ANALYST");
  });

  it("rejects a token with tampered payload (privilege escalation attempt)", () => {
    const token = signSessionToken(SAMPLE_USER, 3600, TEST_SECRET);
    const [, sig] = token.split(".");

    const forgedPayload = Buffer.from(
      JSON.stringify({ ...SAMPLE_USER, role: "OWNER" }),
      "utf-8"
    ).toString("base64url");

    const forgedToken = `${forgedPayload}.${sig}`;
    expect(verifySessionToken(forgedToken, TEST_SECRET)).toBeNull();
  });

  it("rejects a token signed with a different secret", () => {
    const token = signSessionToken(SAMPLE_USER, 3600, TEST_SECRET);
    expect(verifySessionToken(token, "wrong-secret-key-123456")).toBeNull();
  });

  it("rejects an expired token", () => {
    const token = signSessionToken(SAMPLE_USER, -10, TEST_SECRET);
    expect(verifySessionToken(token, TEST_SECRET)).toBeNull();
  });

  it("rejects malformed or unsigned base64 cookies", () => {
    const unsignedCookie = Buffer.from(JSON.stringify(SAMPLE_USER)).toString("base64");
    expect(verifySessionToken(unsignedCookie, TEST_SECRET)).toBeNull();
    expect(verifySessionToken("", TEST_SECRET)).toBeNull();
    expect(verifySessionToken("a.b.c", TEST_SECRET)).toBeNull();
  });
});
