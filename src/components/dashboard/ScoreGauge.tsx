"use client";

import React from "react";
import { TrendingUp, TrendingDown, ShieldAlert, ShieldCheck, Mail, Lock, Server, Activity } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

interface ScoreGaugeProps {
  score: number;
  delta?: number;
  counts?: {
    critical: number;
    high: number;
    medium: number;
    low: number;
    info: number;
  };
}

export function ScoreGauge({
  score,
  delta = 4,
  counts = { critical: 0, high: 2, medium: 1, low: 0, info: 3 },
}: ScoreGaugeProps) {
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let grade = "F";
  let statusText = "Crítico";
  let statusBadgeVariant: "critical" | "warning" | "cyan" | "success" = "critical";
  let colorHex = "#f43f5e";

  if (score >= 90) {
    grade = "A";
    statusText = "Blindado";
    statusBadgeVariant = "success";
    colorHex = "#10b981";
  } else if (score >= 75) {
    grade = "B";
    statusText = "Favorable";
    statusBadgeVariant = "cyan";
    colorHex = "#06b6d4";
  } else if (score >= 60) {
    grade = "C";
    statusText = "Atención Requerida";
    statusBadgeVariant = "warning";
    colorHex = "#f59e0b";
  } else {
    grade = "D";
    statusText = "Riesgo Elevado";
    statusBadgeVariant = "critical";
    colorHex = "#ea580c";
  }

  return (
    <div className="bg-[#0d131f] border border-slate-800/80 rounded-2xl p-6 lg:p-8 relative overflow-hidden space-y-6">
      {/* Background glow */}
      <div
        className="absolute -top-32 -left-32 w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ backgroundColor: colorHex }}
      />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left: Radial Gauge */}
        <div className="flex items-center gap-6">
          <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke="#172233"
                strokeWidth="12"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke={colorHex}
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Inner Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-black font-mono text-white tracking-tight">
                {score}
              </span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                de 100 pts
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Badge variant={statusBadgeVariant} size="md">
                {statusText}
              </Badge>
              {delta !== undefined && (
                <span
                  className={`text-xs font-mono font-bold flex items-center gap-1 ${
                    delta >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {delta >= 0 ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5" />
                  )}
                  {delta >= 0 ? `+${delta}` : delta} vs escaneo anterior
                </span>
              )}
            </div>

            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Postura de Seguridad Global
            </h2>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              {score >= 90
                ? "Excelente nivel defensivo. Sin vectores de penetración pública críticos activos."
                : score >= 75
                ? "Postura favorable con observaciones. Es conveniente blindar directivas de correo."
                : "Atención requerida. Existen debilidades que facilitan ataques de suplantación o exposición."}
            </p>
          </div>
        </div>

        {/* Right: Severity Breakdown Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
          <Link
            href="/vulnerabilities?severity=CRITICAL"
            className="bg-[#070b12] hover:bg-[#0c121e] border border-rose-950/70 p-3.5 rounded-xl flex flex-col items-center justify-center min-w-[95px] transition-colors"
          >
            <span className="text-2xl font-black font-mono text-rose-500">{counts.critical}</span>
            <span className="text-[10px] font-mono uppercase text-rose-400 font-bold tracking-wider mt-0.5">CRÍTICOS</span>
          </Link>

          <Link
            href="/vulnerabilities?severity=HIGH"
            className="bg-[#070b12] hover:bg-[#0c121e] border border-orange-950/70 p-3.5 rounded-xl flex flex-col items-center justify-center min-w-[95px] transition-colors"
          >
            <span className="text-2xl font-black font-mono text-orange-400">{counts.high}</span>
            <span className="text-[10px] font-mono uppercase text-orange-400 font-bold tracking-wider mt-0.5">ALTOS</span>
          </Link>

          <Link
            href="/vulnerabilities?severity=MEDIUM"
            className="bg-[#070b12] hover:bg-[#0c121e] border border-amber-950/70 p-3.5 rounded-xl flex flex-col items-center justify-center min-w-[95px] transition-colors"
          >
            <span className="text-2xl font-black font-mono text-amber-400">{counts.medium}</span>
            <span className="text-[10px] font-mono uppercase text-amber-400 font-bold tracking-wider mt-0.5">MEDIOS</span>
          </Link>

          <Link
            href="/vulnerabilities?severity=LOW"
            className="bg-[#070b12] hover:bg-[#0c121e] border border-slate-800 p-3.5 rounded-xl flex flex-col items-center justify-center min-w-[95px] transition-colors"
          >
            <span className="text-2xl font-black font-mono text-slate-400">{counts.low + counts.info}</span>
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold tracking-wider mt-0.5">BAJOS/INFO</span>
          </Link>
        </div>
      </div>

      {/* 4 Defense Pillars with Click-to-View Action */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 border-t border-slate-800/80 pt-6">
        <Link
          href="/vulnerabilities?category=EMAIL_SECURITY"
          className="bg-[#080d1a] hover:bg-[#0b1326] border border-slate-800/80 hover:border-cyan-500/40 p-4 rounded-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-cyan-400 transition-colors">
              EMAIL SECURITY
            </span>
            <Mail className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl font-bold font-mono text-white">70%</span>
            <Badge variant="warning" size="sm">1 Observación</Badge>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">DMARC p=none</p>
        </Link>

        <Link
          href="/vulnerabilities?category=SECURITY_HEADERS"
          className="bg-[#080d1a] hover:bg-[#0b1326] border border-slate-800/80 hover:border-cyan-500/40 p-4 rounded-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-cyan-400 transition-colors">
              WEB SECURITY
            </span>
            <Server className="h-4 w-4 text-orange-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl font-bold font-mono text-white">55%</span>
            <Badge variant="warning" size="sm">2 Problemas</Badge>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Falta HSTS y X-Frame</p>
        </Link>

        <Link
          href="/vulnerabilities?category=SSL_TLS"
          className="bg-[#080d1a] hover:bg-[#0b1326] border border-slate-800/80 hover:border-cyan-500/40 p-4 rounded-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-cyan-400 transition-colors">
              SSL / TLS HEALTH
            </span>
            <Lock className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl font-bold font-mono text-white">100%</span>
            <Badge variant="success" size="sm">Blindado</Badge>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Certificado válido (74d)</p>
        </Link>

        <Link
          href="/vulnerabilities?category=EXPOSURE"
          className="bg-[#080d1a] hover:bg-[#0b1326] border border-slate-800/80 hover:border-cyan-500/40 p-4 rounded-xl transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-cyan-400 transition-colors">
              NETWORK EXPOSURE
            </span>
            <Activity className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl font-bold font-mono text-white">100%</span>
            <Badge variant="success" size="sm">Aislado</Badge>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Sin puertos DB expuestos</p>
        </Link>
      </div>
    </div>
  );
}
