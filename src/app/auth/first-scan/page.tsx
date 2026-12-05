"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  RefreshCw,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Globe,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const SCAN_STEPS = [
  { step: 1, title: "Validación Anti-SSRF y confirmación de permisos", weight: 12 },
  { step: 2, title: "Resolución DNS y mapeo de subdominios públicos", weight: 25 },
  { step: 3, title: "Criptografía SSL/TLS e inspección de certificados", weight: 40 },
  { step: 4, title: "Seguridad de correo: Diagnóstico SPF, DKIM y DMARC", weight: 55 },
  { step: 5, title: "Encabezados HTTP defensivos (HSTS, CSP, X-Frame)", weight: 70 },
  { step: 6, title: "Detección de puertos y servicios de red expuestos", weight: 82 },
  { step: 7, title: "Análisis de versiones y fuga de tecnologías", weight: 92 },
  { step: 8, title: "Cálculo cuantitativo del Security Score vCISO", weight: 100 },
];

function FirstScanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const domain = searchParams.get("domain") || "andina-distribucion.com";

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(12);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (currentStepIndex < SCAN_STEPS.length - 1) {
      const timer = setTimeout(() => {
        const nextIndex = currentStepIndex + 1;
        setCurrentStepIndex(nextIndex);
        setProgress(SCAN_STEPS[nextIndex].weight);
      }, 750);
      return () => clearTimeout(timer);
    } else {
      const completionTimer = setTimeout(() => {
        setIsCompleted(true);
      }, 800);
      return () => clearTimeout(completionTimer);
    }
  }, [currentStepIndex]);

  return (
    <div className="w-full max-w-3xl bg-[#090e1a] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 relative shadow-2xl">
      {/* Top Banner */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Terminal className="h-4 w-4" />
          <span>PASO 4 DE 4: LÍNEA BASE PERIMETRAL</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold">
          {isCompleted ? "ANÁLISIS FINALIZADO" : `FASE ${currentStepIndex + 1} DE 8`}
        </span>
      </div>

      {/* Progress Bar & Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          {isCompleted
            ? "Línea base de postura calculada"
            : `Auditando perímetro de ${domain}`}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 font-sans">
          {isCompleted
            ? "Tu puntuación inicial y los 3 riesgos prioritarios han sido determinados."
            : "Inspección perimetral no invasiva en ejecución. No afecta el tráfico de tu web."}
        </p>

        {/* Progress Bar */}
        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Progreso de la auditoría</span>
            <span className="text-cyan-400 font-bold">{progress}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Live Terminal Log (while scanning) */}
      {!isCompleted && (
        <div className="rounded-xl bg-[#040711] border border-slate-800 p-4 space-y-2 font-mono text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 text-[10px] text-slate-500 uppercase">
            <span>TERMINAL EN VIVO // SCANNER CORE</span>
            <span className="flex items-center gap-1.5 text-cyan-400">
              <RefreshCw className="h-3 w-3 animate-spin" />
              <span>EJECUTANDO</span>
            </span>
          </div>

          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {SCAN_STEPS.slice(0, currentStepIndex + 1).map((s, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-300">
                {idx < currentStepIndex ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin shrink-0" />
                )}
                <span className="text-[11px]">
                  [Fase 0{s.step}] {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SCORE REVEAL (When Completed) */}
      {isCompleted && (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
          {/* Main Score Card */}
          <div className="p-6 rounded-2xl bg-[#0b1322] border border-cyan-500/40 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                SECURITY SCORE INICIAL
              </span>
              <div className="relative h-28 w-28 rounded-full border-4 border-slate-800 border-t-cyan-400 border-r-cyan-400 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl font-black text-white font-mono">76</span>
                  <span className="text-xs text-slate-400 block font-mono">/100</span>
                </div>
              </div>
              <Badge variant="cyan" size="sm" className="mt-3">
                POSTURA MODERADA
              </Badge>
            </div>

            {/* 4 Pillars Breakdown */}
            <div className="sm:col-span-2 space-y-2.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                DESGLOSE POR PILAR DEFENSIVO
              </span>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-300">Seguridad de Correo (SPF / DMARC)</span>
                  <span className="text-amber-400 font-bold">65%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full w-[65%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-300">Criptografía SSL/TLS</span>
                  <span className="text-emerald-400 font-bold">90%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full w-[90%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-300">Superficie de Exposición & Puertos</span>
                  <span className="text-emerald-400 font-bold">85%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full w-[85%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-300">Encabezados HTTP Defensivos</span>
                  <span className="text-rose-400 font-bold">60%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-400 rounded-full w-[60%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Top 3 Risks Box */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-rose-400 uppercase tracking-wider font-bold block">
              TOP 3 RIESGOS INMEDIATOS DETECTADOS (PARA RESOLVER EN EL DASHBOARD)
            </span>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-[#070c16] border border-slate-800 flex items-start gap-3">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 shrink-0 mt-0.5">
                  ALTO
                </span>
                <div>
                  <h2 className="font-bold text-white text-xs">Política DMARC en modo pasivo (p=none)</h2>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Permite que terceros falsifiquen el remitente sin ser bloqueados por los servidores de correo.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#070c16] border border-slate-800 flex items-start gap-3">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0 mt-0.5">
                  MEDIO
                </span>
                <div>
                  <h2 className="font-bold text-white text-xs">Ausencia de encabezado HSTS (Strict-Transport-Security)</h2>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Las conexiones podrían ser degradadas a HTTP plano en redes no confiables.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#070c16] border border-slate-800 flex items-start gap-3">
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0 mt-0.5">
                  MEDIO
                </span>
                <div>
                  <h2 className="font-bold text-white text-xs">Certificado SSL/TLS con vencimiento en menos de 28 días</h2>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Riesgo de caducidad imprevista si el mecanismo de renovación automática falla.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Big CTA */}
          <div className="pt-2">
            <Link href="/dashboard" className="block w-full">
              <Button
                variant="primary"
                size="lg"
                className="w-full text-sm font-bold shadow-xl shadow-cyan-950"
                rightIcon={<ArrowRight className="h-5 w-5" />}
              >
                INGRESAR A MI DASHBOARD EJECUTIVO
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FirstScanPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-3xl bg-[#090e1a] border border-slate-800 rounded-2xl p-8 text-center text-xs font-mono text-slate-400">
          Iniciando motor de escaneo...
        </div>
      }
    >
      <FirstScanContent />
    </Suspense>
  );
}
