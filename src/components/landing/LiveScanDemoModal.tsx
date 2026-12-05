"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Play,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const SIMULATED_STAGES = [
  { step: 1, text: "Validando titularidad y verificando defensas Anti-SSRF...", time: 300 },
  { step: 2, text: "Resolviendo registros DNS (A, MX, TXT, CAA, NS)...", time: 400 },
  { step: 3, text: "Inspeccionando criptografía SSL/TLS y vigencia de certificados...", time: 450 },
  { step: 4, text: "Auditando políticas de correo SPF, DKIM y modo DMARC...", time: 500 },
  { step: 5, text: "Verificando cabeceras HTTP (HSTS, CSP, X-Frame, X-Content)...", time: 400 },
  { step: 6, text: "Mapeando puertos estándar abiertos (80, 443, 8080)...", time: 400 },
  { step: 7, text: "Analizando fugas de versión y huellas tecnológicas en headers...", time: 350 },
  { step: 8, text: "Calculando ponderación cuantitativa del Security Score vCISO...", time: 400 },
];

export interface LiveScanDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LiveScanDemoModal: React.FC<LiveScanDemoModalProps> = ({ isOpen, onClose }) => {
  const [targetDomain, setTargetDomain] = useState("andina-distribucion.com");
  const [isRunning, setIsRunning] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [score, setScore] = useState(76);
  const [remediated, setRemediated] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const startScan = () => {
    setIsRunning(true);
    setIsFinished(false);
    setCurrentStage(0);
    setLogs([`[INIT] Iniciando auditoría perimetral autorizada para "${targetDomain}"...`]);
    setScore(76);
    setRemediated(false);
  };

  useEffect(() => {
    if (!isRunning) return;

    if (currentStage < SIMULATED_STAGES.length) {
      const current = SIMULATED_STAGES[currentStage];
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, `[FASE 0${current.step}] ${current.text}`]);
        setCurrentStage((prev) => prev + 1);
      }, current.time);
      return () => clearTimeout(timer);
    } else {
      setIsRunning(false);
      setIsFinished(true);
      setLogs((prev) => [
        ...prev,
        `[SUCCESS] Diagnóstico completo. Score inicial determinado: 76/100 (Moderado).`,
      ]);
    }
  }, [isRunning, currentStage]);

  const handleRemediate = () => {
    setRemediated(true);
    setScore(84);
    setLogs((prev) => [
      ...prev,
      `[REMEDIACIÓN EN VIVO] Se aplicó política DMARC "p=quarantine".`,
      `[POSTURA ACTUALIZADA] Security Score recalculado: 76 → 84 (+8 pts). Perímetro blindado contra suplantación.`,
    ]);
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Simulador de Auditoría Perimetral en Vivo"
      description="Experimentá cómo los 8 motores de CYBERCHECK evalúan un dominio sin requerir instalación."
      maxWidth="xl"
    >
      <div className="space-y-5 pt-2">
        {/* Domain input bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex-1 relative">
            <span className="absolute left-3 top-2.5 text-xs font-mono text-slate-500">https://</span>
            <input
              type="text"
              value={targetDomain}
              onChange={(e) => setTargetDomain(e.target.value)}
              disabled={isRunning}
              placeholder="tuempresa.com"
              className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-16 pr-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={startScan}
            disabled={isRunning}
            leftIcon={<Play className="h-3.5 w-3.5" />}
          >
            {isRunning ? "Auditando..." : "Ejecutar Auditoría"}
          </Button>
        </div>

        {/* Live Terminal */}
        <div className="rounded-xl bg-[#030712] border border-slate-800 p-4 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 text-[10px] text-slate-500 uppercase">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              <span>TERMINAL TELEMETRÍA // CYBERCHECK CORE v2.4</span>
            </div>
            {isRunning && (
              <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <RefreshCw className="h-3 w-3 animate-spin" />
                <span>EJECUTANDO FASE {currentStage + 1} DE 8</span>
              </span>
            )}
            {isFinished && (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                <span>FINALIZADO</span>
              </span>
            )}
          </div>

          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {logs.length === 0 ? (
              <p className="text-slate-500 italic">
                Presioná &quot;Ejecutar Auditoría&quot; para iniciar la simulación de los 8 motores pasivos.
              </p>
            ) : (
              logs.map((log, idx) => (
                <div
                  key={idx}
                  className={`text-[11px] leading-relaxed ${
                    log.includes("[SUCCESS]") || log.includes("[POSTURA ACTUALIZADA]")
                      ? "text-emerald-400 font-bold"
                      : log.includes("[FASE")
                      ? "text-slate-300"
                      : "text-cyan-400"
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Results Preview Card (when finished) */}
        {isFinished && (
          <div className="p-4 rounded-xl bg-[#091122] border border-cyan-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full border-4 border-slate-800 border-t-cyan-400 border-r-cyan-400 flex items-center justify-center shrink-0">
                <div className="text-center font-mono">
                  <span className="text-xl font-bold text-white">{score}</span>
                  <span className="text-[9px] text-slate-400 block -mt-1">/100</span>
                </div>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white font-mono">
                    Postura: {score >= 80 ? "Robusta" : "Moderada"}
                  </span>
                  {remediated && (
                    <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                      <TrendingUp className="h-3 w-3" />
                      +8 pts
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 font-sans">
                  {remediated
                    ? "¡DMARC corregido! Has mitigado el riesgo de spoofing corporativo."
                    : "1 hallazgo crítico: DMARC en modo pasivo (p=none) sin protección activa."}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {!remediated ? (
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleRemediate}
                  leftIcon={<Zap className="h-3.5 w-3.5 text-cyan-200" />}
                  className="w-full sm:w-auto text-xs"
                >
                  Simular Remediación DMARC
                </Button>
              ) : (
                <Link href="/dashboard" className="w-full sm:w-auto">
                  <Button variant="primary" size="sm" className="w-full sm:w-auto text-xs">
                    Ver en Consola Real →
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Footer CTAs */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500">
            * Simulación de auditoría defensiva pasiva. Cero intrusión ni afectación de servicios.
          </p>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Cerrar
            </Button>
            <Link href="/auth/register?plan=free">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-3 w-3" />}>
                Auditar mi Dominio Real
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Dialog>
  );
};
