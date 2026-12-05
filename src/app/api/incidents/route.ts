import { NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";
import { INCIDENT_PLAYBOOKS } from "@/lib/incident-engine/playbooks";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const incidents = await prisma.incident.findMany({
    where: { organizationId: session.organizationId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    incidents,
    availablePlaybooks: Object.values(INCIDENT_PLAYBOOKS),
  });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  try {
    const { title, playbookType, notes } = await req.json();

    if (!title || !playbookType) {
      return NextResponse.json({ error: "Título y tipo de playbook son obligatorios" }, { status: 400 });
    }

    const playbook = INCIDENT_PLAYBOOKS[playbookType];
    if (!playbook) {
      return NextResponse.json({ error: "Tipo de playbook no reconocido" }, { status: 400 });
    }

    // Initialize checklist progress dictionary
    const initialProgress: Record<string, boolean> = {};
    for (const step of playbook.steps) {
      initialProgress[step.id] = false;
    }

    const incident = await prisma.incident.create({
      data: {
        organizationId: session.organizationId,
        title,
        playbookType,
        status: "OPEN",
        currentPhase: "RESPONSE",
        checklistProgress: JSON.stringify(initialProgress),
        notes: notes || null,
      },
    });

    await prisma.auditLog.create({
      data: {
        organizationId: session.organizationId,
        userId: session.userId,
        action: "INCIDENT_CREATED",
        details: JSON.stringify({ incidentId: incident.id, title, playbookType }),
      },
    });

    return NextResponse.json({ incident }, { status: 201 });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
