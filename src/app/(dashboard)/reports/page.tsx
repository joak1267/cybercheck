"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { useCybercheck } from "@/lib/CybercheckContext";
import { useToast } from "@/components/ui/Toast";
import {
  FileText,
  Printer,
  ShieldCheck,
  Calendar,
  Building,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Download,
  Plus,
  Copy,
  Check,
  FileCheck,
  BarChart3,
  ExternalLink,
  Shield,
  Layers,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  Dialog,
  Tabs,
  EmptyState,
} from "@/components/ui";

interface GeneratedReport {
  id: string;
  title: string;
  type: "EJECUTIVO" | "TÉCNICO" | "CUMPLIMIENTO" | "INCIDENTE";
  date: string;
  asset: string;
  score: number;
  criticalIssues: number;
}

const PREVIOUS_REPORTS: GeneratedReport[] = [
  {
    id: "rep-1",
    title: "Informe Ejecutivo Mensual - Postura Perimetral",
    type: "EJECUTIVO",
    date: "12 de Septiembre, 2026",
    asset: "andina-distribucion.com",
    score: 76,
    criticalIssues: 2,
  },
  {
    id: "rep-2",
    title: "Auditoría Técnica de Cabeceras y DNS",
    type: "TÉCNICO",
    date: "01 de Septiembre, 2026",
    asset: "portal.andina-distribucion.com",
    score: 84,
    criticalIssues: 1,
  },
  {
    id: "rep-3",
    title: "Post-Mortem: Intento de Suplantación de Cuenta",
    type: "INCIDENTE",
    date: "28 de Agosto, 2026",
    asset: "Organización General",
    score: 72,
    criticalIssues: 0,
  },
];

export default function ReportsPage() {
  const { score, assets, findings } = useCybercheck();
  const { success, info } = useToast();

  const [activeReportType, setActiveReportType] = useState<"EJECUTIVO" | "TÉCNICO">("EJECUTIVO");
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  // New report form
  const [genType, setGenType] = useState("EJECUTIVO");
  const [genAsset, setGenAsset] = useState("andina-distribucion.com");
  const [genPeriod, setGenPeriod] = useState("Últimos 30 días");

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const md = `# INFORME EJECUTIVO CYBERCHECK
- Organización: Distribuidora Andina SRL
- Dominio Auditado: andina-distribucion.com
- Security Score: ${score}/100
- Hallazgos Críticos/Altos Activos: ${findings.filter((f) => f.status === "ACTIVE").length}

## Resumen de Postura
La organización mantiene una postura general de nivel B. Certificados SSL/TLS verificados.
Recomendación urgente: migrar directiva DMARC a modo cuarentena/rechazo.`;

    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    success("Copiado al portapapeles", "Resumen ejecutivo en formato Markdown.");
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleCreateReport = () => {
    setIsGenerateModalOpen(false);
    success("Reporte generado con éxito", `${genType} para ${genAsset} compilado.`);
  };

  return (
    <>
      <div className="no-print">
        <Header />
      </div>

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-6xl mx-auto w-full space-y-6">
        {/* Top Controls Bar (Hidden in Print) */}
        <div className="no-print flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <FileText className="h-3.5 w-3.5" />
              <span>CENTRO DE REPORTES Y AUDITORÍAS DEFENSIVAS</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Informes Ejecutivos & Técnicos
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Exportá informes periódicos listos para presentar ante el directorio, clientes o aseguradoras de riesgo cibernético. Formato optimizado para impresión y PDF.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyMarkdown}
              leftIcon={copiedMd ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            >
              Copiar Markdown
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsGenerateModalOpen(true)}
              leftIcon={<Plus className="h-3.5 w-3.5" />}
            >
              Nuevo Informe
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handlePrint}
              leftIcon={<Printer className="h-3.5 w-3.5" />}
            >
              Imprimir / PDF
            </Button>
          </div>
        </div>

        {/* Previous Reports Shelf (Hidden in Print) */}
        <div className="no-print space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">
              HISTORIAL DE REPORTES GENERADOS:
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              {PREVIOUS_REPORTS.length} documentos archivados
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PREVIOUS_REPORTS.map((rep) => (
              <div
                key={rep.id}
                className="p-4 rounded-xl bg-[#090e1a] border border-slate-800 hover:border-slate-700 transition-all space-y-2 cursor-pointer"
                onClick={() => success("Documento cargado", rep.title)}
              >
                <div className="flex items-center justify-between">
                  <Badge variant={rep.type === "EJECUTIVO" ? "cyan" : rep.type === "TÉCNICO" ? "warning" : "outline"} size="sm">
                    {rep.type}
                  </Badge>
                  <span className="font-mono font-bold text-xs text-white">
                    Score: {rep.score}/100
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-100 line-clamp-1 font-mono">
                  {rep.title}
                </h4>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 border-t border-slate-850 pt-2">
                  <span>{rep.date}</span>
                  <span className="text-cyan-400">Ver reporte</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Printable Report Document Card */}
        <div className="bg-[#0c1220] border border-slate-800 rounded-2xl p-6 sm:p-12 space-y-8 shadow-2xl print:border-none print:shadow-none print:bg-white print:text-slate-900 print:p-0">
          {/* Document Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-slate-800 pb-8 print:border-slate-300">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-sm tracking-wider print:text-slate-800">
                <ShieldCheck className="h-5 w-5 text-cyan-400 print:text-slate-800" />
                <span>CYBERCHECK DEFENSIVE POSTURE AUDIT</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-mono print:text-slate-950">
                Informe Ejecutivo de Ciberseguridad
              </h2>
              <p className="text-xs text-slate-400 print:text-slate-600">
                Auditoría perimetral autorizada sin impacto operacional sobre activos públicos y exposición en Internet.
              </p>
            </div>

            <div className="bg-[#060a14] border border-slate-800 p-4 rounded-xl text-xs font-mono space-y-1.5 shrink-0 print:border-slate-300 print:bg-slate-50">
              <div className="flex items-center gap-2 text-slate-300 print:text-slate-800">
                <Building className="h-3.5 w-3.5 text-cyan-400 print:text-slate-600" />
                <span className="font-bold">Distribuidora Andina SRL</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 print:text-slate-600">
                <Calendar className="h-3.5 w-3.5 text-cyan-400 print:text-slate-600" />
                <span>12 de Septiembre, 2026</span>
              </div>
              <div className="text-[11px] text-slate-500 print:text-slate-600">
                Dominio: <code className="text-slate-300 print:text-slate-900">andina-distribucion.com</code>
              </div>
            </div>
          </div>

          {/* Executive Summary & Score Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#070b14] border border-slate-800 p-6 rounded-xl flex flex-col items-center justify-center text-center space-y-2 print:border-slate-300 print:bg-slate-50">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 print:text-slate-600">
                SECURITY SCORE GLOBAL
              </span>
              <span className="text-5xl font-black font-mono text-cyan-400 print:text-slate-950">
                {score}/100
              </span>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 print:border-slate-400 print:text-slate-800 print:bg-slate-100">
                POSTURA FAVORABLE (NIVEL B)
              </span>
            </div>

            <div className="md:col-span-2 bg-[#070b14] border border-slate-800 p-6 rounded-xl space-y-3 print:border-slate-300 print:bg-slate-50">
              <h3 className="text-xs font-bold text-white uppercase font-mono tracking-wider print:text-slate-900">
                RESUMEN EJECUTIVO PARA LA DIRECCIÓN
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans print:text-slate-700">
                La presencia digital de Distribuidora Andina SRL presenta un estándar de seguridad aceptable. Todos los certificados criptográficos SSL/TLS se encuentran correctamente firmados y no se detectaron servicios de administración ni bases de datos expuestas a Internet.
              </p>
              <p className="text-xs text-slate-300 leading-relaxed font-sans print:text-slate-700">
                Se detectaron <strong className="text-cyan-300 print:text-slate-950 font-mono">2 áreas de atención prioritaria</strong>: la política DMARC del correo corporativo no bloquea suplantaciones de facturas (modo observación pasiva p=none) y el portal web principal no declara cabeceras de transporte estricto HSTS.
              </p>
            </div>
          </div>

          {/* Key Findings List */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-2 print:text-slate-900 print:border-slate-300">
              HALLAZGOS Y PLAN DE ACCIÓN PRIORITARIO
            </h3>

            <div className="space-y-3">
              {findings.map((f, idx) => (
                <div
                  key={f.id || idx}
                  className="p-4 rounded-xl bg-[#070b14] border border-slate-800 space-y-2 print:border-slate-300 print:bg-slate-50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-mono print:text-slate-950">
                      {idx + 1}. {f.title}
                    </span>
                    <Badge variant={f.severity === "CRITICAL" ? "critical" : f.severity === "HIGH" ? "warning" : "info"} size="sm">
                      {f.severity}
                    </Badge>
                  </div>

                  <p className="text-xs text-slate-300 font-sans print:text-slate-700">
                    <strong className="text-slate-200 print:text-slate-900 font-mono">¿Qué significa para el negocio?: </strong>
                    {f.humanSummary}
                  </p>

                  <div className="bg-[#03060c] border border-slate-850 p-2.5 rounded text-xs font-mono text-cyan-300 print:bg-white print:border-slate-300 print:text-slate-800">
                    <strong className="text-slate-500 uppercase text-[10px] block mb-0.5">
                      PLAN DE CORRECCIÓN:
                    </strong>
                    {f.remediation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer of the Report */}
          <div className="border-t border-slate-800 pt-6 text-[11px] font-mono text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2 print:border-slate-300 print:text-slate-600">
            <span>Generado automáticamente por CYBERCHECK SaaS Platform</span>
            <span>Documento Confidencial - Solo para Uso Interno</span>
          </div>
        </div>
      </main>

      {/* GENERATE CUSTOM REPORT MODAL */}
      <Dialog
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        title="Generar Nuevo Reporte de Auditoría"
        description="Elegí el tipo de audiencia, el activo digital y el período de cobertura."
        maxWidth="md"
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              TIPO DE AUDITORÍA
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "EJECUTIVO", label: "Ejecutivo (Dirección / PyME)" },
                { id: "TÉCNICO", label: "Técnico Detallado (TI)" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setGenType(item.id)}
                  className={`p-2.5 rounded-lg border text-xs font-mono font-medium transition-all ${
                    genType === item.id
                      ? "border-cyan-500 bg-cyan-500/15 text-cyan-300 font-bold"
                      : "border-slate-800 bg-[#060a14] text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              ACTIVO OBJETIVO
            </label>
            <select
              value={genAsset}
              onChange={(e) => setGenAsset(e.target.value)}
              className="w-full bg-[#030712] border border-slate-800 rounded-lg p-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              {assets.map((a) => (
                <option key={a.id} value={a.domain}>
                  {a.domain} ({a.environment})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              PERÍODO DE TIEMPO
            </label>
            <select
              value={genPeriod}
              onChange={(e) => setGenPeriod(e.target.value)}
              className="w-full bg-[#030712] border border-slate-800 rounded-lg p-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option>Último escaneo perimetral</option>
              <option>Últimos 7 días</option>
              <option>Últimos 30 días</option>
              <option>Trimestral (Q3 2026)</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsGenerateModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleCreateReport}
            >
              Generar Documento
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

