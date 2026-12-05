export interface SecurityStateChange {
  type: "SCORE_DROP" | "NEW_EXPOSURE" | "CERT_EXPIRING" | "DNS_CHANGE" | "NEW_SUBDOMAIN" | "IMPROVEMENT" | "INFO";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "INFO";
  title: string;
  description: string;
  previousValue?: string | number;
  currentValue?: string | number;
}

export interface MonitoringDiffResult {
  hasChanges: boolean;
  scoreDelta: number;
  alerts: SecurityStateChange[];
}

export function detectPostureChanges(
  previousScan: {
    score: number;
    openPorts?: number[];
    sslDaysRemaining?: number;
    subdomains?: string[];
    dmarcPolicy?: string;
  } | null,
  currentScan: {
    score: number;
    openPorts: number[];
    sslDaysRemaining?: number;
    subdomains: string[];
    dmarcPolicy?: string;
  }
): MonitoringDiffResult {
  const alerts: SecurityStateChange[] = [];

  if (!previousScan) {
    return {
      hasChanges: false,
      scoreDelta: 0,
      alerts: [
        {
          type: "INFO",
          severity: "INFO",
          title: "Línea base de seguridad establecida",
          description: `Se registró la primera evaluación defensiva con un Security Score inicial de ${currentScan.score}/100.`,
          currentValue: currentScan.score,
        },
      ],
    };
  }

  const scoreDelta = currentScan.score - previousScan.score;

  // 1. Score drop alert
  if (scoreDelta < 0) {
    alerts.push({
      type: "SCORE_DROP",
      severity: scoreDelta <= -15 ? "CRITICAL" : "HIGH",
      title: `Alerta: El Security Score se redujo en ${Math.abs(scoreDelta)} puntos`,
      description: `La postura defensiva cayó de ${previousScan.score} a ${currentScan.score}/100 debido a nuevas exposiciones detectadas.`,
      previousValue: previousScan.score,
      currentValue: currentScan.score,
    });
  } else if (scoreDelta > 0) {
    alerts.push({
      type: "IMPROVEMENT",
      severity: "INFO",
      title: `Mejora de seguridad: Score aumentó en +${scoreDelta} puntos`,
      description: `El Security Score subió a ${currentScan.score}/100 tras la resolución de hallazgos previos.`,
      previousValue: previousScan.score,
      currentValue: currentScan.score,
    });
  }

  // 2. New port exposure
  const prevPorts = new Set(previousScan.openPorts || []);
  const newlyExposed = currentScan.openPorts.filter((p) => !prevPorts.has(p));
  if (newlyExposed.length > 0) {
    alerts.push({
      type: "NEW_EXPOSURE",
      severity: "CRITICAL",
      title: `Nueva exposición pública detectada: Puertos ${newlyExposed.join(", ")}`,
      description: `Se detectaron nuevos servicios escuchando conexiones en la red pública que no estaban presentes en el escaneo anterior.`,
      currentValue: newlyExposed.join(", "),
    });
  }

  // 3. SSL Expiration alert
  if (currentScan.sslDaysRemaining !== undefined) {
    if (currentScan.sslDaysRemaining <= 14 && (previousScan.sslDaysRemaining || 999) > 14) {
      alerts.push({
        type: "CERT_EXPIRING",
        severity: "HIGH",
        title: `Certificado SSL próximo a vencer (${currentScan.sslDaysRemaining} días)`,
        description: `El certificado digital expira pronto y requiere renovación para evitar caídas de servicio.`,
        currentValue: `${currentScan.sslDaysRemaining} días`,
      });
    }
  }

  // 4. New Subdomains
  const prevSubs = new Set(previousScan.subdomains || []);
  const newSubs = currentScan.subdomains.filter((s) => !prevSubs.has(s));
  if (newSubs.length > 0) {
    alerts.push({
      type: "NEW_SUBDOMAIN",
      severity: "MEDIUM",
      title: `Nuevos subdominios descubiertos (${newSubs.length})`,
      description: `Se encontraron nuevos nombres de host vinculados a la organización: ${newSubs.slice(0, 3).join(", ")}${newSubs.length > 3 ? "..." : ""}`,
      currentValue: newSubs.join(", "),
    });
  }

  // 5. DMARC Policy Degradation
  if (previousScan.dmarcPolicy && currentScan.dmarcPolicy) {
    if (previousScan.dmarcPolicy !== "none" && currentScan.dmarcPolicy === "none") {
      alerts.push({
        type: "DNS_CHANGE",
        severity: "HIGH",
        title: "Degradación en la política DMARC",
        description: `La política de protección de correo se relajó a 'none', eliminando el bloqueo automático de correos fraudulentos.`,
        previousValue: previousScan.dmarcPolicy,
        currentValue: currentScan.dmarcPolicy,
      });
    }
  }

  return {
    hasChanges: alerts.length > 0,
    scoreDelta,
    alerts,
  };
}
