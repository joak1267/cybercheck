"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  X,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useCybercheck } from "@/lib/CybercheckContext";
import { Button } from "@/components/ui/Button";

export const SetupChecklist: React.FC = () => {
  const {
    checklistSteps,
    toggleChecklistStep,
    isChecklistDismissed,
    setIsChecklistDismissed,
  } = useCybercheck();

  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isChecklistDismissed) return null;

  const completedCount = checklistSteps.filter((s) => s.completed).length;
  const totalCount = checklistSteps.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="w-full rounded-2xl bg-[#090f1d] border border-cyan-500/30 p-5 sm:p-6 space-y-4 relative shadow-xl shadow-cyan-950/20">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-white">
                LISTA DE CONFIGURACIÓN INICIAL
              </span>
              <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold">
                {completedCount} de {totalCount} completados ({percentage}%)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Completá estos pasos recomendados para blindar totalmente la postura de tu organización.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title={isCollapsed ? "Expandir" : "Colapsar"}
          >
            {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setIsChecklistDismissed(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Ocultar lista de configuración"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-cyan-400 transition-all duration-300 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Checklist Items */}
      {!isCollapsed && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {checklistSteps.map((step) => (
            <div
              key={step.id}
              className={`p-3 rounded-xl border transition-colors flex flex-col justify-between gap-3 ${
                step.completed
                  ? "bg-[#070b14] border-slate-800/80 text-slate-400"
                  : "bg-[#0b1222] border-cyan-500/30 text-white"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleChecklistStep(step.id)}
                  className="mt-0.5 text-cyan-400 hover:scale-110 transition-transform shrink-0"
                  title="Marcar como completado"
                >
                  {step.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-500" />
                  )}
                </button>
                <div className="space-y-0.5">
                  <p
                    className={`text-xs font-bold leading-tight ${
                      step.completed ? "line-through text-slate-400" : "text-white"
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <Link href={step.href}>
                  <Button
                    variant={step.completed ? "ghost" : "outline"}
                    size="sm"
                    className="text-[10px] h-6 px-2 py-0"
                    rightIcon={<ArrowRight className="h-2.5 w-2.5" />}
                  >
                    {step.actionText}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
