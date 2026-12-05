import { describe, it, expect } from "vitest";
import {
  scanSensitiveExposures,
  redactEnvEvidence,
  ProbeFetcher,
} from "../src/lib/scanner-engine/exposure-scanner";

describe("Passive Exposure Scanner (.env, .git/HEAD, security.txt)", () => {
  it("detects real exposed .env and .git/HEAD and redacts secret values", async () => {
    const mockFetcher: ProbeFetcher = async (url) => {
      if (url.endsWith("/.env")) {
        return {
          status: 200,
          contentType: "text/plain",
          body: "NODE_ENV=production\nDATABASE_URL=postgres://admin:supersecret@db:5432/prod\nJWT_SECRET=my-secret-key",
        };
      }
      if (url.endsWith("/.git/HEAD")) {
        return {
          status: 200,
          contentType: "text/plain",
          body: "ref: refs/heads/main\n",
        };
      }
      return {
        status: 200,
        contentType: "text/plain",
        body: "Contact: mailto:security@ejemplo.com\nExpires: 2027-12-31T00:00:00Z",
      };
    };

    const res = await scanSensitiveExposures("ejemplo.com", 1000, mockFetcher);
    expect(res.envExposed).toBe(true);
    expect(res.gitExposed).toBe(true);
    expect(res.hasSecurityTxt).toBe(true);

    const envIssue = res.issues.find((i) => i.code === "ENV_FILE_EXPOSED");
    expect(envIssue?.severity).toBe("CRITICAL");
    expect(envIssue?.rawEvidence).toContain("DATABASE_URL=[REDACTED]");
    expect(envIssue?.rawEvidence).not.toContain("supersecret");

    const gitIssue = res.issues.find((i) => i.code === "GIT_REPO_EXPOSED");
    expect(gitIssue?.severity).toBe("CRITICAL");
  });

  it("avoids false positives on SPA soft-404 HTML pages returning 200 OK", async () => {
    const mockFetcher: ProbeFetcher = async () => ({
      status: 200,
      contentType: "text/html; charset=utf-8",
      body: "<!DOCTYPE html><html><head><title>App</title></head><body>Not found</body></html>",
    });

    const res = await scanSensitiveExposures("spa-ejemplo.com", 1000, mockFetcher);
    expect(res.envExposed).toBe(false);
    expect(res.gitExposed).toBe(false);
    expect(res.hasSecurityTxt).toBe(false);
    expect(res.issues.map((i) => i.code)).toEqual(["SECURITY_TXT_MISSING"]);
  });

  it("handles network timeouts/failures gracefully", async () => {
    const mockFetcher: ProbeFetcher = async () => null;
    const res = await scanSensitiveExposures("unreachable.invalid", 500, mockFetcher);
    expect(res.envExposed).toBe(false);
    expect(res.gitExposed).toBe(false);
    expect(res.hasSecurityTxt).toBe(false);
  });

  it("redacts all KEY=VALUE lines safely", () => {
    const redacted = redactEnvEvidence("# comment\nAPI_KEY=12345\nPORT=3000");
    expect(redacted).toContain("# comment");
    expect(redacted).toContain("API_KEY=[REDACTED]");
    expect(redacted).not.toContain("12345");
  });
});
