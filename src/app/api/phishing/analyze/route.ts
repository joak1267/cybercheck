import { NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";
import { analyzePhishingMessage } from "@/lib/risk-engine/phishing-analyzer";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  try {
    const { text } = await req.json();
    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "El texto a analizar es obligatorio" }, { status: 400 });
    }

    const analysis = analyzePhishingMessage(text);

    // Persist analysis in database
    await prisma.phishingAnalysis.create({
      data: {
        organizationId: session.organizationId,
        rawSnippetPreview: text.substring(0, 160) + (text.length > 160 ? "..." : ""),
        riskScore: analysis.riskScore,
        riskLevel: analysis.riskLevel,
        summaryExplanation: analysis.explanation,
        findingsJson: JSON.stringify(analysis.indicators),
      },
    });

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
