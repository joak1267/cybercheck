export interface ExposureIssue {
  code: string;
  title: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
  rawEvidence: string;
}

export interface ExposureScanResult {
  envExposed: boolean;
  gitExposed: boolean;
  hasSecurityTxt: boolean;
  issues: ExposureIssue[];
}

export interface ProbeResponse {
  status: number;
  contentType: string;
  body: string;
}

export type ProbeFetcher = (url: string, timeoutMs: number) => Promise<ProbeResponse | null>;

const MAX_BODY_BYTES = 4096;

function looksLikeHtml(contentType: string, body: string): boolean {
  if (contentType.toLowerCase().includes("text/html")) return true;
  const trimmed = body.trim().toLowerCase();
  return trimmed.startsWith("<!doctype html") || trimmed.startsWith("<html") || trimmed.includes("<head>");
}

export function isRealEnvFile(body: string, contentType = ""): boolean {
  if (!body || looksLikeHtml(contentType, body)) return false;
  const lines = body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));

  const envLineRegex = /^[A-Z][A-Z0-9_]{1,60}\s*=\s*.+$/;
  const sensitiveKeyRegex = /(DB_|DATABASE|SECRET|PASSWORD|TOKEN|API_KEY|JWT|STRIPE|AWS_|RESEND|SMTP|PORT|NODE_ENV|NEXT_PUBLIC_)/;

  const validKvLines = lines.filter((l) => envLineRegex.test(l));
  const hasSensitiveKey = validKvLines.some((l) => sensitiveKeyRegex.test(l));

  return validKvLines.length >= 2 && hasSensitiveKey;
}

export function redactEnvEvidence(body: string): string {
  return body
    .split(/\r?\n/)
    .slice(0, 6)
    .map((line) => {
      const idx = line.indexOf("=");
      if (idx > 0 && !line.trim().startsWith("#")) {
        return `${line.slice(0, idx)}=[REDACTED]`;
      }
      return line;
    })
    .join("\n");
}

export function isRealGitHead(body: string, contentType = ""): boolean {
  if (!body || looksLikeHtml(contentType, body)) return false;
  const trimmed = body.trim();
  return /^ref:\s+refs\/(heads|tags)\/[^\s]+$/i.test(trimmed) || /^[0-9a-f]{40}$/i.test(trimmed);
}

export function isValidSecurityTxt(body: string, contentType = ""): boolean {
  if (!body || looksLikeHtml(contentType, body)) return false;
  return /^Contact:\s*(mailto:|https?:\/\/)/im.test(body);
}

async function defaultProbeFetcher(url: string, timeoutMs: number): Promise<ProbeResponse | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "manual",
      signal: controller.signal,
      headers: {
        "User-Agent": "CyberCheck-SecurityScanner/1.0 (Defensive Posture Audit)",
      },
    });
    const contentType = res.headers.get("content-type") || "";
    const text = (await res.text()).slice(0, MAX_BODY_BYTES);
    return { status: res.status, contentType, body: text };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Escaneo pasivo de archivos sensibles públicos (/.env, /.git/HEAD, /.well-known/security.txt).
 * Aplica verificación estricta de firmas para evitar falsos positivos en SPAs (soft-404 HTML).
 */
export async function scanSensitiveExposures(
  domain: string,
  timeoutMs = 4000,
  fetcher: ProbeFetcher = defaultProbeFetcher
): Promise<ExposureScanResult> {
  const result: ExposureScanResult = {
    envExposed: false,
    gitExposed: false,
    hasSecurityTxt: false,
    issues: [],
  };

  const base = `https://${domain}`;
  const [envRes, gitRes, secTxtRes] = await Promise.all([
    fetcher(`${base}/.env`, timeoutMs),
    fetcher(`${base}/.git/HEAD`, timeoutMs),
    fetcher(`${base}/.well-known/security.txt`, timeoutMs),
  ]);

  if (envRes && envRes.status === 200 && isRealEnvFile(envRes.body, envRes.contentType)) {
    result.envExposed = true;
    result.issues.push({
      code: "ENV_FILE_EXPOSED",
      title: "Archivo de variables de entorno (.env) expuesto públicamente",
      severity: "CRITICAL",
      rawEvidence: `GET /.env -> 200 OK\n${redactEnvEvidence(envRes.body)}`,
    });
  }

  if (gitRes && gitRes.status === 200 && isRealGitHead(gitRes.body, gitRes.contentType)) {
    result.gitExposed = true;
    result.issues.push({
      code: "GIT_REPO_EXPOSED",
      title: "Repositorio Git (.git/HEAD) accesible públicamente",
      severity: "CRITICAL",
      rawEvidence: `GET /.git/HEAD -> 200 OK (${gitRes.body.trim().slice(0, 80)})`,
    });
  }

  if (secTxtRes && secTxtRes.status === 200 && isValidSecurityTxt(secTxtRes.body, secTxtRes.contentType)) {
    result.hasSecurityTxt = true;
  } else {
    result.issues.push({
      code: "SECURITY_TXT_MISSING",
      title: "Falta archivo /.well-known/security.txt (RFC 9116)",
      severity: "INFO",
      rawEvidence: "No se encontró /.well-known/security.txt con directiva Contact: válida.",
    });
  }

  return result;
}
