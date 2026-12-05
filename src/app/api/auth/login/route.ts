import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/db/prisma";
import { signSessionToken } from "@/lib/session-crypto";
import { getClientIp, loginRateLimiter } from "@/lib/rate-limiter";

const loginSchema = z.object({
  email: z.string().email("Formato de email inválido"),
  password: z.string().min(1, "La contraseña es requerida"),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = loginRateLimiter.check(`login:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Demasiados intentos de inicio de sesión. Intentá nuevamente más tarde." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Email y contraseña requeridos" },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: {
        memberships: {
          include: { organization: true },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
    }

    const membership = user.memberships[0];
    if (!membership) {
      return NextResponse.json({ error: "El usuario no tiene una organización asignada" }, { status: 403 });
    }

    const sessionData = {
      userId: user.id,
      email: user.email,
      name: user.name,
      organizationId: membership.organizationId,
      organizationName: membership.organization.name,
      role: membership.role,
    };

    const sessionToken = signSessionToken(sessionData);

    // Audit log
    await prisma.auditLog.create({
      data: {
        organizationId: membership.organizationId,
        userId: user.id,
        action: "USER_LOGIN",
        ipAddress: ip,
        details: JSON.stringify({ email: user.email }),
      },
    });

    const response = NextResponse.json({ success: true, user: sessionData });
    response.cookies.set("cybercheck_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (err: unknown) {
    console.error("[AUTH_LOGIN_ERROR]", err);
    return NextResponse.json({ error: "Error interno al iniciar sesión" }, { status: 500 });
  }
}
