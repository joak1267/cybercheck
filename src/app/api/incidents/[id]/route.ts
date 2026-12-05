import { NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const { id } = await params;

  try {
    const { status, currentPhase, checklistProgress, notes } = await req.json();

    const incident = await prisma.incident.findFirst({
      where: { id, organizationId: session.organizationId },
    });

    if (!incident) {
      return NextResponse.json({ error: "Incidente no encontrado" }, { status: 404 });
    }

    const updated = await prisma.incident.update({
      where: { id },
      data: {
        status: status ?? incident.status,
        currentPhase: currentPhase ?? incident.currentPhase,
        checklistProgress: checklistProgress ? JSON.stringify(checklistProgress) : incident.checklistProgress,
        notes: notes !== undefined ? notes : incident.notes,
      },
    });

    return NextResponse.json({ incident: updated });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
