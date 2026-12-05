import { cookies } from "next/headers";
import prisma from "./db/prisma";
import { verifySessionToken } from "./session-crypto";

export interface AuthSession {
  userId: string;
  email: string;
  name: string;
  organizationId: string;
  organizationName: string;
  role: string;
}

function isDemoFallbackEnabled(): boolean {
  if (process.env.NODE_ENV === "production") {
    return process.env.CYBERCHECK_DEMO_MODE === "true";
  }
  return process.env.CYBERCHECK_DEMO_MODE !== "false";
}

export async function getSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("cybercheck_session");

  if (sessionCookie?.value) {
    const verified = verifySessionToken(sessionCookie.value);
    if (verified) {
      return {
        userId: verified.userId,
        email: verified.email,
        name: verified.name,
        organizationId: verified.organizationId,
        organizationName: verified.organizationName,
        role: verified.role,
      };
    }
  }

  if (!isDemoFallbackEnabled()) {
    return null;
  }

  // Fallback to demo admin user only when demo mode is explicitly enabled (or local dev)
  const defaultUser = await prisma.user.findUnique({
    where: { email: "admin@cybercheck.local" },
    include: { memberships: { include: { organization: true } } },
  });

  if (defaultUser && defaultUser.memberships.length > 0) {
    const mem = defaultUser.memberships[0];
    return {
      userId: defaultUser.id,
      email: defaultUser.email,
      name: defaultUser.name,
      organizationId: mem.organizationId,
      organizationName: mem.organization.name,
      role: mem.role,
    };
  }

  return null;
}
