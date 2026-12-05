"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  ShieldCheck,
  AlertOctagon,
  Globe,
  FileText,
  Clock,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const FeatureBentoGrid: React.FC = () => {
  // Card 1: DMARC Policy Simulator State
  const [dmarcPolicy, setDmarcPolicy] = useState<"none" | "quarantine" | "reject">("quarantine");

  // Card 4: Incident Playbook Checklist State
  const [playbookSteps, setPlaybookSteps] = useState([
    { id: "step1", text: "Aislar VLAN afectada de la red local", done: true },
    { id: "step2", text: "Revocar tokens de sesión y sesiones OAuth", done: true },
    { id: "step3", text: "Rotar contraseñas administrativas y regenerar API keys", done: false },
  ]);

  const toggleStep = (index: number) => {
    const updated = [...playbookSteps];
    updated[index].done = !updated[index].done;
    setPlaybookSteps(updated);
  };

  const completedCount = playbookSteps.filter((s) => s.done).length;
  const containmentPercent = Math.round((completedCount / playbookSteps.length) * 100);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Ambient background light */}
      <div className="absolute top-1/3 -right-40 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            ARQUITECTURA DE CAPACIDADES
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Diseñado para la defensa perimetral de tu empresa
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            Cada módulo aborda un vector de riesgo real, combinando rigor técnico de nivel vCISO con microinteracciones de solución inmediata.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* BENTO CARD 1 (Large - 2 columns): Email Anti-Spoofing & DMARC Simulator */}
          <div className="lg:col-span-2 rounded-3xl surface-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Blindaje Anti-Spoofing de Correo</h3>
                    <p className="text-xs text-cyan-400 font-mono">SPF · DKIM · DMARC</p>
                  </div>
                </div>

                <Badge variant="cyan" size="sm">SIMULADOR ACTIVO</Badge>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                El 91% de los ciberataques inician por correo. Sin DMARC estricto, cualquiera puede suplantar tu dominio. Probá cómo reaccionan los servidores de correo (Gmail, Outlook) según la directiva configurada:
              </p>

              {/* Interactive Policy Switcher */}
              <div className="p-4 rounded-xl bg-[#050811] border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">
                    SELECCIONÁ LA POLÍTICA DMARC:
                  </span>
                  <div className="flex gap-1.5 font-mono text-xs">
                    {(["none", "quarantine", "reject"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setDmarcPolicy(p)}
                        className={`px-2.5 py-1 rounded-md transition-colors ${
                          dmarcPolicy === p
                            ? p === "reject"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold"
                              : p === "quarantine"
                              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                              : "bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold"
                            : "bg-slate-900 text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        p={p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Outcome Display */}
                <div className="p-3 rounded-lg border text-xs font-mono transition-all flex items-start gap-2.5">
                  {dmarcPolicy === "none" && (
                    <>
                      <AlertOctagon className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="font-bold text-rose-400">Modo Pasivo (Vulnerable):</span>
                        <p className="text-slate-400 text-[11px] font-sans">
                          Los servidores receptores aceptan los correos falsos y los entregan en la bandeja principal de tus clientes.
                        </p>
                      </div>
                    </>
                  )}
                  {dmarcPolicy === "quarantine" && (
                    <>
                      <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="font-bold text-cyan-400">Modo Cuarentena (Protegido):</span>
                        <p className="text-slate-400 text-[11px] font-sans">
                          Los correos suplantados son desviados automáticamente a la carpeta de Spam sin llegar a engañar a nadie.
                        </p>
                      </div>
                    </>
                  )}
                  {dmarcPolicy === "reject" && (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="font-bold text-emerald-400">Modo Rechazo Total (Blindado vCISO):</span>
                        <p className="text-slate-400 text-[11px] font-sans">
                          Los correos fraudulentos son bloqueados en tránsito y destruidos antes de que nadie pueda abrirlos.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
              <span>Auditoría automática semanal incluida en plan Professional</span>
              <Link href="/features" className="text-cyan-400 hover:underline flex items-center gap-1">
                <span>Ver detalles</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* BENTO CARD 2 (Medium - 1 column): AI-Driven Phishing Analyzer */}
          <div className="rounded-3xl surface-card p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <AlertOctagon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Analizador de Phishing y BEC</h3>
                  <p className="text-xs text-slate-400">IA Heurística de remitentes</p>
                </div>
              </div>

              {/* Simulated Suspicious Email Card */}
              <div className="p-3.5 rounded-xl bg-[#050811] border border-rose-900/40 space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate-500">CORREO SOSPECHOSO</span>
                  <span className="text-rose-400 font-bold">RIESGO 92 / 100</span>
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500">De: </span>
                  <span className="text-rose-400 underline">pagos@arnzon-billing.com</span>
                </div>
                <p className="text-[11px] text-slate-400 font-sans leading-tight">
                  Alerta: Dominio engañoso homográfico detectado. Suplanta la identidad corporativa solicitando transferencia urgente.
                </p>
              </div>
            </div>

            <Link href="/phishing" className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1">
              <span>Probar analizador en vivo</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {/* BENTO CARD 3 (Medium - 1 column): Perimeter DNS & Port Mapping */}
          <div className="rounded-3xl surface-card p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Supervisión de Puertos y DNS</h3>
                  <p className="text-xs text-slate-400">Mapeo pasivo de subdominios</p>
                </div>
              </div>

              {/* Mini Terminal Subdomain list */}
              <div className="p-3 rounded-xl bg-[#040711] border border-slate-800 font-mono text-[11px] space-y-1.5 text-slate-300">
                <div className="flex justify-between text-slate-400">
                  <span>andina-distribucion.com:443</span>
                  <span className="text-emerald-400 font-bold">HTTPS OK</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>api.andina-distribucion.com</span>
                  <span className="text-cyan-400">TLS 1.3</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>dev.andina-distribucion.com:8080</span>
                  <span className="text-amber-400 font-bold">EXPUESTO</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 font-sans">
              Descubre qué servicios de staging o puertos administrativos quedaron desprotegidos.
            </p>
          </div>

          {/* BENTO CARD 4 (Large - 2 columns): vCISO Incident Playbooks with Interactive Checklist */}
          <div className="lg:col-span-2 rounded-3xl surface-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Playbooks de Contingencia vCISO</h3>
                    <p className="text-xs text-cyan-400 font-mono">6 Protocolos Guiados de Respuesta Rápida</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-500 block">CONTENCIÓN</span>
                  <span className="text-sm font-bold font-mono text-cyan-400">{containmentPercent}%</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 font-sans">
                Ante un incidente, el pánico y la improvisación agravan el impacto financiero. Nuestros playbooks te guían con acciones exactas:
              </p>

              {/* Interactive checklist for Ransomware */}
              <div className="p-4 rounded-xl bg-[#050811] border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block mb-2">
                  PLAYBOOK DE CONTENCIÓN (HACÉ CLIC PARA COMPLETAR):
                </span>
                {playbookSteps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleStep(idx)}
                    className="w-full text-left flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-900 transition-colors text-xs font-mono cursor-pointer"
                  >
                    <div
                      className={`h-4 w-4 rounded flex items-center justify-center border transition-colors ${
                        s.done
                          ? "bg-cyan-500 border-cyan-400 text-slate-950"
                          : "border-slate-700 bg-slate-950"
                      }`}
                    >
                      {s.done && <CheckCircle2 className="h-3.5 w-3.5 stroke-[3]" />}
                    </div>
                    <span className={s.done ? "line-through text-slate-400" : "text-slate-200"}>
                      {s.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
              <span>Incluye protocolos para Ransomware, Phishing, Fuga de API Keys y DDoS</span>
              <Link href="/incidents" className="text-cyan-400 hover:underline flex items-center gap-1">
                <span>Ver centro de incidentes</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* BENTO CARD 5 (Medium - 1 column): Executive vCISO PDF Reports */}
          <div className="rounded-3xl surface-card p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Reportes Ejecutivos vCISO</h3>
                  <p className="text-xs text-slate-400">Exportables en PDF listo para imprimir</p>
                </div>
              </div>

              {/* PDF Document Preview Box */}
              <div className="p-4 rounded-xl bg-[#050811] border border-slate-800 text-xs space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>INFORME DE POSTURA</span>
                  <span className="text-emerald-400 font-bold">@media print</span>
                </div>
                <p className="font-bold text-white text-xs">
                  Auditoría Perimetral Trimestral para Directorio
                </p>
                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <span>Formato A4</span>
                  <span>·</span>
                  <span>Sin jerga técnica</span>
                  <span>·</span>
                  <span>Sello inmutable</span>
                </div>
              </div>
            </div>

            <Link href="/reports" className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1">
              <span>Generar reporte demo</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
