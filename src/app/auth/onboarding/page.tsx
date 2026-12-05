"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Globe,
  Lock,
  Activity,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

function OnboardingWelcomeContent() {
  const searchParams = useSearchParams();
  const domain = searchParams.get("domain") || "andina-distribucion.com";

  const STEPS_PREVIEW = [
    {
      num: "01",
      title: "Cuenta y Validación de Identidad",
      status: "COMPLETADO",
      done: true,
      desc: "Tu usuario y espacio de trabajo aislado han sido creados.",
    },
    {
      num: "02",
      title: "Verificación de Titularidad del Dominio",
      status: "SIGUIENTE PASO",
      done: false,
      current: true,
      desc: `Demostrar propiedad de ${domain} mediante DNS TXT o etiqueta HTML.`,
    },
    {
      num: "03",
      title: "Primer Escaneo Perimetral (8 Fases)",
      status: "PENDIENTE",
      done: false,
      desc: "Análisis pasivo de registros de correo, certificados y puertos abiertos.",
    },
    {
      num: "04",
      title: "Revelación del Security Score Inicial",
      status: "PENDIENTE",
      done: false,
      desc: "Diagnóstico cuantificado de postura y acceso al Dashboard.",
    },
  ];

  return (
    <div className="w-full max-w-2xl bg-[#090e1a] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-8 relative shadow-2xl">
      {/* Top Banner */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Sparkles className="h-4 w-4" />
          <span>BIENVENIDO A CYBERCHECK</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold">
          PASO 1 DE 4 COMPLETADO
        </span>
      </div>

      {/* Hero Welcome */}
      <div className="space-y-2 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Tu espacio seguro está listo
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
          Para garantizar la ética y el cumplimiento normativo, el siguiente paso indispensable es comprobar que sos el propietario o administrador técnico de <strong>{domain}</strong> antes de ejecutar el escaneo perimetral.
        </p>
      </div>

      {/* 4-Steps Roadmap */}
      <div className="space-y-3">
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
          HOJA DE RUTA DE CONFIGURACIÓN
        </span>

        <div className="space-y-2.5">
          {STEPS_PREVIEW.map((item) => (
            <div
              key={item.num}
              className={`p-4 rounded-xl border flex items-start justify-between gap-4 transition-all ${
                item.done
                  ? "bg-emerald-950/20 border-emerald-500/30 text-slate-300"
                  : item.current
                  ? "bg-[#0b1322] border-cyan-500/50 shadow-md shadow-cyan-950/30"
                  : "bg-[#060a14] border-slate-800/60 opacity-60"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`h-7 w-7 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                    item.done
                      ? "bg-emerald-500/20 text-emerald-400"
                      : item.current
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  {item.done ? <CheckCircle2 className="h-4 w-4" /> : item.num}
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-bold text-white">{item.title}</h2>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </div>

              <span
                className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider shrink-0 ${
                  item.done
                    ? "bg-emerald-500/20 text-emerald-300"
                    : item.current
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                    : "bg-slate-800 text-slate-500"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800/80">
        <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-cyan-400" />
          <span>El proceso de verificación toma menos de 2 minutos</span>
        </div>

        <Link
          href={`/auth/setup?domain=${encodeURIComponent(domain)}`}
          className="w-full sm:w-auto"
        >
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Verificar Titularidad del Dominio
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function OnboardingWelcomePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-2xl bg-[#090e1a] border border-slate-800 rounded-2xl p-8 text-center text-xs font-mono text-slate-400">
          Iniciando espacio de trabajo...
        </div>
      }
    >
      <OnboardingWelcomeContent />
    </Suspense>
  );
}
