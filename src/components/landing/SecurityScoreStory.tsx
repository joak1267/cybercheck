"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  AlertOctagon,
  CheckCircle2,
  RefreshCw,
  Shield,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

interface ScorePhase {
  phase: number;
  score: number;
  status: string;
  badgeVariant: "critical" | "cyan" | "success";
  title: string;
  shortDesc: string;
  businessImpact: string;
  risksList: string[];
  recommendedAction: string;
}

const PHASES: ScorePhase[] = [
  {
    phase: 1,
    score: 68,
    status: "RIESGO ELEVADO",
    badgeVariant: "critical",
    title: "Vulnerable a Suplantación y Fuga de Reputación",
    shortDesc: "El dominio carece de políticas de autenticación de correo y tiene certificados próximos a vencer.",
    businessImpact: "Clientes reciben correos falsos con pedidos de pago simulados a nombre de la empresa. Riesgo inminente de estafa financiera (BEC).",
    risksList: [
      "DMARC no implementado o mal formateado",
      "Certificado SSL/TLS con caducidad en < 14 días",
      "Puerto 8080 de pruebas accesible sin control de acceso",
    ],
    recommendedAction: "Aplicar plantilla de registros DNS recomendada en el paso 1 de CYBERCHECK.",
  },
  {
    phase: 2,
    score: 76,
    status: "POSTURA EN TRANSICIÓN",
    badgeVariant: "cyan",
    title: "Bases Corregidas, Ajustes de Cabeceras Pendientes",
    shortDesc: "Se renovó el certificado SSL y se configuró SPF/DKIM. Resta forzar DMARC a cuarentena y activar HSTS.",
    businessImpact: "La mayoría de correos fraudulentos son marcados como spam, pero aún existe ventana para ataques de intermediario (MitM).",
    risksList: [
      "DMARC configurado en modo pasivo (p=none)",
      "Ausencia de encabezado defensivo HSTS en el servidor web",
      "Información de versión de Nginx visible en cabeceras Server",
    ],
    recommendedAction: "Seguir la guía paso a paso de Cloudflare y Nginx provista en el Dashboard.",
  },
  {
    phase: 3,
    score: 88,
    status: "PERÍMETRO BLINDADO",
    badgeVariant: "success",
    title: "Perímetro Robusto y Supervisión Continua",
    shortDesc: "Política DMARC estricta (p=reject), HSTS activado y monitoreo 24/7 activo ante cualquier anomalía.",
    businessImpact: "Tranquilidad para directores, auditores e inversores. Correos legítimos con máxima tasa de entrega en bandejas de entrada.",
    risksList: [
      "0 vulnerabilidades críticas o de alto impacto activas",
      "Cadena de certificados criptográfica A+ verificada",
      "Alertas proactivas automáticas configuradas ante cambios DNS",
    ],
    recommendedAction: "Mantener la supervisión continua para detectar subdominios huérfanos futuros.",
  },
];

export const SecurityScoreStory: React.FC = () => {
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState(1); // Default to 76

  const activePhase = PHASES[selectedPhaseIndex];

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            MÉTRICA CUANTITATIVA CLARA
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            ¿Qué es el Security Score y por qué le importa a tu negocio?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            Los reportes tradicionales con 200 páginas de jerga técnica confunden a directores e inversores. CYBERCHECK sintetiza la postura de tu perímetro en una sola métrica de 0 a 100 con impacto de negocio.
          </p>
        </div>

        {/* 3-Step Interactive Phase Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PHASES.map((p, idx) => {
            const isSelected = selectedPhaseIndex === idx;
            return (
              <button
                key={p.phase}
                type="button"
                onClick={() => setSelectedPhaseIndex(idx)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 relative cursor-pointer ${
                  isSelected
                    ? "bg-slate-900/90 border-cyan-500/60 shadow-[0_0_30px_-5px_rgba(6,182,212,0.25)] -translate-y-1 backdrop-blur-xl"
                    : "bg-slate-900/40 border-white/[0.06] hover:border-white/15 hover:bg-slate-900/60 opacity-80 hover:opacity-100 backdrop-blur-md"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">
                    FASE 0{p.phase}
                  </span>
                  <span
                    className={`text-2xl font-black font-mono ${
                      p.score < 70
                        ? "text-rose-400"
                        : p.score < 80
                        ? "text-cyan-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {p.score} / 100
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-1 font-sans">{p.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{p.shortDesc}</p>

                {isSelected && (
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-cyan-400 text-slate-950 text-[9px] font-mono font-bold px-2 py-0.2 rounded-full uppercase">
                    Seleccionado
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Breakdown Card of Selected Phase */}
        <div className="rounded-3xl border border-white/[0.08] bg-slate-900/50 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl shadow-cyan-950/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-5">
            <div className="flex items-center gap-4">
              <div
                className={`h-16 w-16 rounded-full border-4 flex items-center justify-center font-mono font-bold text-2xl shrink-0 ${
                  activePhase.score < 70
                    ? "border-rose-500/40 text-rose-400"
                    : activePhase.score < 80
                    ? "border-cyan-500/40 text-cyan-400"
                    : "border-emerald-500/40 text-emerald-400"
                }`}
              >
                {activePhase.score}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <Badge variant={activePhase.badgeVariant} size="sm">
                    {activePhase.status}
                  </Badge>
                  <span className="text-xs font-mono text-slate-400">
                    Línea de Postura Ponderada
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1 font-sans">
                  {activePhase.title}
                </h3>
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <span className="text-[10px] font-mono text-slate-500 block">IMPACTO DIRECTO</span>
              <span className="text-xs font-bold text-slate-300">Diligencia Debida & Asegurabilidad</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Business Impact */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold block">
                IMPACTO FINANCIERO Y OPERATIVO
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans bg-[#050811] p-4 rounded-xl border border-slate-800/80">
                {activePhase.businessImpact}
              </p>

              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300">
                <span className="font-bold block text-[10px] uppercase mb-0.5">Acción Recomendada:</span>
                {activePhase.recommendedAction}
              </div>
            </div>

            {/* Right: Detected Risks in this Phase */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold block">
                ESTADO DE LOS RIESGOS EN ESTA ETAPA
              </span>

              <div className="space-y-2">
                {activePhase.risksList.map((risk, rIdx) => (
                  <div
                    key={rIdx}
                    className="p-3 rounded-xl bg-[#050811] border border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-300"
                  >
                    {activePhase.score < 70 ? (
                      <AlertOctagon className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                    ) : activePhase.score < 80 ? (
                      <RefreshCw className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    <span>{risk}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
