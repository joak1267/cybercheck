"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { ScoreGauge } from "@/components/dashboard/ScoreGauge";
import { FindingCard } from "@/components/dashboard/FindingCard";
import { SetupChecklist } from "@/components/dashboard/SetupChecklist";
import { UpgradeModal } from "@/components/dashboard/UpgradeModal";
import {
  Globe,
  AlertOctagon,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useCybercheck } from "@/lib/CybercheckContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function DashboardPage() {
  const { score, scoreDelta, findings, currentAsset, runSecurityScan, isScanning } = useCybercheck();

  const activeFindings = findings.filter((f) => f.status === "ACTIVE");
  const resolvedFindings = findings.filter((f) => f.status === "RESOLVED");

  const counts = {
    critical: activeFindings.filter((f) => f.severity === "CRITICAL").length,
    high: activeFindings.filter((f) => f.severity === "HIGH").length,
    medium: activeFindings.filter((f) => f.severity === "MEDIUM").length,
    low: activeFindings.filter((f) => f.severity === "LOW").length,
    info: activeFindings.filter((f) => f.severity === "INFO").length,
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 max-w-7xl mx-auto w-full">
        {/* Onboarding Setup Checklist (Dismissible) */}
        <SetupChecklist />

        {/* Top Section: Monitored Asset Info & Quick Nav */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <Globe className="h-3.5 w-3.5" />
              <span>ACTIVO PRINCIPAL BAJO SUPERVISIÓN</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>{currentAsset.domain}</span>
              <Badge variant="success" size="sm">VERIFICADO</Badge>
            </h1>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <Link href="/incidents">
              <Button variant="outline" size="sm" leftIcon={<AlertOctagon className="h-3.5 w-3.5 text-rose-400" />}>
                Centro de Incidentes
              </Button>
            </Link>

            <Link href="/phishing">
              <Button variant="outline" size="sm" leftIcon={<Mail className="h-3.5 w-3.5 text-cyan-400" />}>
                Analizar Mensaje
              </Button>
            </Link>
          </div>
        </div>

        {/* Security Score Gauge Component */}
        <ScoreGauge score={score} delta={scoreDelta} counts={counts} />

        {/* Risk Overview Block (Requirement 8) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Urgent Risks */}
          <div className="lg:col-span-2 bg-[#0d131f] border border-slate-800/80 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-rose-400 uppercase tracking-wider block">
                  PRIORIDAD DEFENSIVA INMEDIATA
                </span>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Riesgos de Mayor Impacto Detectados
                </h3>
              </div>
              <Link href="/vulnerabilities">
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3 w-3" />}>
                  Ver todos
                </Button>
              </Link>
            </div>

            <div className="space-y-3">
              {activeFindings.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-[#080d19] border border-slate-800 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={item.severity === "HIGH" ? "high" : "critical"} size="sm">
                        {item.severity}
                      </Badge>
                      <span className="text-xs font-bold text-slate-100">{item.title}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-normal">
                      {item.humanSummary}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-rose-400 shrink-0 font-bold">
                    -{item.scoreDeduction} pts
                  </span>
                </div>
              ))}

              {activeFindings.length === 0 && (
                <div className="p-6 text-center text-xs text-emerald-400 font-mono flex items-center justify-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>No hay riesgos críticos pendientes en este momento.</span>
                </div>
              )}
            </div>
          </div>

          {/* Next Monitoring Check Countdown */}
          <div className="bg-[#0d131f] border border-slate-800/80 rounded-xl p-6 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                MONITOREO CONTINUO 24/7
              </span>
              <h3 className="text-base font-bold text-white tracking-tight">
                Próximo Chequeo Perimetral
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                CYBERCHECK re-analiza automáticamente tus registros DNS, vigencia de certificados y puertos abiertos.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080d19] border border-slate-800 text-center space-y-1">
              <span className="text-2xl font-black font-mono text-cyan-400">14h : 22m</span>
              <span className="text-[10px] font-mono text-slate-500 block uppercase">
                TIEMPO HASTA PRÓXIMA AUDITORÍA
              </span>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={runSecurityScan}
              isLoading={isScanning}
              className="w-full"
            >
              Forzar Auditoría Ahora
            </Button>
          </div>
        </div>

        {/* Section: Priority Human Findings */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <span>Hallazgos Defensivos & Acciones Inmediatas</span>
                <span className="text-xs font-mono font-normal text-slate-400">
                  ({activeFindings.length} activos • {resolvedFindings.length} resueltos)
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Explicados en lenguaje comprensible respondiendo las 5 preguntas críticas.
              </p>
            </div>
          </div>

          {activeFindings.length === 0 && resolvedFindings.length === 0 ? (
            <div className="bg-[#0d131f] border border-slate-800 p-8 rounded-xl text-center space-y-2">
              <CheckCircle2 className="h-8 w-8 text-emerald-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-200">
                ¡Tu activo digital se encuentra blindado!
              </p>
              <p className="text-xs text-slate-400">
                No se detectaron problemas de exposición pública.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {findings.map((finding) => (
                <FindingCard key={finding.id} finding={finding} />
              ))}
            </div>
          )}
        </div>
      </main>

      <UpgradeModal />
    </>
  );
}
