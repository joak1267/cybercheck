"use client";

import React from "react";
import {
  ShieldCheck,
  Clock,
  Lock,
  Layers,
  CheckCircle2,
  Server,
} from "lucide-react";

export const TrustBar: React.FC = () => {
  return (
    <section className="py-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900/70 via-[#070c16]/80 to-slate-900/70 border border-white/[0.08] p-6 sm:p-8 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left statement */}
          <div className="max-w-md text-center lg:text-left space-y-1.5">
            <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
              RIGOR DEFENSIVO SIN FRICCIÓN
            </span>
            <p className="text-sm font-semibold text-white font-sans leading-snug">
              Diseñado para que cualquier director de negocio entienda su nivel de riesgo sin necesidad de contratar un equipo SOC dedicado.
            </p>
          </div>

          {/* 4 Technical Indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full lg:w-auto">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] text-center space-y-1 hover:border-cyan-500/30 transition-all hover:scale-[1.02]">
              <span className="text-2xl font-black font-mono text-cyan-400 block">
                8 Fases
              </span>
              <span className="text-[11px] font-medium text-slate-400 block">
                Auditoría Pasiva
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] text-center space-y-1 hover:border-emerald-500/30 transition-all hover:scale-[1.02]">
              <span className="text-2xl font-black font-mono text-emerald-400 block">
                &lt; 60 seg
              </span>
              <span className="text-[11px] font-medium text-slate-400 block">
                Línea Base Lista
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] text-center space-y-1 hover:border-indigo-500/30 transition-all hover:scale-[1.02]">
              <span className="text-2xl font-black font-mono text-indigo-400 block">
                0% Caídas
              </span>
              <span className="text-[11px] font-medium text-slate-400 block">
                Cero Intrusión
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/[0.06] text-center space-y-1 hover:border-teal-500/30 transition-all hover:scale-[1.02]">
              <span className="text-2xl font-black font-mono text-teal-400 block">
                Anti-SSRF
              </span>
              <span className="text-[11px] font-medium text-slate-400 block">
                Filtro RFC 1918
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
