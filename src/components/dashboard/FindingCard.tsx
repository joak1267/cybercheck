"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  AlertOctagon,
  Info,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Clock,
  ExternalLink,
  EyeOff,
  Copy,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FindingItem, useCybercheck } from "@/lib/CybercheckContext";

export function FindingCard({ finding }: { finding: FindingItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { resolveFinding, ignoreFinding } = useCybercheck();

  const isResolved = finding.status === "RESOLVED";
  const isIgnored = finding.status === "IGNORED";

  const handleCopyEvidence = () => {
    if (finding.technicalData) {
      navigator.clipboard.writeText(finding.technicalData);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const severityBadgeVariant: Record<string, "critical" | "high" | "medium" | "low" | "info"> = {
    CRITICAL: "critical",
    HIGH: "high",
    MEDIUM: "medium",
    LOW: "low",
    INFO: "info",
  };

  return (
    <div
      className={`rounded-xl border transition-all ${
        isResolved
          ? "bg-[#060c14]/50 border-emerald-900/40 opacity-70"
          : isIgnored
          ? "bg-[#070b12]/50 border-slate-800 opacity-50"
          : finding.severity === "CRITICAL"
          ? "bg-rose-950/15 border-rose-900/60 hover:border-rose-700/80"
          : finding.severity === "HIGH"
          ? "bg-orange-950/15 border-orange-900/60 hover:border-orange-700/80"
          : "bg-[#0d131f] border-slate-800/80 hover:border-slate-700"
      } overflow-hidden`}
    >
      {/* Header clickable row */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 cursor-pointer flex items-start justify-between gap-4 select-none"
      >
        <div className="flex items-start gap-4">
          <div className="mt-1 shrink-0">
            {finding.severity === "CRITICAL" ? (
              <AlertOctagon className="h-5 w-5 text-rose-500" />
            ) : finding.severity === "HIGH" ? (
              <AlertTriangle className="h-5 w-5 text-orange-400" />
            ) : finding.severity === "MEDIUM" ? (
              <AlertTriangle className="h-5 w-5 text-amber-400" />
            ) : (
              <Info className="h-5 w-5 text-slate-400" />
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={severityBadgeVariant[finding.severity] || "info"} size="sm">
                {finding.severity}
              </Badge>
              <Badge variant="outline" size="sm">
                {finding.category.replace("_", " ")}
              </Badge>
              {finding.scoreDeduction > 0 && !isResolved && (
                <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-950/40 border border-rose-900/50 px-1.5 py-0.2 rounded">
                  -{finding.scoreDeduction} PTS
                </span>
              )}
              {isResolved && (
                <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-1.5 py-0.2 rounded flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> RESUELTO
                </span>
              )}
              {isIgnored && (
                <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-900 border border-slate-800 px-1.5 py-0.2 rounded">
                  IGNORADO
                </span>
              )}
              <span className="text-[10px] font-mono text-cyan-400 flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {finding.priority}
              </span>
            </div>

            <h3 className={`text-sm font-bold tracking-tight ${isResolved ? "line-through text-slate-400" : "text-white"}`}>
              {finding.title}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              {finding.humanSummary}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 mt-1">
          <button className="text-slate-400 hover:text-white transition-colors p-1">
            {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expanded 5-Questions Body */}
      {isOpen && (
        <div className="border-t border-slate-800/80 bg-[#080d19] p-6 space-y-5 text-xs">
          {/* Framework 5 Preguntas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#0c1222] border border-slate-800 p-4 rounded-xl space-y-1">
              <span className="font-mono text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">
                ¿POR QUÉ IMPORTA PARA EL NEGOCIO?
              </span>
              <p className="text-slate-200 leading-relaxed">{finding.businessImpact}</p>
            </div>

            <div className="bg-[#0c1222] border border-slate-800 p-4 rounded-xl space-y-1">
              <span className="font-mono text-[10px] font-bold text-rose-400 uppercase tracking-wider block">
                ¿QUÉ RIESGO EXISTE?
              </span>
              <p className="text-slate-200 leading-relaxed">{finding.riskDetails}</p>
            </div>
          </div>

          {/* Remediation */}
          <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-[11px] font-bold uppercase tracking-wider">
              <CheckCircle2 className="h-4 w-4" />
              <span>¿CÓMO SOLUCIONARLO PASO A PASO?</span>
            </div>
            <p className="text-slate-200 leading-relaxed text-xs">{finding.remediation}</p>
          </div>

          {/* Provider Guides */}
          {finding.providerGuides && Object.keys(finding.providerGuides).length > 0 && (
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
                GUÍAS PASO A PASO SEGÚN TU PROVEEDOR:
              </span>
              <div className="space-y-2">
                {Object.entries(finding.providerGuides).map(([prov, guide]) => (
                  <div
                    key={prov}
                    className="p-3 rounded-lg bg-[#050811] border border-slate-800 font-mono text-xs text-slate-300"
                  >
                    <span className="text-cyan-400 font-bold block mb-1">▸ {prov}:</span>
                    <p className="font-sans text-xs text-slate-300">{guide}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Evidence */}
          {finding.technicalData && (
            <div className="bg-[#050811] p-3.5 rounded-lg border border-slate-800 relative group">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  EVIDENCIA TÉCNICA VERIFICADA:
                </span>
                <button
                  onClick={handleCopyEvidence}
                  className="text-slate-400 hover:text-cyan-400 flex items-center gap-1 text-[10px] font-mono"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? "Copiado" : "Copiar"}</span>
                </button>
              </div>
              <code className="text-[11px] font-mono text-slate-400 break-all">
                {finding.technicalData}
              </code>
            </div>
          )}

          {/* Actions Bar: Resolve or Ignore */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800/80">
            {!isIgnored && !isResolved && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => ignoreFinding(finding.id)}
                leftIcon={<EyeOff className="h-3.5 w-3.5" />}
              >
                Ignorar Riesgo
              </Button>
            )}

            {!isResolved ? (
              <Button
                variant="primary"
                size="sm"
                onClick={() => resolveFinding(finding.id)}
                leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
              >
                Marcar como Resuelto
              </Button>
            ) : (
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
                <CheckCircle2 className="h-4 w-4" /> Solucionado (Score recuperado)
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
