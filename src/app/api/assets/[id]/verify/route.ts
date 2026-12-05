import { NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";
import { verifyDomainOwnershipTxt } from "@/lib/scanner-engine/domain-verifier";

export async function POST(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const asset = await prisma.asset.findFirst({
      where: {
        id,
        organizationId: session.organizationId,
      },
    });

    if (!asset) {
      return NextResponse.json({ error: "Activo no encontrado" }, { status: 404 });
    }

    const result = await verifyDomainOwnershipTxt(asset.domain, asset.verificationToken);

    if (result.verified && !asset.verified) {
      await prisma.asset.update({
        where: { id: asset.id },
        data: { verified: true },
      });

      await prisma.auditLog.create({
        data: {
          organizationId: session.organizationId,
          userId: session.userId,
          action: "ASSET_VERIFIED",
          details: JSON.stringify({
            domain: asset.domain,
            method: asset.verificationMethod,
          }),
        },
      });
    }

    return NextResponse.json({
      assetId: asset.id,
      domain: asset.domain,
      verified: result.verified,
      expectedRecord: result.expectedRecord,
      reason: result.reason,
    });
  } catch (err: unknown) {
    console.error("[ASSET_VERIFY_ERROR]", err);
    return NextResponse.json({ error: "Error verificando propiedad del dominio" }, { status: 500 });
  }
}
