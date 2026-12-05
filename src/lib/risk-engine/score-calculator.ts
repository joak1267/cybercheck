export interface RawFindingInput {
  code: string;
  category: "EMAIL_SECURITY" | "SSL_TLS" | "SECURITY_HEADERS" | "EXPOSURE" | "DNS" | "REPUTATION";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
}

export interface ScoreDeductionItem {
  code: string;
  category: string;
  severity: string;
  pointsDeducted: number;
  reason: string;
}

export interface SecurityScoreReport {
  score: number;
  grade: "A" | "B" | "C" | "D" | "F";
  statusText: "Blindado" | "Favorable" | "Riesgo Moderado" | "Riesgo Elevado" | "Crítico";
  colorHex: string;
  categoryScores: {
    emailSecurity: number;
    sslTls: number;
    securityHeaders: number;
    exposure: number;
    dns: number;
  };
  counts: {
    critical: number;
    high: number;
    medium: number;
    low: number;
    info: number;
    total: number;
  };
  ledger: ScoreDeductionItem[];
  summaryMessage: string;
}

// Fixed point penalty by severity with maximum bounds
const SEVERITY_BASE_PENALTIES: Record<string, number> = {
  CRITICAL: 22,
  HIGH: 12,
  MEDIUM: 6,
  LOW: 2,
  INFO: 0,
};

// Category weights for the breakdown (sum to 100)
const CATEGORY_MAX = {
  EMAIL_SECURITY: 30,
  SSL_TLS: 25,
  SECURITY_HEADERS: 20,
  EXPOSURE: 20,
  DNS: 5,
};

export function calculateSecurityScore(findings: RawFindingInput[]): SecurityScoreReport {
  let totalDeductions = 0;
  const ledger: ScoreDeductionItem[] = [];

  const counts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    info: 0,
    total: findings.length,
  };

  const categoryDeductions = {
    EMAIL_SECURITY: 0,
    SSL_TLS: 0,
    SECURITY_HEADERS: 0,
    EXPOSURE: 0,
    DNS: 0,
    REPUTATION: 0,
  };

  // Process unique codes to avoid double-penalizing the same exact flaw
  const seenCodes = new Set<string>();

  for (const finding of findings) {
    // Count severities
    const sev = finding.severity.toLowerCase() as keyof typeof counts;
    if (sev in counts && sev !== "total") {
      counts[sev]++;
    }

    if (seenCodes.has(finding.code)) continue;
    seenCodes.add(finding.code);

    const basePenalty = SEVERITY_BASE_PENALTIES[finding.severity] ?? 0;
    if (basePenalty > 0) {
      totalDeductions += basePenalty;
      categoryDeductions[finding.category] = (categoryDeductions[finding.category] || 0) + basePenalty;

      ledger.push({
        code: finding.code,
        category: finding.category,
        severity: finding.severity,
        pointsDeducted: basePenalty,
        reason: `Penalización por hallazgo de severidad ${finding.severity}`,
      });
    }
  }

  // Ensure score is clamped between 0 and 100
  const finalScore = Math.max(0, Math.min(100, Math.round(100 - totalDeductions)));

  // Calculate individual category sub-scores (0-100 normalized)
  const calcCatScore = (maxPoints: number, deducted: number) => {
    return Math.max(0, Math.min(100, Math.round(((maxPoints - Math.min(maxPoints, deducted)) / maxPoints) * 100)));
  };

  const categoryScores = {
    emailSecurity: calcCatScore(CATEGORY_MAX.EMAIL_SECURITY, categoryDeductions.EMAIL_SECURITY),
    sslTls: calcCatScore(CATEGORY_MAX.SSL_TLS, categoryDeductions.SSL_TLS),
    securityHeaders: calcCatScore(CATEGORY_MAX.SECURITY_HEADERS, categoryDeductions.SECURITY_HEADERS),
    exposure: calcCatScore(CATEGORY_MAX.EXPOSURE, categoryDeductions.EXPOSURE),
    dns: calcCatScore(CATEGORY_MAX.DNS, categoryDeductions.DNS),
  };

  // Determine grade and UX copy
  let grade: SecurityScoreReport["grade"] = "F";
  let statusText: SecurityScoreReport["statusText"] = "Crítico";
  let colorHex = "#f43f5e"; // Rose / Red
  let summaryMessage = "Se detectaron brechas graves de seguridad que facilitan ataques directos o suplantación.";

  if (finalScore >= 90) {
    grade = "A";
    statusText = "Blindado";
    colorHex = "#10b981"; // Emerald
    summaryMessage = "Excelente postura defensiva. Los activos analizados cumplen con los estándares de protección modernos.";
  } else if (finalScore >= 75) {
    grade = "B";
    statusText = "Favorable";
    colorHex = "#06b6d4"; // Cyan
    summaryMessage = "Buena seguridad general, aunque existen mejoras recomendadas para mitigar vectores oportunistas.";
  } else if (finalScore >= 60) {
    grade = "C";
    statusText = "Riesgo Moderado";
    colorHex = "#f59e0b"; // Amber
    summaryMessage = "Exposición intermedia. Se detectaron configuraciones deficientes que deben corregirse en los próximos días.";
  } else if (finalScore >= 40) {
    grade = "D";
    statusText = "Riesgo Elevado";
    colorHex = "#ea580c"; // Orange
    summaryMessage = "Riesgo alto de compromiso. Tu empresa carece de protecciones esenciales contra phishing o exposición de servicios.";
  }

  return {
    score: finalScore,
    grade,
    statusText,
    colorHex,
    categoryScores,
    counts,
    ledger,
    summaryMessage,
  };
}
