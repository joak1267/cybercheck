import dns from "dns/promises";
import net from "net";

export interface TargetValidationResult {
  allowed: boolean;
  reason?: string;
  resolvedIp?: string;
  cleanHost?: string;
}

// Check if an IPv4 address falls into private or restricted CIDRs
export function isPrivateOrRestrictedIPv4(ip: string): boolean {
  const parts = ip.split(".").map((p) => parseInt(p, 10));
  if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255)) {
    return true; // Malformed IPs treated as restricted
  }

  const [a, b, c, d] = parts;

  // 0.0.0.0/8 (Current network)
  if (a === 0) return true;

  // 127.0.0.0/8 (Loopback)
  if (a === 127) return true;

  // 10.0.0.0/8 (RFC 1918 Private)
  if (a === 10) return true;

  // 172.16.0.0/12 (RFC 1918 Private: 172.16.0.0 - 172.31.255.255)
  if (a === 172 && b >= 16 && b <= 31) return true;

  // 192.168.0.0/16 (RFC 1918 Private)
  if (a === 192 && b === 168) return true;

  // 169.254.0.0/16 (Link-local & AWS/GCP/Azure Metadata: 169.254.169.254)
  if (a === 169 && b === 254) return true;

  // 100.64.0.0/10 (Carrier-grade NAT)
  if (a === 100 && b >= 64 && b <= 127) return true;

  // 192.0.2.0/24 (TEST-NET-1)
  if (a === 192 && b === 0 && c === 2) return true;

  // 198.51.100.0/24 (TEST-NET-2)
  if (a === 198 && b === 51 && c === 100) return true;

  // 203.0.113.0/24 (TEST-NET-3)
  if (a === 203 && b === 0 && c === 113) return true;

  // 224.0.0.0/4 (Multicast) & 240.0.0.0/4 (Reserved)
  if (a >= 224) return true;

  return false;
}

// Check if an IPv6 address is restricted
export function isPrivateOrRestrictedIPv6(ip: string): boolean {
  const normalized = ip.toLowerCase();
  if (normalized === "::1" || normalized === "::") return true;
  // Unique local address (fc00::/7)
  if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true;
  // Link-local address (fe80::/10)
  if (normalized.startsWith("fe8") || normalized.startsWith("fe9") || normalized.startsWith("fea") || normalized.startsWith("feb")) return true;
  // IPv4-mapped IPv6 (::ffff:127.0.0.1 etc)
  if (normalized.includes("::ffff:")) {
    const ipv4Part = normalized.split("::ffff:")[1];
    if (net.isIPv4(ipv4Part)) {
      return isPrivateOrRestrictedIPv4(ipv4Part);
    }
    return true;
  }
  return false;
}

/**
 * Validates a target hostname or IP before any network socket or scanner is invoked.
 * Prevents SSRF, local network scanning, cloud metadata theft, and command injections.
 */
export async function validateScanTarget(rawTarget: string): Promise<TargetValidationResult> {
  if (!rawTarget || typeof rawTarget !== "string") {
    return { allowed: false, reason: "El objetivo ingresado está vacío o no es válido." };
  }

  // Strip protocol if user mistakenly pasted https:// or http://
  let host = rawTarget.trim().toLowerCase();
  host = host.replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/:[0-9]+$/, "");

  // Check for dangerous characters (anti-command injection / path traversal)
  const validHostRegex = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
  if (!validHostRegex.test(host)) {
    return { allowed: false, reason: "Formato de dominio o host no válido. Solo se permiten caracteres alfanuméricos, puntos y guiones." };
  }

  // Check if host is direct IP
  const ipType = net.isIP(host);
  if (ipType === 4) {
    if (isPrivateOrRestrictedIPv4(host)) {
      return { allowed: false, reason: "Acceso denegado: No está permitido escanear direcciones IP privadas, loopback o infraestructura local (SSRF Guard)." };
    }
    return { allowed: true, cleanHost: host, resolvedIp: host };
  } else if (ipType === 6) {
    if (isPrivateOrRestrictedIPv6(host)) {
      return { allowed: false, reason: "Acceso denegado: No está permitido escanear direcciones IPv6 privadas o loopback (SSRF Guard)." };
    }
    return { allowed: true, cleanHost: host, resolvedIp: host };
  }

  // Disallow explicit keywords
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    return { allowed: false, reason: "Acceso denegado: Nombres de host locales están prohibidos (SSRF Guard)." };
  }

  // Resolve DNS to verify the target does not resolve to an internal/private IP (anti-DNS Rebinding)
  try {
    const addresses = await dns.resolve4(host);
    if (!addresses || addresses.length === 0) {
      return { allowed: false, reason: "No se pudieron obtener registros A válidos para el dominio." };
    }

    // Verify all resolved IPs
    for (const ip of addresses) {
      if (isPrivateOrRestrictedIPv4(ip)) {
        return {
          allowed: false,
          reason: `Acceso denegado: El dominio resuelve a una dirección IP restringida o interna (${ip}).`,
        };
      }
    }

    return {
      allowed: true,
      cleanHost: host,
      resolvedIp: addresses[0],
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return { allowed: false, reason: `Error de resolución DNS: ${errorMsg}` };
  }
}
