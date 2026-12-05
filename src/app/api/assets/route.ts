import { NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";
import { validateScanTarget } from "@/lib/scanner-engine/ssrf-guard";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const assets = await prisma.asset.findMany({
    where: { organizationId: session.organizationId },
    include: {
      subdomains: true,
      scans: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: { findings: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ assets });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  try {
    const { domain } = await req.json();
    if (!domain) {
      return NextResponse.json({ error: "El nombre de dominio es obligatorio" }, { status: 400 });
    }

    // SSRF Guard Check
    const validation = await validateScanTarget(domain);
    if (!validation.allowed || !validation.cleanHost) {
      return NextResponse.json(
        { error: validation.reason || "El dominio ingresado no está permitido por la política de seguridad." },
        { status: 400 }
      );
    }

    const cleanDomain = validation.cleanHost;

    // Check organization domain quota
    const org = await prisma.organization.findUnique({
      where: { id: session.organizationId },
      include: { _count: { select: { assets: true } } },
    });

    if (org && org._count.assets >= org.maxDomains) {
      return NextResponse.json(
        { error: `Límite alcanzado: Tu plan ${org.plan} permite monitorear hasta ${org.maxDomains} dominios.` },
        { status: 403 }
      );
    }

    // Upsert or create asset
    const existing = await prisma.asset.findFirst({
      where: {
        organizationId: session.organizationId,
        domain: cleanDomain,
      },
    });

    if (existing) {
      return NextResponse.json({ asset: existing, message: "El activo ya está registrado" });
    }

    const asset = await prisma.asset.create({
      data: {
        organizationId: session.organizationId,
        domain: cleanDomain,
        verified: true,
      },
    });

    await prisma.auditLog.create({
      data: {
        organizationId: session.organizationId,
        userId: session.userId,
        action: "ASSET_ADDED",
        details: JSON.stringify({ domain: cleanDomain }),
      },
    });

    return NextResponse.json({ asset }, { status: 201 });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
