import dns from "dns/promises";

export interface DnsScanResult {
  hasMx: boolean;
  mxRecords: Array<{ exchange: string; priority: number }>;
  spfRecord?: string;
  spfValid: boolean;
  spfPolicy?: "strict" | "softfail" | "neutral" | "permissive";
  dmarcRecord?: string;
  dmarcValid: boolean;
  dmarcPolicy?: "none" | "quarantine" | "reject";
  dmarcPct?: number;
  dkimFound: boolean;
  dkimSelector?: string;
  hasCaa: boolean;
  caaRecords: Array<{ critical: number; issue?: string; issuewild?: string; iodef?: string }>;
  nameServers: string[];
  issues: Array<{
    code: string;
    title: string;
    severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
    rawEvidence: string;
  }>;
}

export async function scanDnsAndEmailSecurity(domain: string): Promise<DnsScanResult> {
  const result: DnsScanResult = {
    hasMx: false,
    mxRecords: [],
    spfValid: false,
    dmarcValid: false,
    dkimFound: false,
    hasCaa: false,
    caaRecords: [],
    nameServers: [],
    issues: [],
  };

  // 1. Name Servers
  try {
    const ns = await dns.resolveNs(domain);
    result.nameServers = ns;
  } catch {
    result.nameServers = [];
  }

  // 2. MX Records (Corporate Mail)
  try {
    const mx = await dns.resolveMx(domain);
    result.mxRecords = mx.sort((a, b) => a.priority - b.priority);
    result.hasMx = mx.length > 0;
  } catch {
    result.hasMx = false;
  }

  // 3. SPF Record via TXT lookup
  try {
    const txtRecords = await dns.resolveTxt(domain);
    const flatTxt = txtRecords.map((chunk) => chunk.join(""));
    const spf = flatTxt.find((txt) => txt.startsWith("v=spf1"));

    if (spf) {
      result.spfRecord = spf;
      result.spfValid = true;

      if (spf.includes("-all")) {
        result.spfPolicy = "strict";
      } else if (spf.includes("~all")) {
        result.spfPolicy = "softfail";
      } else if (spf.includes("?all")) {
        result.spfPolicy = "neutral";
      } else if (spf.includes("+all")) {
        result.spfPolicy = "permissive";
        result.issues.push({
          code: "SPF_PERMISSIVE_ALL",
          title: "Registro SPF excesivamente permisivo (+all)",
          severity: "HIGH",
          rawEvidence: spf,
        });
      }
    } else {
      if (result.hasMx) {
        result.issues.push({
          code: "SPF_MISSING",
          title: "Ausencia de registro SPF con correo activo",
          severity: "HIGH",
          rawEvidence: "No se encontró ningún registro TXT v=spf1 en el dominio.",
        });
      } else {
        result.issues.push({
          code: "SPF_MISSING_NO_MX",
          title: "Ausencia de registro defensivo SPF",
          severity: "MEDIUM",
          rawEvidence: "No hay registro SPF configurado.",
        });
      }
    }
  } catch {
    result.issues.push({
      code: "SPF_LOOKUP_FAILED",
      title: "No se pudo consultar el registro SPF",
      severity: "LOW",
      rawEvidence: "Fallo en consulta DNS TXT.",
    });
  }

  // 4. DMARC Record via _dmarc.<domain>
  try {
    const dmarcHost = `_dmarc.${domain}`;
    const dmarcTxt = await dns.resolveTxt(dmarcHost);
    const flatDmarc = dmarcTxt.map((chunk) => chunk.join(""));
    const dmarcRecord = flatDmarc.find((txt) => txt.startsWith("v=DMARC1"));

    if (dmarcRecord) {
      result.dmarcRecord = dmarcRecord;
      result.dmarcValid = true;

      const policyMatch = dmarcRecord.match(/p=([a-zA-Z]+)/);
      const policy = policyMatch ? (policyMatch[1].toLowerCase() as "none" | "quarantine" | "reject") : undefined;
      result.dmarcPolicy = policy;

      const pctMatch = dmarcRecord.match(/pct=([0-9]+)/);
      result.dmarcPct = pctMatch ? parseInt(pctMatch[1], 10) : 100;

      if (policy === "none") {
        result.issues.push({
          code: "DMARC_POLICY_NONE",
          title: "Política DMARC en modo pasivo (p=none)",
          severity: "HIGH",
          rawEvidence: dmarcRecord,
        });
      } else if (policy === "quarantine") {
        result.issues.push({
          code: "DMARC_POLICY_QUARANTINE",
          title: "Política DMARC intermedia (p=quarantine)",
          severity: "LOW",
          rawEvidence: dmarcRecord,
        });
      }
    } else {
      result.issues.push({
        code: "DMARC_MISSING",
        title: result.hasMx
          ? "Ausencia crítica de política DMARC (Riesgo inminente de suplantación/spoofing)"
          : "Ausencia de política DMARC",
        severity: result.hasMx ? "CRITICAL" : "HIGH",
        rawEvidence: "No se encontró registro TXT en _dmarc." + domain,
      });
    }
  } catch {
    result.issues.push({
      code: "DMARC_MISSING",
      title: result.hasMx
        ? "Ausencia crítica de política DMARC (Riesgo inminente de suplantación/spoofing)"
        : "Ausencia de política DMARC",
      severity: result.hasMx ? "CRITICAL" : "HIGH",
      rawEvidence: `Consulta TXT en _dmarc.${domain} no devolvió registros.`,
    });
  }

  // 5. DKIM Selectors check (common selectors)
  const commonSelectors = ["google", "selector1", "default", "k1", "mail", "s1", "smtp"];
  for (const selector of commonSelectors) {
    try {
      const dkimHost = `${selector}._domainkey.${domain}`;
      const dkimTxt = await dns.resolveTxt(dkimHost);
      const flat = dkimTxt.map((c) => c.join(""));
      const isDkim = flat.some((t) => t.includes("v=DKIM1") || t.includes("p="));
      if (isDkim) {
        result.dkimFound = true;
        result.dkimSelector = selector;
        break;
      }
    } catch {
      // Selector not found, continue checking
    }
  }

  // 6. CAA Records (Certificate Authority Authorization)
  try {
    const caa = await dns.resolveCaa(domain);
    if (caa && caa.length > 0) {
      result.hasCaa = true;
      result.caaRecords = caa;
    } else {
      result.issues.push({
        code: "CAA_MISSING",
        title: "Ausencia de registro de autorización de certificados (CAA)",
        severity: "LOW",
        rawEvidence: "No hay registros CAA que restrinjan qué autoridades emisoras pueden generar certificados para este dominio.",
      });
    }
  } catch {
    result.issues.push({
      code: "CAA_MISSING",
      title: "Ausencia de registro de autorización de certificados (CAA)",
      severity: "LOW",
      rawEvidence: "No hay registros CAA configurados.",
    });
  }

  return result;
}
