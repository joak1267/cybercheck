"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Lock, CheckCircle2, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface FinalCTASectionProps {
  onOpenDemo?: () => void;
}

export function FinalCTASection({ onOpenDemo }: FinalCTASectionProps) {
  const [domainInput, setDomainInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onOpenDemo) {
      onOpenDemo();
    }
  };

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background Grids and Radiant Ambient Lighting */}
      <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[400px] bg-gradient-to-r from-cyan-500/20 via-blue-600/15 to-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Glow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-6 backdrop-blur-xl shadow-lg shadow-cyan-950/40">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
          <span>EVALUACIÓN PERIMETRAL EN TIEMPO REAL</span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight max-w-3xl mx-auto leading-tight">
          Dejá de adivinar qué tan expuesta está tu empresa.
        </h2>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          Conocé tu <strong className="text-white font-semibold">Security Score</strong> exacto, identificá fugas en tus registros DNS y asegurá tu perímetro con pasos de remediación claros antes de que un atacante los encuentre.
        </p>

        {/* Interactive Quick Scan Input Form in Elevated Surface */}
        <div className="mt-10 max-w-xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl surface-card shadow-2xl shadow-cyan-950/50 backdrop-blur-2xl border border-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="flex-1 w-full flex items-center px-4 py-2.5">
              <span className="text-slate-500 text-sm font-mono mr-2 select-none">https://</span>
              <input
                type="text"
                placeholder="ejemplo-empresa.com"
                value={domainInput}
                onChange={(e) => setDomainInput(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none font-mono"
              />
            </div>
            <button
              type="submit"
              className="btn-dynamic-primary w-full sm:w-auto px-7 py-3 rounded-xl text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-lg shadow-cyan-500/25"
            >
              <span>Auditar Ahora</span>
              <ArrowRight className="h-4 w-4 text-slate-950" />
            </button>
          </form>

          {/* Quick domain presets */}
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-400">
            <span className="text-slate-500">Ejemplos rápidos:</span>
            {["uber.com", "mercadolibre.com", "auth0.com"].map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => {
                  setDomainInput(domain);
                  if (onOpenDemo) onOpenDemo();
                }}
                className="font-mono text-cyan-400 hover:text-cyan-300 hover:underline cursor-pointer"
              >
                {domain}
              </button>
            ))}
          </div>
        </div>

        {/* Alternative CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
          <Link
            href="/auth/register?plan=free"
            className="text-slate-300 hover:text-white font-medium underline underline-offset-4 decoration-cyan-500/40 hover:decoration-cyan-400 transition-colors"
          >
            O registrate directamente con plan Free ($0/mes) →
          </Link>
          <span className="text-slate-700 select-none">•</span>
          <Link
            href="/dashboard"
            className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
          >
            Explorar Dashboard Demo →
          </Link>
        </div>

        {/* Value Prop Micro-Badges in Frosted Pills */}
        <div className="mt-14 pt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2.5 px-3 py-2 rounded-xl bg-slate-900/50 border border-white/[0.05] text-xs text-slate-300 backdrop-blur-md">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Resultado en &lt;60s</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 px-3 py-2 rounded-xl bg-slate-900/50 border border-white/[0.05] text-xs text-slate-300 backdrop-blur-md">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>100% Pasivo (Sin riesgo)</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 px-3 py-2 rounded-xl bg-slate-900/50 border border-white/[0.05] text-xs text-slate-300 backdrop-blur-md">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Sin tarjeta requerida</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 px-3 py-2 rounded-xl bg-slate-900/50 border border-white/[0.05] text-xs text-slate-300 backdrop-blur-md">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Código de solución listo</span>
          </div>
        </div>
      </div>
    </section>
  );
}
