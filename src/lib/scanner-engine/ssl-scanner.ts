import tls from "tls";

export interface SslScanResult {
  valid: boolean;
  issuer?: string;
  subject?: string;
  validFrom?: string;
  validTo?: string;
  daysRemaining?: number;
  protocol?: string;
  cipher?: string;
  subjectAltNames: string[];
  issues: Array<{
    code: string;
    title: string;
    severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
    rawEvidence: string;
  }>;
}

export function scanSslTls(domain: string, port = 443, timeout = 4000): Promise<SslScanResult> {
  return new Promise((resolve) => {
    const result: SslScanResult = {
      valid: false,
      subjectAltNames: [],
      issues: [],
    };

    const options: tls.ConnectionOptions = {
      host: domain,
      port,
      servername: domain,
      rejectUnauthorized: false, // We check validity manually to report self-signed / expired accurately
      timeout,
    };

    let socket: tls.TLSSocket;

    try {
      socket = tls.connect(options, () => {
        const cert = socket.getPeerCertificate(true);
        const protocol = socket.getProtocol() || undefined;
        const cipherInfo = socket.getCipher();

        result.protocol = protocol;
        result.cipher = cipherInfo ? `${cipherInfo.name} (${cipherInfo.version})` : undefined;

        if (!cert || Object.keys(cert).length === 0) {
          result.issues.push({
            code: "SSL_NO_CERTIFICATE",
            title: "No se encontró certificado SSL/TLS en el puerto 443",
            severity: "CRITICAL",
            rawEvidence: "El servidor no presentó ningún certificado digital durante el handshake TLS.",
          });
          socket.destroy();
          return resolve(result);
        }

        const formatCertField = (f: unknown): string | undefined => {
          if (!f) return undefined;
          return Array.isArray(f) ? f.join(", ") : String(f);
        };

        result.issuer = typeof cert.issuer === "object" ? formatCertField(cert.issuer.O || cert.issuer.CN) : String(cert.issuer);
        result.subject = typeof cert.subject === "object" ? formatCertField(cert.subject.CN) : String(cert.subject);
        result.validFrom = cert.valid_from;
        result.validTo = cert.valid_to;

        if (cert.subjectaltname) {
          result.subjectAltNames = cert.subjectaltname
            .split(",")
            .map((s) => s.trim().replace(/^DNS:/, ""))
            .filter(Boolean);
        }

        const validToDate = new Date(cert.valid_to);
        const now = new Date();
        const diffTime = validToDate.getTime() - now.getTime();
        const daysRemaining = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        result.daysRemaining = daysRemaining;

        // Check expiration
        if (daysRemaining < 0) {
          result.valid = false;
          result.issues.push({
            code: "SSL_EXPIRED",
            title: "Certificado SSL/TLS vencido",
            severity: "CRITICAL",
            rawEvidence: `El certificado expiró el ${cert.valid_to} (hace ${Math.abs(daysRemaining)} días).`,
          });
        } else if (daysRemaining <= 14) {
          result.valid = true;
          result.issues.push({
            code: "SSL_EXPIRING_URGENT",
            title: `Certificado SSL próximo a expirar (${daysRemaining} días restantes)`,
            severity: "HIGH",
            rawEvidence: `Vencimiento programado: ${cert.valid_to}`,
          });
        } else if (daysRemaining <= 30) {
          result.valid = true;
          result.issues.push({
            code: "SSL_EXPIRING_SOON",
            title: `Certificado SSL expira en menos de un mes (${daysRemaining} días)`,
            severity: "MEDIUM",
            rawEvidence: `Vencimiento programado: ${cert.valid_to}`,
          });
        } else {
          result.valid = true;
        }

        // Check self-signed or issuer mismatch
        if (cert.issuer && cert.subject && cert.issuer.CN === cert.subject.CN && !result.issuer?.includes("Let's Encrypt") && !result.issuer?.includes("Cloudflare")) {
          result.issues.push({
            code: "SSL_SELF_SIGNED",
            title: "Certificado SSL autofirmado o no confiable",
            severity: "CRITICAL",
            rawEvidence: `Emisor y sujeto coinciden sin CA pública de confianza: ${cert.subject.CN}`,
          });
        }

        // Protocol check (legacy TLS)
        if (protocol === "TLSv1" || protocol === "TLSv1.1") {
          result.issues.push({
            code: "TLS_LEGACY_PROTOCOL",
            title: `Protocolo criptográfico obsoleto detectado (${protocol})`,
            severity: "HIGH",
            rawEvidence: `El servidor negoció ${protocol}, el cual está deprecado por el estándar RFC 8996.`,
          });
        }

        socket.destroy();
        resolve(result);
      });

      socket.on("timeout", () => {
        result.issues.push({
          code: "SSL_TIMEOUT",
          title: "Tiempo de espera agotado al verificar SSL/TLS",
          severity: "MEDIUM",
          rawEvidence: `No se obtuvo respuesta en el puerto ${port} tras ${timeout}ms.`,
        });
        socket.destroy();
        resolve(result);
      });

      socket.on("error", (err) => {
        result.issues.push({
          code: "SSL_CONNECTION_ERROR",
          title: "Error al establecer conexión segura TLS",
          severity: "HIGH",
          rawEvidence: err.message,
        });
        socket.destroy();
        resolve(result);
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      result.issues.push({
        code: "SSL_SCAN_FAILED",
        title: "Fallo durante la inicialización de TLS",
        severity: "LOW",
        rawEvidence: errorMsg,
      });
      resolve(result);
    }
  });
}
