import { NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const assets = await prisma.asset.findMany({
    where: { organizationId: session.organizationId },
    include: {
      subdomains: true,
      scans: {
        orderBy: { createdAt: "desc" },
        take: 10,
        include: { findings: true },
      },
    },
  });

  const auditLogs = await prisma.auditLog.findMany({
    where: { organizationId: session.organizationId },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return NextResponse.json({
    assets,
    recentEvents: auditLogs,
  });
}
