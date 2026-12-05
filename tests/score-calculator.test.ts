import { describe, it, expect } from "vitest";
import { calculateSecurityScore, RawFindingInput } from "../src/lib/risk-engine/score-calculator";

describe("Risk Engine - Security Score Calculation", () => {
  it("should return 100 and Grade A when no findings are detected", () => {
    const report = calculateSecurityScore([]);
    expect(report.score).toBe(100);
    expect(report.grade).toBe("A");
    expect(report.statusText).toBe("Blindado");
    expect(report.counts.total).toBe(0);
    expect(report.ledger.length).toBe(0);
  });

  it("should penalize appropriately for critical and high findings", () => {
    const findings: RawFindingInput[] = [
      { code: "DMARC_MISSING", category: "EMAIL_SECURITY", severity: "CRITICAL" }, // -22
      { code: "PORT_3306_EXPOSED", category: "EXPOSURE", severity: "CRITICAL" },    // -22
      { code: "HSTS_MISSING", category: "SECURITY_HEADERS", severity: "HIGH" },       // -12
    ];

    const report = calculateSecurityScore(findings);
    // 100 - (22 + 22 + 12) = 44
    expect(report.score).toBe(44);
    expect(report.grade).toBe("D");
    expect(report.statusText).toBe("Riesgo Elevado");
    expect(report.counts.critical).toBe(2);
    expect(report.counts.high).toBe(1);
    expect(report.ledger.length).toBe(3);
  });

  it("should never produce a score below 0 (clamped)", () => {
    const manyCriticals: RawFindingInput[] = [
      { code: "C1", category: "EMAIL_SECURITY", severity: "CRITICAL" },
      { code: "C2", category: "SSL_TLS", severity: "CRITICAL" },
      { code: "C3", category: "SECURITY_HEADERS", severity: "CRITICAL" },
      { code: "C4", category: "EXPOSURE", severity: "CRITICAL" },
      { code: "C5", category: "EXPOSURE", severity: "CRITICAL" },
      { code: "C6", category: "EXPOSURE", severity: "CRITICAL" },
    ];

    const report = calculateSecurityScore(manyCriticals);
    expect(report.score).toBe(0);
    expect(report.grade).toBe("F");
    expect(report.statusText).toBe("Crítico");
  });
});
