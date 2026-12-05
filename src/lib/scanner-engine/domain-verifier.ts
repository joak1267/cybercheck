import dns from "dns/promises";

export interface DomainVerificationResult {
  verified: boolean;
  expectedRecord: string;
  foundRecords: string[];
  reason: string;
}

export type TxtResolver = (domain: string) => Promise<string[][]>;

export function buildVerificationTxtRecord(token: string): string {
  return `cybercheck-verify=${token}`;
}

/**
 * Verifies domain ownership by querying DNS TXT records for `cybercheck-verify=<token>`.
 * Prevents unauthorized scanning of third-party domains.
 */
export async function verifyDomainOwnershipTxt(
  domain: string,
  token: string,
  resolver: TxtResolver = (d) => dns.resolveTxt(d)
): Promise<DomainVerificationResult> {
  const expectedRecord = buildVerificationTxtRecord(token);

  try {
    const rawRecords = await resolver(domain);
    const flatRecords = rawRecords.map((chunks) => chunks.join("").trim());

    const matched = flatRecords.some((rec) => rec === expectedRecord);
    if (matched) {
      return {
        verified: true,
        expectedRecord,
        foundRecords: flatRecords,
        reason: "Registro TXT verificado correctamente.",
      };
    }

    return {
      verified: false,
      expectedRecord,
      foundRecords: flatRecords,
      reason: `No se encontró el registro TXT esperado (${expectedRecord}) en ${domain}.`,
    };
  } catch (err: unknown) {
    const code = err instanceof Error ? err.message : String(err);
    return {
      verified: false,
      expectedRecord,
      foundRecords: [],
      reason: `No se pudieron consultar los registros TXT de ${domain}: ${code}`,
    };
  }
}
