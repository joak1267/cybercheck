import https from "https";
import http from "http";

export interface HeaderScanResult {
  statusCode?: number;
  finalUrl?: string;
  enforcesHttps: boolean;
  hsts: { present: boolean; raw?: string; maxAge?: number; includeSubDomains?: boolean; preload?: boolean };
  csp: { present: boolean; raw?: string };
  xFrameOptions: { present: boolean; raw?: string };
  xContentTypeOptions: { present: boolean; raw?: string };
  referrerPolicy: { present: boolean; raw?: string };
  permissionsPolicy: { present: boolean; raw?: string };
  serverTokens: { server?: string; poweredBy?: string; aspNet?: string };
  issues: Array<{
    code: string;
    title: string;
    severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
    rawEvidence: string;
  }>;
}

export function scanHttpHeaders(domain: string, timeout = 5000): Promise<HeaderScanResult> {
  return new Promise((resolve) => {
    const result: HeaderScanResult = {
      enforcesHttps: false,
      hsts: { present: false },
      csp: { present: false },
      xFrameOptions: { present: false },
      xContentTypeOptions: { present: false },
      referrerPolicy: { present: false },
      permissionsPolicy: { present: false },
      serverTokens: {},
      issues: [],
    };

    const targetUrl = `https://${domain}`;

    const req = https.get(
      targetUrl,
      {
        timeout,
        rejectUnauthorized: false, // headers inspection even if cert is untrusted
        headers: {
          "User-Agent": "CyberCheck-SecurityScanner/1.0 (Defensive Posture Audit; +https://cybercheck.io)",
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        },
      },
      (res) => {
        result.statusCode = res.statusCode;
        result.finalUrl = targetUrl;
        result.enforcesHttps = true;

        const headers = res.headers;

        // 1. Strict-Transport-Security (HSTS)
        const hstsHeader = headers["strict-transport-security"];
        if (hstsHeader) {
          const rawHsts = Array.isArray(hstsHeader) ? hstsHeader[0] : hstsHeader;
          if (rawHsts) {
            result.hsts.present = true;
            result.hsts.raw = rawHsts;
            const maxAgeMatch = rawHsts.match(/max-age=([0-9]+)/i);
            if (maxAgeMatch) result.hsts.maxAge = parseInt(maxAgeMatch[1], 10);
            result.hsts.includeSubDomains = /includeSubDomains/i.test(rawHsts);
            result.hsts.preload = /preload/i.test(rawHsts);

            if (result.hsts.maxAge && result.hsts.maxAge < 15552000) {
              result.issues.push({
                code: "HSTS_SHORT_MAX_AGE",
                title: "Duración de HSTS insuficiente (menor a 6 meses)",
                severity: "LOW",
                rawEvidence: rawHsts,
              });
            }
          }
        } else {
          result.issues.push({
            code: "HSTS_MISSING",
            title: "Ausencia de cabecera de transporte estricto (HSTS)",
            severity: "HIGH",
            rawEvidence: "La cabecera 'Strict-Transport-Security' no está configurada, permitiendo ataques de degradación (SSL Strip).",
          });
        }

        // 2. Content-Security-Policy (CSP)
        const cspHeader = headers["content-security-policy"];
        if (cspHeader) {
          result.csp.present = true;
          result.csp.raw = Array.isArray(cspHeader) ? cspHeader[0] : cspHeader;
        } else {
          result.issues.push({
            code: "CSP_MISSING",
            title: "Ausencia de Content-Security-Policy (CSP)",
            severity: "MEDIUM",
            rawEvidence: "No se definió una directiva CSP para restringir scripts y recursos externos no confiables.",
          });
        }

        // 3. X-Frame-Options (Clickjacking)
        const xfoHeader = headers["x-frame-options"];
        if (xfoHeader) {
          result.xFrameOptions.present = true;
          result.xFrameOptions.raw = Array.isArray(xfoHeader) ? xfoHeader[0] : xfoHeader;
        } else {
          result.issues.push({
            code: "X_FRAME_OPTIONS_MISSING",
            title: "Ausencia de protección contra Clickjacking (X-Frame-Options)",
            severity: "MEDIUM",
            rawEvidence: "El sitio puede ser incrustado en iframes maliciosos para engañar a usuarios (Clickjacking).",
          });
        }

        // 4. X-Content-Type-Options (MIME Sniffing)
        const xctoHeader = headers["x-content-type-options"];
        if (xctoHeader) {
          result.xContentTypeOptions.present = true;
          result.xContentTypeOptions.raw = Array.isArray(xctoHeader) ? xctoHeader[0] : xctoHeader;
        } else {
          result.issues.push({
            code: "X_CONTENT_TYPE_OPTIONS_MISSING",
            title: "Ausencia de X-Content-Type-Options (nosniff)",
            severity: "LOW",
            rawEvidence: "El navegador puede intentar adivinar el tipo de contenido (MIME-sniffing), facilitando vectores XSS.",
          });
        }

        // 5. Referrer-Policy
        const refHeader = headers["referrer-policy"];
        if (refHeader) {
          result.referrerPolicy.present = true;
          result.referrerPolicy.raw = Array.isArray(refHeader) ? refHeader[0] : refHeader;
        } else {
          result.issues.push({
            code: "REFERRER_POLICY_MISSING",
            title: "Ausencia de Referrer-Policy",
            severity: "LOW",
            rawEvidence: "Las URLs con parámetros confidenciales pueden filtrarse a enlaces externos en la cabecera Referer.",
          });
        }

        // 6. Permissions-Policy
        const permHeader = headers["permissions-policy"];
        if (permHeader) {
          result.permissionsPolicy.present = true;
          result.permissionsPolicy.raw = Array.isArray(permHeader) ? permHeader[0] : permHeader;
        }

        // 7. Information Leakage (Server Tokens)
        if (headers["server"]) {
          result.serverTokens.server = String(headers["server"]);
          if (/[0-9]/.test(result.serverTokens.server)) {
            result.issues.push({
              code: "SERVER_VERSION_DISCLOSURE",
              title: `Divulgación de versión del servidor web (${result.serverTokens.server})`,
              severity: "MEDIUM",
              rawEvidence: `Cabecera Server: ${result.serverTokens.server}`,
            });
          }
        }

        if (headers["x-powered-by"]) {
          result.serverTokens.poweredBy = String(headers["x-powered-by"]);
          result.issues.push({
            code: "X_POWERED_BY_DISCLOSURE",
            title: `Divulgación de tecnología de backend (${result.serverTokens.poweredBy})`,
            severity: "MEDIUM",
            rawEvidence: `Cabecera X-Powered-By: ${result.serverTokens.poweredBy}`,
          });
        }

        if (headers["x-aspnet-version"]) {
          result.serverTokens.aspNet = String(headers["x-aspnet-version"]);
          result.issues.push({
            code: "ASPNET_VERSION_DISCLOSURE",
            title: `Divulgación de versión ASP.NET (${result.serverTokens.aspNet})`,
            severity: "MEDIUM",
            rawEvidence: `Cabecera X-AspNet-Version: ${result.serverTokens.aspNet}`,
          });
        }

        // Consume response body to free socket
        res.resume();
        resolve(result);
      }
    );

    req.on("timeout", () => {
      req.destroy();
      result.issues.push({
        code: "HTTP_TIMEOUT",
        title: "Tiempo de espera agotado al conectar por HTTPS",
        severity: "MEDIUM",
        rawEvidence: `No se obtuvo respuesta del servidor web en ${timeout}ms.`,
      });
      resolve(result);
    });

    req.on("error", (err) => {
      result.issues.push({
        code: "HTTP_CONNECTION_FAILED",
        title: "No se pudo conectar al servicio HTTPS del dominio",
        severity: "HIGH",
        rawEvidence: err.message,
      });
      resolve(result);
    });
  });
}
