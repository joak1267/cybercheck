"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Key,
  ShieldCheck,
  Globe,
  TrendingUp,
  FileCode,
  Bell,
  ArrowRight,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

const STEPS = [
  {
    step: "01",
    icon: Key,
    title: "Registrá tu empresa",
    subtitle: "Configuración en 30 segundos",
    description: "Creás tu cuenta con el correo corporativo y definís el dominio principal. Se provisiona un espacio seguro y aislado (tenant) sin solicitar tarjeta de crédito.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Verificá tu dominio",
    subtitle: "Titularidad ética y legal",
    description: "Añadís un registro TXT en tu zona DNS o una metaetiqueta HTML. Esto garantiza criptográficamente que nadie audite infraestructura ajena.",
  },
  {
    step: "03",
    icon: Globe,
    title: "Ejecutá el análisis",
    subtitle: "8 fases perimetrales pasivas",
    description: "El motor audita registros DNS, vigencia SSL/TLS, políticas SPF/DKIM/DMARC y puertos expuestos con 0% de afectación en tu tráfico web.",
  },
  {
    step: "04",
    icon: TrendingUp,
    title: "Conocé tu Score",
    subtitle: "Diagnóstico de 0 a 100",
    description: "Recibís la puntuación de postura y el desglose de los 4 pilares, destacando los 3 riesgos de mayor impacto comercial a resolver primero.",
  },
  {
    step: "05",
    icon: FileCode,
    title: "Corregí riesgos",
    subtitle: "Guías según tu hosting",
    description: "Accedé a instrucciones exactas con botones de copia para Cloudflare, cPanel, Nginx, Apache o AWS Route 53 sin tecnicismos innecesarios.",
  },
  {
    step: "06",
    icon: Bell,
    title: "Monitoreá continuamente",
    subtitle: "Supervisión 24/7 y playbooks",
    description: "CYBERCHECK audita periódicamente tu perímetro y te alerta por email ante certificados por vencer, cambios de DNS o posibles incidentes.",
  },
];

export const HowItWorksSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeStep = STEPS[activeStepIndex];
  const Icon = activeStep.icon;

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            IMPLEMENTACIÓN EN 5 MINUTOS
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Cómo funciona CYBERCHECK en 6 pasos
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            Un flujo transparente y ético diseñado para proteger la continuidad de tu negocio sin fricción técnica.
          </p>
        </div>

        {/* Stepper Timeline Navigation (Horizontal on Desktop, Scrollable) */}
        <div className="rounded-3xl surface-card p-3 sm:p-4 overflow-x-auto min-w-0">
          <div className="flex items-center justify-between min-w-[720px] gap-2">
            {STEPS.map((s, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex-1 p-3 rounded-2xl text-left transition-all relative cursor-pointer ${
                    isActive
                      ? "bg-cyan-500/15 border border-cyan-500/40 shadow-md shadow-cyan-950/30"
                      : "hover:bg-slate-800/40 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-xs font-mono font-black ${
                        isActive ? "text-cyan-400" : "text-slate-500"
                      }`}
                    >
                      {s.step}
                    </span>
                    <span
                      className={`text-xs font-bold truncate ${
                        isActive ? "text-white" : "text-slate-400"
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 truncate block">
                    {s.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detailed Card */}
        <div className="rounded-3xl surface-card p-6 sm:p-8 flex flex-col md:flex-row items-start gap-6">
          <div className="h-16 w-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <Icon className="h-8 w-8" />
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span>PASO {activeStep.step}</span>
              <span>·</span>
              <span className="text-slate-400">{activeStep.subtitle}</span>
            </div>
            <h3 className="text-xl font-bold text-white font-sans">
              {activeStep.title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {activeStep.description}
            </p>
          </div>

          <div className="shrink-0 pt-2 w-full md:w-auto">
            <Link href="/how-it-works" className="block w-full">
              <Button variant="outline" size="md" className="w-full md:w-auto text-xs">
                Ver Guía Completa de Pasos →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
