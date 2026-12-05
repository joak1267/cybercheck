"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";

export const BeforeAfterSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"both" | "before" | "after">("both");

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            VALOR REAL DE NEGOCIO
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Antes vs. Después de CYBERCHECK
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            La diferencia tangible entre la incertidumbre operativa y el control proactivo de tu perímetro.
          </p>

          {/* Tab Switcher */}
          <div className="pt-3 flex justify-center">
            <div className="inline-flex p-1.5 rounded-2xl bg-slate-900/80 border border-white/[0.08] text-xs font-mono backdrop-blur-md shadow-lg">
              <button
                type="button"
                onClick={() => setActiveTab("both")}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  activeTab === "both" ? "bg-cyan-500/20 text-cyan-300 font-bold shadow-sm shadow-cyan-500/10" : "text-slate-400 hover:text-white"
                }`}
              >
                Comparativa Dual
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("before")}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  activeTab === "before" ? "bg-rose-500/20 text-rose-300 font-bold shadow-sm shadow-rose-500/10" : "text-slate-400 hover:text-white"
                }`}
              >
                Sin CyberCheck
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("after")}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  activeTab === "after" ? "bg-emerald-500/20 text-emerald-300 font-bold shadow-sm shadow-emerald-500/10" : "text-slate-400 hover:text-white"
                }`}
              >
                Con CyberCheck
              </button>
            </div>
          </div>
        </div>

        {/* Comparative Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* BEFORE CARD */}
          {(activeTab === "both" || activeTab === "before") && (
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-rose-950/20 via-slate-900/40 to-slate-950/40 border border-rose-900/40 backdrop-blur-xl shadow-xl space-y-5 transition-all">
              <div className="flex items-center gap-2.5 text-rose-400 text-xs font-mono font-bold">
                <XCircle className="h-5 w-5 shrink-0" />
                <span>SIN CYBERCHECK (EL CAOS DEFENSIVO)</span>
              </div>

              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300 font-sans">
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold shrink-0">✕</span>
                  <span>Incertidumbre total sobre qué subdominios y puertos quedaron expuestos a internet.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold shrink-0">✕</span>
                  <span>Correos de la empresa rebotan o van a spam porque falta SPF, DKIM o DMARC.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold shrink-0">✕</span>
                  <span>Certificados SSL vencen por sorpresa, bloqueando las ventas de la tienda online.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold shrink-0">✕</span>
                  <span>Reportes estáticos de pentest incomprensibles de 200 páginas que nadie implementa.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-rose-400 font-bold shrink-0">✕</span>
                  <span>Sin protocolo de contingencia claro cuando un empleado sufre un intento de phishing.</span>
                </li>
              </ul>
            </div>
          )}

          {/* AFTER CARD */}
          {(activeTab === "both" || activeTab === "after") && (
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-emerald-950/20 via-slate-900/40 to-slate-950/40 border border-emerald-500/40 backdrop-blur-xl shadow-[0_0_35px_-8px_rgba(16,185,129,0.2)] space-y-5 transition-all">
              <div className="flex items-center gap-2.5 text-emerald-400 text-xs font-mono font-bold">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>CON CYBERCHECK (POSTURA BAJO CONTROL)</span>
              </div>

              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300 font-sans">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Security Score cuantitativo (0-100) supervisado continuamente en tiempo real.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Blindaje de correo corporativo para garantizar entregabilidad y bloquear fraudes BEC.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Alertas automáticas preventivas antes del vencimiento de certificados y servicios.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Explicaciones en lenguaje humano con soluciones paso a paso para tu hosting.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>Playbooks interactivos para contener incidentes en minutos con checklists guiados.</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
