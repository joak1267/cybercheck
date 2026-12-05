import { describe, it, expect } from "vitest";
import { analyzePhishingMessage } from "../src/lib/risk-engine/phishing-analyzer";

describe("Phishing Analyzer Engine", () => {
  it("should detect high risk in coercive financial phishing message with suspicious links", () => {
    const maliciousMsg =
      "URGENTE BANCO SANTANDER: Su cuenta ha sido bloqueada temporalmente por actividad sospechosa. " +
      "Tiene un plazo de 24 horas para ingresar a http://bit.ly/santander-seguro-login y verificar sus credenciales y contraseñas. " +
      "Evite el cierre definitivo de su cuenta bancaria.";

    const result = analyzePhishingMessage(maliciousMsg);
    expect(result.riskScore).toBeGreaterThanOrEqual(75);
    expect(result.riskLevel).toBe("CRÍTICO");
    expect(result.indicators.length).toBeGreaterThanOrEqual(3);

    // Verify presence of required indicator types
    const types = result.indicators.map((i) => i.type);
    expect(types).toContain("URGENCY");
    expect(types).toContain("SUSPICIOUS_URL");
    expect(types).toContain("CREDENTIAL_THEFT");
  });

  it("should give low score to a standard benign business email", () => {
    const benignMsg =
      "Hola equipo, adjunto la minuta de la reunión de ayer sobre el lanzamiento del nuevo catálogo. " +
      "Por favor revísenla cuando puedan para coordinar la llamada del próximo jueves. Saludos cordiales.";

    const result = analyzePhishingMessage(benignMsg);
    expect(result.riskScore).toBe(0);
    expect(result.riskLevel).toBe("BAJO");
    expect(result.indicators.length).toBe(0);
  });
});
