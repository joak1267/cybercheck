"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Globe,
  TrendingUp,
  AlertOctagon,
  ShieldCheck,
  Lock,
  Mail,
  Server,
  Terminal,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export interface HeroProductPreviewProps {
  onOpenDemo?: () => void;
}

type PillarId = "email" | "ssl" | "exposure" | "headers";

interface PillarDetail {
  id: PillarId;
  name: string;
  percentage: number;
  colorClass: string;
  findingSeverity: "HIGH" | "MEDIUM" | "CRITICAL" | "LOW";
  findingTitle: string;
  findingDesc: string;
  remediationProvider: string;
  remediationCode: string;
}

const PILLARS_DATA: Record<PillarId, PillarDetail> = {
  email: {
    id: "email",
    name: "Seguridad de Correo (SPF/DMARC)",
    percentage: 65,
    colorClass: "bg-amber-400",
    findingSeverity: "HIGH",
    findingTitle: "DMARC en modo pasivo (p=none)",
    findingDesc:
      "Terceros no autorizados pueden enviar correos suplantando el dominio sin ser bloqueados por los servidores de destino.",
    remediationProvider: "Cloudflare DNS / CPanel",
    remediationCode: 'TXT _dmarc "v=DMARC1; p=quarantine; rua=mailto:dmarc@andina.com"',
  },
  ssl: {
    id: "ssl",
    name: "Criptografía SSL/TLS",
    percentage: 90,
    colorClass: "bg-emerald-400",
    findingSeverity: "MEDIUM",
    findingTitle: "Certificado con vencimiento en 28 días",
    findingDesc:
      "El certificado Let's Encrypt actual es válido pero se recomienda confirmar la renovación automática programada.",
    remediationProvider: "Certbot / Nginx",
    remediationCode: "sudo certbot renew --dry-run",
  },
  exposure: {
    id: "exposure",
    name: "Superficie de Exposición & Puertos",
    percentage: 85,
    colorClass: "bg-cyan-400",
    findingSeverity: "LOW",
    findingTitle: "Puerto 8080 accesible desde internet",
    findingDesc:
      "Servicio secundario de desarrollo expuesto sin lista blanca de IP. Riesgo de reconocimiento perimetral.",
    remediationProvider: "UFW / AWS Security Group",
    remediationCode: "sudo ufw deny 8080/tcp",
  },
  headers: {
    id: "headers",
    name: "Encabezados HTTP Defensivos",
    percentage: 60,
    colorClass: "bg-rose-400",
    findingSeverity: "HIGH",
    findingTitle: "Ausencia de directiva HSTS (Strict-Transport)",
    findingDesc:
      "Las conexiones web pueden ser degradadas a HTTP plano ante ataques de Man-in-the-Middle en redes WiFi públicas.",
    remediationProvider: "Nginx / Apache Config",
    remediationCode: 'add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";',
  },
};

export const HeroProductPreview: React.FC<HeroProductPreviewProps> = ({ onOpenDemo }) => {
  const [selectedPillar, setSelectedPillar] = useState<PillarId>("email");

  const currentDetail = PILLARS_DATA[selectedPillar];

  return (
    <div className="w-full max-w-5xl mx-auto select-none min-w-0">
      <div className="relative rounded-2xl border border-slate-800/90 bg-[#070c16]/90 p-3 sm:p-5 shadow-2xl backdrop-blur-xl transition-all overflow-hidden min-w-0">
        {/* Window Chrome Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-rose-500/80" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-slate-500 ml-2 hidden sm:inline">
              cybercheck-console // v2.4-telemetry
            </span>
          </div>

          <div className="flex items-center gap-3">
            {onOpenDemo && (
              <button
                type="button"
                onClick={onOpenDemo}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 font-bold transition-colors"
              >
                <Zap className="h-3 w-3 text-cyan-400" />
                <span>Demostración en vivo</span>
              </button>
            )}

            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-emerald-400 text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>SUPERVISIÓN ACTIVA</span>
            </div>
          </div>
        </div>

        {/* 3-Column Console Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch min-w-0">
          {/* Col 1: Score Gauge (4 cols) */}
          <div className="lg:col-span-4 bg-[#0b1120] border border-slate-800 rounded-xl p-5 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  POSTURA DE SEGURIDAD
                </span>
                <Badge variant="cyan" size="sm">
                  LÍNEA BASE
                </Badge>
              </div>

              <div className="flex items-center gap-4 my-3">
                <div className="relative h-24 w-24 rounded-full border-4 border-slate-800 border-t-cyan-400 border-r-cyan-400 flex items-center justify-center shrink-0">
                  <div className="text-center font-mono">
                    <span className="text-3xl font-black text-white">76</span>
                    <span className="text-[10px] text-slate-400 block -mt-1">/100</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-xs font-bold text-emerald-400 font-mono">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>+8 pts calculados</span>
                  </div>
                  <p className="text-xs text-slate-200 font-semibold font-sans">
                    Riesgo Moderado
                  </p>
                  <p className="text-[11px] text-slate-400 font-sans leading-tight">
                    Mitigá DMARC para alcanzar 84 pts.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="truncate">andina-distribucion.com</span>
              <span className="text-emerald-400 font-bold shrink-0">Verificado</span>
            </div>
          </div>

          {/* Col 2: 4 Interactive Pillars Tabs (4 cols) */}
          <div className="lg:col-span-4 bg-[#0b1120] border border-slate-800 rounded-xl p-5 space-y-3 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                4 PILARES DE DEFENSA (INTERACTIVOS)
              </span>
              <span className="text-[9px] font-mono text-cyan-400 uppercase">TOCÁ PARA VER</span>
            </div>

            <div className="space-y-2">
              {(Object.keys(PILLARS_DATA) as PillarId[]).map((key) => {
                const pillar = PILLARS_DATA[key];
                const isSelected = selectedPillar === key;

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedPillar(key)}
                    className={`w-full text-left p-2.5 rounded-lg border transition-all ${
                      isSelected
                        ? "bg-[#0f192c] border-cyan-500/60 shadow-sm shadow-cyan-950"
                        : "bg-[#080d19] border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className={isSelected ? "text-cyan-300 font-bold" : "text-slate-300"}>
                        {pillar.name}
                      </span>
                      <span className="font-bold text-white">{pillar.percentage}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${pillar.colorClass}`}
                        style={{ width: `${pillar.percentage}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Col 3: Dynamic Finding Card based on selected pillar (4 cols) */}
          <div className="lg:col-span-4 bg-[#0b1120] border border-slate-800 rounded-xl p-5 flex flex-col justify-between min-w-0">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  HALLAZGO RELACIONADO
                </span>
                <span
                  className={`text-[9px] font-mono px-2 py-0.2 rounded font-bold uppercase ${
                    currentDetail.findingSeverity === "HIGH"
                      ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                      : currentDetail.findingSeverity === "MEDIUM"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                      : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  }`}
                >
                  SEVERIDAD {currentDetail.findingSeverity}
                </span>
              </div>

              <h4 className="text-xs font-bold text-white leading-tight font-sans">
                {currentDetail.findingTitle}
              </h4>

              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                {currentDetail.findingDesc}
              </p>

              {/* Code Snippet Box */}
              <div className="p-2.5 rounded-lg bg-[#050811] border border-slate-800 font-mono text-[10px] space-y-1 overflow-hidden">
                <span className="text-cyan-400 block font-bold">
                  Solución para {currentDetail.remediationProvider}:
                </span>
                <div className="text-slate-300 overflow-x-auto whitespace-pre-wrap break-all font-mono text-[9px] bg-slate-950 p-1.5 rounded">
                  {currentDetail.remediationCode}
                </div>
              </div>
            </div>

            <div className="pt-3">
              <Link href="/dashboard" className="block w-full">
                <Button variant="outline" size="sm" className="w-full text-xs" rightIcon={<ArrowRight className="h-3 w-3" />}>
                  Abrir en Dashboard Live
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
