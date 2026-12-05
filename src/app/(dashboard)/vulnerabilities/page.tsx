"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { FindingCard } from "@/components/dashboard/FindingCard";
import { useCybercheck, FindingItem } from "@/lib/CybercheckContext";
import { useToast } from "@/components/ui/Toast";
import {
  ShieldAlert,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  Clock,
  LayoutList,
  Table as TableIcon,
  Copy,
  Check,
  EyeOff,
  ExternalLink,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Input,
  Drawer,
  Tabs,
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  EmptyState,
} from "@/components/ui";

export default function VulnerabilitiesPage() {
  const { findings, resolveFinding, ignoreFinding } = useCybercheck();
  const { success } = useToast();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterSeverity, setFilterSeverity] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [viewMode, setViewMode] = useState<"CARDS" | "TABLE">("TABLE");

  // Detail Drawer state
  const [selectedFinding, setSelectedFinding] = useState<FindingItem | null>(null);
  const [copiedEvidence, setCopiedEvidence] = useState(false);

  // Filter findings
  const filteredFindings = findings.filter((f) => {
    const matchesSev = filterSeverity === "ALL" || f.severity === filterSeverity;
    const matchesStatus = filterStatus === "ALL" || f.status === filterStatus;
    const matchesCat = filterCategory === "ALL" || f.category === filterCategory;
    const matchesSearch =
      searchTerm === "" ||
      f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.humanSummary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.remediation.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSev && matchesStatus && matchesCat && matchesSearch;
  });

  const activeCount = findings.filter((f) => f.status === "ACTIVE").length;
  const resolvedCount = findings.filter((f) => f.status === "RESOLVED").length;
  const criticalHighCount = findings.filter(
    (f) => f.status === "ACTIVE" && (f.severity === "CRITICAL" || f.severity === "HIGH")
  ).length;

  const handleCopyEvidence = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEvidence(true);
    success("Evidencia técnica copiada", text);
    setTimeout(() => setCopiedEvidence(false), 2000);
  };

  const severityBadgeVariant: Record<string, "critical" | "high" | "medium" | "low" | "info"> = {
    CRITICAL: "critical",
    HIGH: "high",
    MEDIUM: "medium",
    LOW: "low",
    INFO: "info",
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-orange-400 mb-1">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>CATÁLOGO DE HALLAZGOS Y VULNERABILIDADES</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Postura de Riesgos y Remediaciones
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Catálogo clasificado según impacto real de negocio. Cada hallazgo incluye la guía paso a paso para neutralizar el vector de ataque antes de su explotación.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#070c16] border border-slate-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode("TABLE")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                  viewMode === "TABLE"
                    ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <TableIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Matriz SOC</span>
              </button>
              <button
                onClick={() => setViewMode("CARDS")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                  viewMode === "CARDS"
                    ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <LayoutList className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Tarjetas</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Posture Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>TOTAL DETECTADOS</span>
              <ShieldAlert className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{findings.length}</div>
            <span className="text-[11px] text-slate-500 font-mono">En activos auditados</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>URGENTES (CRIT / HIGH)</span>
              <AlertOctagon className="h-4 w-4 text-rose-500" />
            </div>
            <div className="text-2xl font-bold font-mono text-rose-400">{criticalHighCount}</div>
            <span className="text-[11px] text-rose-500/80 font-mono">Requieren atención rápida</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>ACTIVAS PENDIENTES</span>
              <Clock className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-amber-400">{activeCount}</div>
            <span className="text-[11px] text-amber-500/80 font-mono">Restan puntaje al score</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>RESUELTAS</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">{resolvedCount}</div>
            <span className="text-[11px] text-emerald-500/80 font-mono">Puntaje recuperado</span>
          </Card>
        </div>

        {/* Filter Controls Toolbar */}
        <div className="bg-[#090e19] border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="w-full md:w-96">
              <Input
                type="text"
                placeholder="Buscar por debilidad, regla o mitigación..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                leftIcon={<Search className="h-4 w-4" />}
              />
            </div>

            {/* Severity Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              <span className="text-[11px] font-mono text-slate-500 mr-1 hidden sm:inline">SEVERIDAD:</span>
              {["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setFilterSeverity(sev)}
                  className={`text-xs font-mono px-2.5 py-1 rounded-md border transition-all ${
                    filterSeverity === sev
                      ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/40 font-bold"
                      : "bg-[#030712] text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  {sev === "ALL" ? "TODAS" : sev}
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Filter Row: Status & Category */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-850 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">ESTADO:</span>
              {(["ALL", "ACTIVE", "RESOLVED", "IGNORED"] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                    filterStatus === st
                      ? "bg-slate-700 text-white font-bold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {st === "ALL" ? "Todos" : st === "ACTIVE" ? "Activas" : st === "RESOLVED" ? "Resueltas" : "Ignoradas"}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-500">CATEGORÍA:</span>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-[#040813] border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-cyan-500"
              >
                <option value="ALL">Todas las categorías</option>
                <option value="EMAIL_SECURITY">Email Security (DMARC/SPF/DKIM)</option>
                <option value="SECURITY_HEADERS">Security Headers</option>
                <option value="SSL_TLS">SSL / TLS Ciphers</option>
                <option value="EXPOSURE">Exposición Perimetral</option>
                <option value="DNS">Configuración DNS</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content View: Table vs Cards */}
        {filteredFindings.length === 0 ? (
          <EmptyState
            icon={<ShieldAlert className="h-6 w-6" />}
            title="Sin hallazgos coincidentes"
            description="No se encontraron vulnerabilidades para los criterios y filtros seleccionados."
            actionLabel="Limpiar filtros"
            onAction={() => {
              setSearchTerm("");
              setFilterSeverity("ALL");
              setFilterStatus("ALL");
              setFilterCategory("ALL");
            }}
          />
        ) : viewMode === "TABLE" ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Severidad</TableHead>
                <TableHead>Vulnerabilidad / Vector</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Penalización</TableHead>
                <TableHead>Prioridad</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFindings.map((f) => (
                <TableRow
                  key={f.id}
                  onClick={() => setSelectedFinding(f)}
                  className="cursor-pointer group"
                >
                  <TableCell>
                    <Badge variant={severityBadgeVariant[f.severity] || "info"}>
                      {f.severity}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div>
                      <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {f.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate max-w-md">
                        {f.humanSummary}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="font-mono text-[11px] text-slate-400">
                      {f.category.replace("_", " ")}
                    </span>
                  </TableCell>

                  <TableCell>
                    {f.status === "RESOLVED" ? (
                      <span className="font-mono text-xs text-emerald-400">+0 (Resuelto)</span>
                    ) : (
                      <span className="font-mono text-xs text-rose-400 font-bold">
                        -{f.scoreDeduction} pts
                      </span>
                    )}
                  </TableCell>

                  <TableCell>
                    <span className="font-mono text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-cyan-400" />
                      {f.priority}
                    </span>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        f.status === "RESOLVED"
                          ? "success"
                          : f.status === "ACTIVE"
                          ? "warning"
                          : "outline"
                      }
                    >
                      {f.status === "RESOLVED" ? "RESUELTO" : f.status === "ACTIVE" ? "ACTIVO" : "IGNORADO"}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <div
                      className="flex items-center justify-end gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {f.status !== "RESOLVED" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => resolveFinding(f.id)}
                          className="text-emerald-400 hover:bg-emerald-950/40"
                          title="Marcar como resuelto"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedFinding(f)}
                        title="Ver detalle completo"
                      >
                        <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-cyan-400" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="space-y-4">
            {filteredFindings.map((finding) => (
              <FindingCard key={finding.id} finding={finding} />
            ))}
          </div>
        )}
      </main>

      {/* VULNERABILITY DETAIL DRAWER (5-QUESTIONS FRAMEWORK) */}
      <Drawer
        isOpen={!!selectedFinding}
        onClose={() => setSelectedFinding(null)}
        title={selectedFinding?.title || "Detalle de Vulnerabilidad"}
        subtitle={`Regla: ${selectedFinding?.code || ""} | Categoría: ${selectedFinding?.category || ""}`}
        width="xl"
      >
        {selectedFinding && (
          <div className="space-y-6">
            {/* Status and Severity Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#0b1120] border border-slate-800">
              <div className="flex items-center gap-2">
                <Badge variant={severityBadgeVariant[selectedFinding.severity] || "info"}>
                  {selectedFinding.severity}
                </Badge>
                <Badge
                  variant={
                    selectedFinding.status === "RESOLVED"
                      ? "success"
                      : selectedFinding.status === "ACTIVE"
                      ? "warning"
                      : "outline"
                  }
                >
                  {selectedFinding.status}
                </Badge>
              </div>

              <div className="text-xs font-mono">
                <span className="text-slate-400">Impacto en Score: </span>
                <span className="text-rose-400 font-bold">-{selectedFinding.scoreDeduction} PTS</span>
              </div>
            </div>

            {/* 5-Question Framework */}
            <div className="space-y-4">
              {/* Question 1: What is it? */}
              <div className="bg-[#0a0f1d] border border-slate-800 p-4 rounded-xl space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
                  1. ¿QUÉ ENCONTRÓ CYBERCHECK?
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {selectedFinding.humanSummary}
                </p>
              </div>

              {/* Question 2: Why it matters to business? */}
              <div className="bg-[#0a0f1d] border border-slate-800 p-4 rounded-xl space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                  2. ¿POR QUÉ IMPORTA PARA EL NEGOCIO?
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {selectedFinding.businessImpact}
                </p>
              </div>

              {/* Question 3: Risk Details */}
              <div className="bg-[#0a0f1d] border border-slate-800 p-4 rounded-xl space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-bold block">
                  3. ¿QUÉ PUEDE HACER UN ATACANTE SI NO SE CORRIGE?
                </span>
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {selectedFinding.riskDetails}
                </p>
              </div>

              {/* Question 4: Step-by-Step Remediation */}
              <div className="bg-emerald-950/20 border border-emerald-900/40 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-[11px] font-bold uppercase tracking-wider">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>4. ¿CÓMO SOLUCIONARLO PASO A PASO?</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {selectedFinding.remediation}
                </p>
              </div>

              {/* Provider Guides */}
              {selectedFinding.providerGuides && Object.keys(selectedFinding.providerGuides).length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    INSTRUCCIONES ESPECÍFICAS SEGÚN PROVEEDOR:
                  </span>
                  <div className="space-y-2">
                    {Object.entries(selectedFinding.providerGuides).map(([prov, guide]) => (
                      <div
                        key={prov}
                        className="p-3 rounded-lg bg-[#050811] border border-slate-800 text-xs font-mono"
                      >
                        <span className="text-cyan-400 font-bold block mb-1">▸ {prov}:</span>
                        <p className="font-sans text-slate-300 text-xs">{guide}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Evidence */}
              {selectedFinding.technicalData && (
                <div className="bg-[#050811] p-3.5 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      5. EVIDENCIA TÉCNICA VERIFICADA:
                    </span>
                    <button
                      onClick={() => handleCopyEvidence(selectedFinding.technicalData || "")}
                      className="text-slate-400 hover:text-cyan-400 flex items-center gap-1 text-[10px] font-mono"
                    >
                      {copiedEvidence ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{copiedEvidence ? "Copiado" : "Copiar"}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-400 break-all whitespace-pre-wrap bg-[#03060c] p-2.5 rounded border border-slate-850">
                    {selectedFinding.technicalData}
                  </pre>
                </div>
              )}
            </div>

            {/* Actions Bottom Bar */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              {selectedFinding.status !== "IGNORED" && selectedFinding.status !== "RESOLVED" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    ignoreFinding(selectedFinding.id);
                    setSelectedFinding(null);
                  }}
                  leftIcon={<EyeOff className="h-3.5 w-3.5" />}
                >
                  Ignorar Riesgo
                </Button>
              )}

              {selectedFinding.status !== "RESOLVED" ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    resolveFinding(selectedFinding.id);
                    setSelectedFinding(null);
                  }}
                  leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                >
                  Marcar como Resuelto
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedFinding(null)}
                >
                  Cerrar
                </Button>
              )}
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}
