import { describe, it, expect } from "vitest";
import { translateFinding } from "../src/lib/risk-engine/human-translator";

describe("Human Translation Engine (5 Questions Framework)", () => {
  it("should provide answers to all 5 key questions for DMARC_MISSING", () => {
    const translation = translateFinding(
      "DMARC_MISSING",
      "Falta DMARC",
      "CRITICAL",
      "EMAIL_SECURITY",
      "No TXT record found"
    );

    // 1. ¿Qué pasa?
    expect(translation.humanSummary).toBeDefined();
    expect(translation.humanSummary.length).toBeGreaterThan(20);

    // 2. ¿Por qué importa?
    expect(translation.businessImpact).toBeDefined();
    expect(translation.businessImpact).toContain("facturas");

    // 3. ¿Qué riesgo existe?
    expect(translation.riskDetails).toBeDefined();

    // 4. ¿Cómo lo corrijo?
    expect(translation.remediation).toBeDefined();
    expect(translation.remediation).toContain("v=DMARC1");

    // 5. ¿Qué prioridad tiene?
    expect(translation.priority).toBe("Inmediata (Hoy)");

    // Provider guides exist
    expect(translation.providerGuides.cloudflare).toBeDefined();
    expect(translation.providerGuides.googleWorkspace).toBeDefined();
  });
});
