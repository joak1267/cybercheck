"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Play,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroProductPreview } from "./HeroProductPreview";

export interface HeroSectionProps {
  onOpenDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo }) => {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
      {/* Ambient Gradient Halos */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Main Copy & CTAs */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono shadow-[0_0_20px_-4px_rgba(6,182,212,0.3)] backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="tracking-wider uppercase text-[11px] font-semibold">Postura Defensiva Continua para PyMEs y Empresas</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight sm:leading-tight text-balance break-normal">
            Conocé la postura de seguridad de tu empresa{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">
              antes de que sea vulnerada
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-sans">
            CYBERCHECK audita tu perímetro digital, protege la reputación de tu correo corporativo y te guía con pasos exactos para mitigar riesgos, sin requerir expertos en seguridad.
          </p>

          {/* CTAs Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/auth/register?plan=free" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto shadow-xl shadow-cyan-950/40 text-sm font-bold"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Analizar mi Empresa Gratis
              </Button>
            </Link>

            <Button
              variant="outline"
              size="lg"
              onClick={onOpenDemo}
              className="w-full sm:w-auto text-sm"
              leftIcon={<Play className="h-4 w-4 text-cyan-400" />}
            >
              Simular Auditoría en Vivo
            </Button>

            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto text-sm text-slate-400 hover:text-white"
                leftIcon={<Sparkles className="h-4 w-4 text-indigo-400" />}
              >
                Ver Demo
              </Button>
            </Link>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-400 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/50 border border-white/[0.06] backdrop-blur-sm">
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-medium text-slate-300">Titularidad Criptográfica</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/50 border border-white/[0.06] backdrop-blur-sm">
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-medium text-slate-300">Cero Intrusión Destructiva</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/50 border border-white/[0.06] backdrop-blur-sm">
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
              <span className="font-medium text-slate-300">Sin Agentes ni Plugins</span>
            </div>
          </div>
        </div>

        {/* Live Product Preview */}
        <HeroProductPreview onOpenDemo={onOpenDemo} />
      </div>
    </section>
  );
};
