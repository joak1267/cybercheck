import dns from "dns/promises";

export interface SubdomainDiscoveryResult {
  discovered: Array<{
    subdomain: string;
    ipAddress?: string;
  }>;
}

const COMMON_SUBDOMAINS = [
  "www",
  "mail",
  "webmail",
  "app",
  "portal",
  "api",
  "dev",
  "staging",
  "admin",
  "vpn",
  "remote",
  "shop",
  "cpanel",
  "autodiscover",
];

export async function scanSubdomains(apexDomain: string): Promise<SubdomainDiscoveryResult> {
  const result: SubdomainDiscoveryResult = { discovered: [] };

  const checks = COMMON_SUBDOMAINS.map(async (prefix) => {
    const candidate = `${prefix}.${apexDomain}`;
    try {
      const addresses = await dns.resolve4(candidate);
      if (addresses && addresses.length > 0) {
        return {
          subdomain: candidate,
          ipAddress: addresses[0],
        };
      }
    } catch {
      // Not found
    }
    return null;
  });

  const resolved = await Promise.all(checks);
  for (const item of resolved) {
    if (item) {
      result.discovered.push(item);
    }
  }

  return result;
}
