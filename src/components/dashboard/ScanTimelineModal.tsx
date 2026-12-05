"use client";

import React from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  CheckCircle2,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Server,
  Lock,
  Globe,
  Activity,
  Zap,
} from "lucide-react";
import { useCybercheck } from "@/lib/CybercheckContext";

const SCAN_PHASES = [
  {
    step: 1,
    title: "Inicializando sonda perimetral defensiva",
    desc: "Validando sintaxis de dominio y políticas de escaneo autorizado.",
    icon: Globe,
  },
  {
    step: 2,
    title: "Comprobación perimetral SSRFGuard",
    desc: "Verificando que el dominio no apunte a IPs privadas (RFC 1918) ni metadatos cloud.",
    icon: ShieldCheck,
  },
  {
    step: 3,
    title: "Auditoría DNS & Protección de Correo (SPF / DMARC)",
    desc: "Consultando servidores raíz y verificando directivas contra suplantación.",
    icon: Server,
  },
  {
    step: 4,
    title: "Inspección Criptográfica SSL / TLS 1.3",
    desc: "Analizando cifrados, emisor de certificado y fecha de expiración.",
    icon: Lock,
  },
  {
    step: 5,
    title: "Verificación de Cabeceras Web (HSTS / CSP)",
    desc: "Sondeando transporte estricto HTTPS y políticas contra Clickjacking.",
    icon: ShieldAlert,
  },
  {
    step: 6,
    title: "Sondeo pasivo de puertos y servicios comunes",
    desc: "Verificando que bases de datos y escritorios remotos no estén expuestos.",
    icon: Activity,
  },
  {
    step: 7,
    title: "Cálculo matemático del Security Score (0 - 100)",
    desc: "Ponderando hallazgos con el algoritmo explicable y deducciones por severidad.",
    icon: Zap,
  },
  {
    step: 8,
    title: "Generación de resultados y reporte ejecutivo",
    desc: "Consolidando hallazgos traducidos a las 5 preguntas humanas.",
    icon: CheckCircle2,
  },
];

export const ScanTimelineModal: React.FC = () => {
  const { isScanModalOpen, setIsScanModalOpen, isScanning, scanStep, currentAsset } = useCybercheck();

  return (
    <Dialog
      isOpen={isScanModalOpen}
      onClose={() => {
        if (!isScanning) setIsScanModalOpen(false);
      }}
      maxWidth="xl"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block">
                AUDITORÍA DEFENSIVA EN TIEMPO REAL
              </span>
              <h3 className="text-base font-bold text-white tracking-tight">
                Escaneando {currentAsset.domain}
              </h3>
            </div>
          </div>

          <Badge variant={isScanning ? "cyan" : "success"} size="md">
            {isScanning ? "EN PROGRESO" : "COMPLETADO"}
          </Badge>
        </div>

        {/* Progress Timeline */}
        <div className="space-y-3">
          {SCAN_PHASES.map((phase) => {
            const isDone = scanStep > phase.step || (!isScanning && scanStep >= 8);
            const isCurrent = scanStep === phase.step && isScanning;
            const Icon = phase.icon;

            return (
              <div
                key={phase.step}
                className={`p-3 rounded-xl border transition-all flex items-start gap-3.5 ${
                  isDone
                    ? "bg-[#07130e] border-emerald-900/40 text-slate-200"
                    : isCurrent
                    ? "bg-[#091422] border-cyan-500/50 shadow-md shadow-cyan-500/10 text-white"
                    : "bg-[#060a12] border-slate-850 opacity-40 text-slate-400"
                }`}
              >
                {/* Status icon */}
                <div className="mt-0.5 shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : isCurrent ? (
                    <Loader2 className="h-4 w-4 text-cyan-400 animate-spin" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border border-slate-700 flex items-center justify-center text-[10px] font-mono text-slate-500">
                      {phase.step}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-0.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono font-semibold ${
                        isCurrent ? "text-cyan-300 font-bold" : isDone ? "text-slate-100" : "text-slate-400"
                      }`}
                    >
                      {phase.title}
                    </span>
                    {isDone && (
                      <span className="text-[10px] font-mono text-emerald-400">Listo</span>
                    )}
                    {isCurrent && (
                      <span className="text-[10px] font-mono text-cyan-400 animate-pulse">
                        Verificando...
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <p className="text-[11px] font-mono text-slate-400">
            {isScanning
              ? "Por favor no cierres esta ventana mientras finaliza la sonda..."
              : "✓ Postura de seguridad actualizada con éxito."}
          </p>
          <Button
            variant={isScanning ? "outline" : "primary"}
            size="sm"
            onClick={() => setIsScanModalOpen(false)}
            disabled={isScanning}
          >
            {isScanning ? "Ejecutando sonda..." : "Ver Resultados"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
};
