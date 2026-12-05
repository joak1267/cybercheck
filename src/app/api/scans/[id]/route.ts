import { NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const { id } = await params;

  const scan = await prisma.scan.findUnique({
    where: { id },
    include: {
      asset: true,
      findings: {
        orderBy: [
          { scoreDeduction: "desc" },
          { createdAt: "asc" },
        ],
      },
    },
  });

  if (!scan || scan.asset.organizationId !== session.organizationId) {
    return NextResponse.json({ error: "Escaneo no encontrado o sin acceso" }, { status: 404 });
  }

  // Count severities
  const counts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    info: 0,
    total: scan.findings.length,
  };

  for (const f of scan.findings) {
    const s = f.severity.toLowerCase() as keyof typeof counts;
    if (s in counts && s !== "total") counts[s]++;
  }

  return NextResponse.json({
    scan: {
      ...scan,
      counts,
    },
  });
}
