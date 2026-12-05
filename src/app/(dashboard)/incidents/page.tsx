"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { useCybercheck } from "@/lib/CybercheckContext";
import { useToast } from "@/components/ui/Toast";
import {
  Flame,
  CheckSquare,
  Square,
  AlertOctagon,
  Shield,
  Clock,
  ArrowRight,
  LifeBuoy,
  CheckCircle2,
  AlertTriangle,
  FileDown,
  RotateCcw,
  Check,
  Copy,
  SlidersHorizontal,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  ConfirmDialog,
  EmptyState,
} from "@/components/ui";
import { INCIDENT_PLAYBOOKS, PlaybookDefinition } from "@/lib/incident-engine/playbooks";

export default function IncidentsPage() {
  const { incidentProgress, toggleIncidentStep, incidentStatus, setIncidentStatus } = useCybercheck();
  const { success, info } = useToast();

  const [selectedPlaybookKey, setSelectedPlaybookKey] = useState<string>("ACCOUNT_TAKEOVER");
  const [isResolveModalOpen, setIsResolveModalOpen] = useState(false);
  const [copiedActionId, setCopiedActionId] = useState<string | null>(null);

  const currentPlaybook = INCIDENT_PLAYBOOKS[selectedPlaybookKey] || INCIDENT_PLAYBOOKS["ACCOUNT_TAKEOVER"];

  // Calculate progress for current playbook
  const completedSteps = currentPlaybook.steps.filter((s) => !!incidentProgress[s.id]).length;
  const totalSteps = currentPlaybook.steps.length;
  const progressPercent = Math.round((completedSteps / totalSteps) * 100);

  const handleCopyAction = (actionText: string, stepId: string) => {
    navigator.clipboard.writeText(actionText);
    setCopiedActionId(stepId);
    success("Instrucción copiada", "Pegala en tu terminal o panel administrativo.");
    setTimeout(() => setCopiedActionId(null), 2000);
  };

  const handleDeclareResolved = () => {
    // Mark all steps in current playbook as completed
    currentPlaybook.steps.forEach((s) => {
      if (!incidentProgress[s.id]) {
        toggleIncidentStep(s.id);
      }
    });
    setIncidentStatus("RESOLVED");
    setIsResolveModalOpen(false);
    success("Incidente declarado como resuelto", "La amenaza fue neutralizada y se restablecieron las operaciones.");
  };

  const handleResetChecklist = () => {
    currentPlaybook.steps.forEach((s) => {
      if (incidentProgress[s.id]) {
        toggleIncidentStep(s.id);
      }
    });
    setIncidentStatus("OPEN");
    info("Checklist reiniciado", "Podés comenzar de nuevo la respuesta técnica.");
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {/* Top Title Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-rose-400 mb-1">
              <Flame className="h-3.5 w-3.5" />
              <span>CENTRO DE CONTENCIÓN Y RESPUESTA A INCIDENTES (vCISO)</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Playbooks de Contención y Mitigación Rápida
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Seleccioná la contingencia activa que afecta a tu empresa. Seguí el procedimiento paso a paso guiado para neutralizar el vector de ataque, proteger evidencia y restaurar operaciones de forma segura.
            </p>
          </div>

          {/* Containment Status Card */}
          <div className="flex items-center gap-4 bg-[#090e1a] border border-slate-800 p-3.5 rounded-2xl shrink-0">
            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                NIVEL DE CONTENCIÓN
              </span>
              <div className="flex items-center justify-end gap-2 mt-0.5">
                <span className="text-sm font-bold font-mono text-white">
                  {completedSteps}/{totalSteps} pasos
                </span>
                <Badge
                  variant={
                    incidentStatus === "RESOLVED"
                      ? "success"
                      : incidentStatus === "CONTAINED"
                      ? "warning"
                      : "critical"
                  }
                >
                  {incidentStatus === "RESOLVED"
                    ? "RESUELTO"
                    : incidentStatus === "CONTAINED"
                    ? "CONTENIDO"
                    : "ACTIVO"}
                </Badge>
              </div>
            </div>

            {/* Circular Progress Gauge */}
            <div className="w-14 h-14 rounded-2xl bg-[#030712] border border-slate-800 flex flex-col items-center justify-center font-mono relative shrink-0">
              <span className="text-sm font-black text-cyan-400">{progressPercent}%</span>
              <span className="text-[8px] text-slate-500 font-bold uppercase">AVANCE</span>
            </div>
          </div>
        </div>

        {/* 6 Scenario Selector Grid */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">
              SELECCIONAR ESCENARIO DE RESPUESTA:
            </span>
            <span className="text-[11px] font-mono text-cyan-400">
              6 protocolos activos listos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.entries(INCIDENT_PLAYBOOKS).map(([key, pb]) => {
              const isSelected = selectedPlaybookKey === key;
              return (
                <div
                  key={key}
                  onClick={() => setSelectedPlaybookKey(key)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? "bg-cyan-950/20 border-cyan-500/60 shadow-lg shadow-cyan-500/10"
                      : "bg-[#090d18] border-slate-800/80 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant={
                        pb.severity === "CRITICAL"
                          ? "critical"
                          : pb.severity === "HIGH"
                          ? "warning"
                          : "info"
                      }
                      size="sm"
                    >
                      {pb.severity}
                    </Badge>
                    <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {pb.estimatedTime}
                    </span>
                  </div>

                  <h3
                    className={`text-xs font-bold font-mono tracking-tight mb-1.5 transition-colors ${
                      isSelected ? "text-cyan-300" : "text-white"
                    }`}
                  >
                    {pb.title}
                  </h3>

                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {pb.shortDescription}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Playbook Step-by-Step Execution Area */}
        <div className="bg-[#0b1120] border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  CHECKLIST OPERATIVO EN VIVO
                </span>
                <span>•</span>
                <span className="text-[11px] font-mono text-slate-400">
                  {currentPlaybook.estimatedTime} de respuesta estimada
                </span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {currentPlaybook.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetChecklist}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              >
                Reiniciar Checklist
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsResolveModalOpen(true)}
                leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
              >
                Declarar Incidente Resuelto
              </Button>
            </div>
          </div>

          {/* Steps List */}
          <div className="space-y-3">
            {currentPlaybook.steps.map((step, idx) => {
              const isChecked = !!incidentProgress[step.id];

              return (
                <div
                  key={step.id}
                  onClick={() => toggleIncidentStep(step.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                    isChecked
                      ? "bg-[#060a12]/80 border-emerald-900/50 opacity-75"
                      : step.isCritical
                      ? "bg-[#080d1a] border-rose-950/60 hover:border-slate-700"
                      : "bg-[#080d1a] border-slate-800/80 hover:border-slate-700"
                  }`}
                >
                  <button
                    type="button"
                    className="mt-1 text-cyan-400 hover:text-cyan-300 transition-colors shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleIncidentStep(step.id);
                    }}
                  >
                    {isChecked ? (
                      <CheckSquare className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Square className="h-5 w-5 text-slate-500" />
                    )}
                  </button>

                  <div className="flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          step.phase === "RESPONSE"
                            ? "critical"
                            : step.phase === "DETECTION"
                            ? "warning"
                            : step.phase === "RECOVERY"
                            ? "cyan"
                            : "success"
                        }
                        size="sm"
                      >
                        FASE: {step.phase}
                      </Badge>
                      {step.isCritical && !isChecked && (
                        <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-950/40 border border-rose-900/50 px-1.5 py-0.2 rounded uppercase">
                          ACCIÓN CRÍTICA
                        </span>
                      )}
                      <h4
                        className={`text-xs font-bold ${
                          isChecked ? "line-through text-slate-500" : "text-white"
                        }`}
                      >
                        {step.title}
                      </h4>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {step.description}
                    </p>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="bg-[#040711] border border-slate-800 p-3 rounded-lg flex items-center justify-between gap-2 mt-2 text-xs font-mono text-cyan-300"
                    >
                      <div className="truncate">
                        <span className="text-slate-500 uppercase text-[9px] block mb-0.5">
                          ACCIÓN EXACTA A REALIZAR:
                        </span>
                        <span className="select-all">{step.actionRequired}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyAction(step.actionRequired, step.id)}
                        className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors shrink-0"
                        title="Copiar acción"
                      >
                        {copiedActionId === step.id ? (
                          <Check className="h-4 w-4 text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* CONFIRM DECLARE RESOLVED MODAL */}
      <ConfirmDialog
        isOpen={isResolveModalOpen}
        onClose={() => setIsResolveModalOpen(false)}
        onConfirm={handleDeclareResolved}
        title="¿Declarar este incidente como resuelto?"
        description="Esta acción registrará que todas las medidas de aislamiento, revocación de accesos y restauración fueron completadas satisfactoriamente por el equipo de respuesta."
        confirmLabel="Confirmar y Cerrar Incidente"
        cancelLabel="Volver al checklist"
        isDestructive={false}
      />
    </>
  );
}
