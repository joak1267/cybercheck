import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/db/prisma";
import { getSession } from "@/lib/auth-helper";
import { executeDefensiveScan } from "@/lib/scanner-engine";
import { calculateSecurityScore, RawFindingInput } from "@/lib/risk-engine/score-calculator";
import { translateFinding } from "@/lib/risk-engine/human-translator";
import { detectPostureChanges } from "@/lib/monitoring-engine/diff-detector";
import { getClientIp, scanRateLimiter } from "@/lib/rate-limiter";

const createScanSchema = z.object({
  assetId: z.string().min(1, "ID de activo obligatorio"),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const ip = getClientIp(req);
  const limit = scanRateLimiter.check(`scan:${session.organizationId}:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Límite de escaneos alcanzado. Esperá unos minutos antes de lanzar otro." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  try {
    const body = await req.json();
    const parsed = createScanSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "ID de activo obligatorio" },
        { status: 400 }
      );
    }
    const { assetId } = parsed.data;

    const asset = await prisma.asset.findFirst({
      where: {
        id: assetId,
        organizationId: session.organizationId,
      },
      include: {
        scans: {
          orderBy: { createdAt: "desc" },
          take: 1,
          include: { findings: true },
        },
      },
    });

    if (!asset) {
      return NextResponse.json({ error: "Activo no encontrado" }, { status: 404 });
    }

    // 1. Execute defensive scan
    const scanTelemetry = await executeDefensiveScan(asset.domain);

    // 2. Prepare raw inputs for risk engine
    const rawFindings: RawFindingInput[] = scanTelemetry.collectedIssues.map((issue) => ({
      code: issue.code,
      category: issue.category,
      severity: issue.severity,
    }));

    // 3. Compute explainable Security Score (0-100)
    const scoreReport = calculateSecurityScore(rawFindings);

    // 4. Save Scan in Database
    const scan = await prisma.scan.create({
      data: {
        assetId: asset.id,
        status: "COMPLETED",
        score: scoreReport.score,
        triggerType: "MANUAL",
        durationMs: scanTelemetry.durationMs,
      },
    });

    // 5. Translate and store findings
    const findingsData = scanTelemetry.collectedIssues.map((issue) => {
      const translation = translateFinding(
        issue.code,
        issue.title,
        issue.severity,
        issue.category,
        issue.rawEvidence
      );

      const penaltyLedger = scoreReport.ledger.find((l) => l.code === issue.code);

      return {
        scanId: scan.id,
        category: issue.category,
        severity: issue.severity,
        code: issue.code,
        title: translation.title,
        humanSummary: translation.humanSummary,
        businessImpact: translation.businessImpact,
        riskDetails: translation.riskDetails,
        remediation: translation.remediation,
        priority: translation.priority,
        technicalData: JSON.stringify({ rawEvidence: issue.rawEvidence }),
        providerGuides: JSON.stringify(translation.providerGuides),
        scoreDeduction: penaltyLedger?.pointsDeducted || 0,
      };
    });

    if (findingsData.length > 0) {
      await prisma.finding.createMany({
        data: findingsData,
      });
    }

    // 6. Update Asset's subdomains and last scanned timestamp
    if (scanTelemetry.subdomains.discovered.length > 0) {
      for (const sub of scanTelemetry.subdomains.discovered) {
        await prisma.subdomain.upsert({
          where: {
            assetId_subdomain: {
              assetId: asset.id,
              subdomain: sub.subdomain,
            },
          },
          update: {
            ipAddress: sub.ipAddress,
            lastSeenAt: new Date(),
          },
          create: {
            assetId: asset.id,
            subdomain: sub.subdomain,
            ipAddress: sub.ipAddress,
          },
        });
      }
    }

    await prisma.asset.update({
      where: { id: asset.id },
      data: { lastScannedAt: new Date() },
    });

    // 7. Detect changes against previous scan
    const prevScan = asset.scans[0];
    const diff = detectPostureChanges(
      prevScan
        ? {
            score: prevScan.score,
            openPorts: [],
            dmarcPolicy: undefined,
          }
        : null,
      {
        score: scoreReport.score,
        openPorts: scanTelemetry.ports.openPorts.map((p) => p.port),
        sslDaysRemaining: scanTelemetry.ssl.daysRemaining,
        subdomains: scanTelemetry.subdomains.discovered.map((s) => s.subdomain),
        dmarcPolicy: scanTelemetry.dns.dmarcPolicy,
      }
    );

    // 8. Audit log
    await prisma.auditLog.create({
      data: {
        organizationId: session.organizationId,
        userId: session.userId,
        action: "SCAN_EXECUTED",
        details: JSON.stringify({
          assetDomain: asset.domain,
          score: scoreReport.score,
          durationMs: scanTelemetry.durationMs,
          findingsCount: findingsData.length,
        }),
      },
    });

    return NextResponse.json({
      success: true,
      scanId: scan.id,
      score: scoreReport.score,
      grade: scoreReport.grade,
      statusText: scoreReport.statusText,
      findingsCount: findingsData.length,
      diff,
      durationMs: scanTelemetry.durationMs,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
