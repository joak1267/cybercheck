import crypto from "crypto";

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  organizationId: string;
  organizationName: string;
  role: string;
  iat?: number;
  exp?: number;
}

const DEFAULT_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET must be set (min 16 chars) in production.");
  }
  return "cybercheck-dev-only-secret-change-in-production";
}

function computeSignature(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function signSessionToken(
  payload: Omit<SessionPayload, "iat" | "exp">,
  ttlSeconds: number = DEFAULT_TTL_SECONDS,
  secretOverride?: string
): string {
  const secret = secretOverride ?? getSessionSecret();
  const now = Math.floor(Date.now() / 1000);
  const fullPayload: SessionPayload = {
    ...payload,
    iat: now,
    exp: now + ttlSeconds,
  };

  const encodedPayload = Buffer.from(JSON.stringify(fullPayload), "utf-8").toString("base64url");
  const signature = computeSignature(encodedPayload, secret);
  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(
  token: string,
  secretOverride?: string
): SessionPayload | null {
  if (!token || typeof token !== "string") return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  try {
    const secret = secretOverride ?? getSessionSecret();
    const expectedSig = computeSignature(encodedPayload, secret);

    const providedBuf = Buffer.from(providedSig, "utf-8");
    const expectedBuf = Buffer.from(expectedSig, "utf-8");

    if (
      providedBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(providedBuf, expectedBuf)
    ) {
      return null;
    }

    const decoded = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf-8")
    ) as SessionPayload;

    if (!decoded.userId || !decoded.organizationId || !decoded.role) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    if (typeof decoded.exp === "number" && decoded.exp < now) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}
