import { validateScanTarget } from "./ssrf-guard";
import { scanDnsAndEmailSecurity, DnsScanResult } from "./dns-scanner";
import { scanSslTls, SslScanResult } from "./ssl-scanner";
import { scanHttpHeaders, HeaderScanResult } from "./headers-scanner";
import { scanPublicPorts, PortScanResult } from "./port-scanner";
import { scanSubdomains, SubdomainDiscoveryResult } from "./subdomain-scanner";
import { scanSensitiveExposures, ExposureScanResult } from "./exposure-scanner";

export interface AggregatedScanOutput {
  targetDomain: string;
  resolvedIp?: string;
  durationMs: number;
  timestamp: string;
  dns: DnsScanResult;
  ssl: SslScanResult;
  headers: HeaderScanResult;
  ports: PortScanResult;
  subdomains: SubdomainDiscoveryResult;
  exposures: ExposureScanResult;
  collectedIssues: Array<{
    category: "EMAIL_SECURITY" | "SSL_TLS" | "SECURITY_HEADERS" | "EXPOSURE" | "DNS" | "REPUTATION";
    code: string;
    title: string;
    severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
    rawEvidence: string;
  }>;
}

export async function executeDefensiveScan(rawDomain: string): Promise<AggregatedScanOutput> {
  const startTime = Date.now();

  // 1. SSRF Guard Validation
  const validation = await validateScanTarget(rawDomain);
  if (!validation.allowed || !validation.cleanHost) {
    throw new Error(validation.reason || "El objetivo no está permitido para escaneo.");
  }

  const cleanDomain = validation.cleanHost;
  const ipAddress = validation.resolvedIp;

  // 2. Run scanners concurrently with controlled timeouts
  const [dnsResult, sslResult, headersResult, portsResult, subdomainsResult, exposuresResult] = await Promise.all([
    scanDnsAndEmailSecurity(cleanDomain).catch((err) => ({
      hasMx: false,
      mxRecords: [],
      spfValid: false,
      dmarcValid: false,
      dkimFound: false,
      hasCaa: false,
      caaRecords: [],
      nameServers: [],
      issues: [
        {
          code: "DNS_SCAN_ERROR",
          title: "Error al consultar DNS",
          severity: "LOW" as const,
          rawEvidence: String(err),
        },
      ],
    })),
    scanSslTls(cleanDomain).catch((err) => ({
      valid: false,
      subjectAltNames: [],
      issues: [
        {
          code: "SSL_SCAN_ERROR",
          title: "Error al inspeccionar SSL",
          severity: "MEDIUM" as const,
          rawEvidence: String(err),
        },
      ],
    })),
    scanHttpHeaders(cleanDomain).catch((err) => ({
      enforcesHttps: false,
      hsts: { present: false },
      csp: { present: false },
      xFrameOptions: { present: false },
      xContentTypeOptions: { present: false },
      referrerPolicy: { present: false },
      permissionsPolicy: { present: false },
      serverTokens: {},
      issues: [
        {
          code: "HEADERS_SCAN_ERROR",
          title: "Error al inspeccionar cabeceras HTTP",
          severity: "LOW" as const,
          rawEvidence: String(err),
        },
      ],
    })),
    scanPublicPorts(ipAddress || cleanDomain).catch((err) => ({
      openPorts: [],
      issues: [
        {
          code: "PORT_SCAN_ERROR",
          title: "Error al verificar puertos",
          severity: "LOW" as const,
          rawEvidence: String(err),
        },
      ],
    })),
    scanSubdomains(cleanDomain).catch(() => ({ discovered: [] })),
    scanSensitiveExposures(cleanDomain).catch(() => ({
      envExposed: false,
      gitExposed: false,
      hasSecurityTxt: false,
      issues: [],
    })),
  ]);

  // 3. Aggregate all collected issues with categorized tagging
  const collectedIssues: AggregatedScanOutput["collectedIssues"] = [];

  for (const issue of dnsResult.issues) {
    collectedIssues.push({
      category: issue.code.startsWith("SPF") || issue.code.startsWith("DMARC") ? "EMAIL_SECURITY" : "DNS",
      ...issue,
    });
  }

  for (const issue of sslResult.issues) {
    collectedIssues.push({
      category: "SSL_TLS",
      ...issue,
    });
  }

  for (const issue of headersResult.issues) {
    collectedIssues.push({
      category: "SECURITY_HEADERS",
      ...issue,
    });
  }

  for (const issue of portsResult.issues) {
    collectedIssues.push({
      category: "EXPOSURE",
      ...issue,
    });
  }

  for (const issue of exposuresResult.issues) {
    collectedIssues.push({
      category: "EXPOSURE",
      ...issue,
    });
  }

  const durationMs = Date.now() - startTime;

  return {
    targetDomain: cleanDomain,
    resolvedIp: ipAddress,
    durationMs,
    timestamp: new Date().toISOString(),
    dns: dnsResult,
    ssl: sslResult,
    headers: headersResult,
    ports: portsResult,
    subdomains: subdomainsResult,
    exposures: exposuresResult,
    collectedIssues,
  };
}
