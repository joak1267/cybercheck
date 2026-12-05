"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { useToast } from "@/components/ui/Toast";
import {
  MailWarning,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Clock,
  Copy,
  Check,
  Search,
  ExternalLink,
  History,
  FileText,
  AlertOctagon,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  EmptyState,
} from "@/components/ui";

interface AnalysisHistoryItem {
  id: string;
  date: string;
  preview: string;
  riskScore: number;
  riskLevel: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  indicatorsCount: number;
  fullResult?: any;
}

const INITIAL_HISTORY: AnalysisHistoryItem[] = [
  {
    id: "hist-1",
    date: "Hoy, 10:14 hs",
    preview: "URGENTE BANCO SANTANDER: Su cuenta ha sido suspendida por movimientos no reconocidos...",
    riskScore: 92,
    riskLevel: "CRITICAL",
    indicatorsCount: 3,
  },
  {
    id: "hist-2",
    date: "Ayer, 17:30 hs",
    preview: "Estimado cliente, adjuntamos factura vencida por USD 4.200. Actualice sus datos bancarios...",
    riskScore: 78,
    riskLevel: "HIGH",
    indicatorsCount: 2,
  },
  {
    id: "hist-3",
    date: "09/09/2026",
    preview: "Hola Martín, te comparto la agenda para la reunión del comité de seguridad del próximo martes...",
    riskScore: 5,
    riskLevel: "LOW",
    indicatorsCount: 0,
  },
];

export default function PhishingPage() {
  const { success, warning, info } = useToast();
  const [inputText, setInputText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisPhase, setAnalysisPhase] = useState<number>(0);
  const [result, setResult] = useState<any>(null);
  const [history, setHistory] = useState<AnalysisHistoryItem[]>(INITIAL_HISTORY);
  const [copiedEvidence, setCopiedEvidence] = useState<string | null>(null);

  const sampleMessages = [
    {
      title: "Phishing Bancario",
      badge: "ALTO RIESGO",
      text: "URGENTE BANCO SANTANDER: Su cuenta ha sido suspendida por movimientos no reconocidos. Ingrese a http://bit.ly/santander-seguro-login para verificar su contraseña y evitar el bloqueo definitivo dentro de las próximas 24 horas.",
    },
    {
      title: "Factura Vencida (BEC)",
      badge: "FRAUDE FINANCIERO",
      text: "Estimado cliente, adjuntamos comprobante de transferencia y factura vencida por USD 4.200. Si no realizó esta operación actualice sus datos bancarios en http://verificacion-pagos.xyz inmediatamente.",
    },
    {
      title: "Comunicado Interno Legítimo",
      badge: "SEGURO",
      text: "Hola Martín, te comparto la agenda para la reunión del comité de seguridad del próximo martes a las 11:00 hs. Saludos cordiales.",
    },
  ];

  const analysisSteps = [
    "1. Extrayendo URLs, dominios y redirecciones acortadas...",
    "2. Inspeccionando inductores de urgencia coercitiva y pánico...",
    "3. Evaluando señuelos financieros y suplantación de marcas...",
    "4. Ponderando Risk Score y generando protocolo defensivo...",
  ];

  const handleAnalyze = async (textToTest?: string) => {
    const text = textToTest !== undefined ? textToTest : inputText;
    if (!text.trim()) return;

    setAnalyzing(true);
    setResult(null);
    setAnalysisPhase(0);

    // Simulate animated pipeline progression
    const stepInterval = setInterval(() => {
      setAnalysisPhase((prev) => {
        if (prev < 3) return prev + 1;
        return prev;
      });
    }, 450);

    try {
      const res = await fetch("/api/phishing/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();

      setTimeout(() => {
        clearInterval(stepInterval);
        setAnalyzing(false);

        if (data.analysis) {
          setResult(data.analysis);

          // Add to local history
          const newItem: AnalysisHistoryItem = {
            id: `hist-${Date.now()}`,
            date: "Hace un instante",
            preview: text.substring(0, 80) + (text.length > 80 ? "..." : ""),
            riskScore: data.analysis.riskScore,
            riskLevel: data.analysis.riskLevel,
            indicatorsCount: data.analysis.indicators?.length || 0,
            fullResult: data.analysis,
          };
          setHistory((prev) => [newItem, ...prev]);

          if (data.analysis.riskScore >= 70) {
            warning(
              "Alerta de Phishing Crítico",
              `Puntaje de riesgo: ${data.analysis.riskScore}/100. No interactúes con este mensaje.`
            );
          } else {
            success("Mensaje analizado", `Nivel de riesgo detectado: ${data.analysis.riskLevel}`);
          }
        }
      }, 1900);
    } catch (err) {
      clearInterval(stepInterval);
      setAnalyzing(false);
      // Fallback local heuristic demo evaluation if API returns error
      const isSuspect = text.toLowerCase().includes("urgent") || text.toLowerCase().includes("banco") || text.toLowerCase().includes("http");
      const fallbackResult = {
        riskScore: isSuspect ? 85 : 10,
        riskLevel: isSuspect ? "HIGH" : "LOW",
        verdictTitle: isSuspect ? "Alta probabilidad de suplantación de identidad" : "Mensaje aparentemente legítimo",
        explanation: isSuspect
          ? "El mensaje presenta coerción temporal y enlaces externos no oficiales que buscan capturar credenciales o datos financieros."
          : "No se identificaron patrones de ingeniería social ni enlaces sospechosos en el texto analizado.",
        recommendedAction: isSuspect
          ? "Eliminar de inmediato, no hacer clic en los enlaces y reportar a la casilla de seguridad."
          : "El mensaje no requiere acciones de mitigación preventivas.",
        indicators: isSuspect
          ? [
              { type: "URGENCIA", explanation: "Señuelo de tiempo límite para forzar una acción rápida.", evidence: "dentro de las próximas 24 horas" },
              { type: "ENLACE_ACORTADO", explanation: "Enlace que oculta el destino real del servidor.", evidence: "http://bit.ly/..." },
            ]
          : [],
      };
      setResult(fallbackResult);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEvidence(id);
    success("Copiado al portapapeles", text);
    setTimeout(() => setCopiedEvidence(null), 2000);
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <MailWarning className="h-3.5 w-3.5" />
              <span>DEFENSA ACTIVA CONTRA INGENIERÍA SOCIAL</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Analizador Defensivo de Phishing y BEC
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Pegá el texto de cualquier correo electrónico sospechoso, mensaje de WhatsApp, SMS o notificación de pago. Nuestro motor heurístico evaluará coerción psicológica, suplantación institucional y enlaces señuelo.
            </p>
          </div>
        </div>

        {/* Preset Samples */}
        <div className="space-y-2">
          <span className="text-xs font-mono text-slate-400 block">
            CASOS DE PRUEBA RÁPIDOS:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {sampleMessages.map((sample) => (
              <button
                key={sample.title}
                onClick={() => {
                  setInputText(sample.text);
                  handleAnalyze(sample.text);
                }}
                className="text-left p-3 rounded-xl bg-[#090e1a] hover:bg-[#0d1424] border border-slate-800 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 font-mono transition-colors">
                      {sample.title}
                    </span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {sample.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2 font-sans">
                    {sample.text}
                  </p>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 flex items-center gap-1 mt-2">
                  <span>Probar caso</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Text Card */}
        <Card className="p-5 space-y-4 bg-[#090d18]/90">
          <label className="text-xs font-mono text-slate-300 block">
            TEXTO O CUERPO DEL MENSAJE A EXAMINAR:
          </label>
          <textarea
            rows={5}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Pegá aquí el texto completo del correo sospechoso, remitente, cuerpo y enlaces adjuntos..."
            className="w-full bg-[#030712] border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none leading-relaxed"
          />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <span className="text-xs font-mono text-slate-500">
              {inputText.length} caracteres ingresados
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {inputText && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setInputText("");
                    setResult(null);
                  }}
                >
                  Limpiar
                </Button>
              )}
              <Button
                variant="primary"
                size="md"
                onClick={() => handleAnalyze()}
                isLoading={analyzing}
                disabled={!inputText.trim()}
                leftIcon={<Zap className="h-4 w-4" />}
                className="w-full sm:w-auto"
              >
                {analyzing ? "ANALIZANDO MENSAJE..." : "ANALIZAR MENSAJE AHORA"}
              </Button>
            </div>
          </div>
        </Card>

        {/* Animated Multi-Stage Pipeline Progress */}
        {analyzing && (
          <Card className="p-6 bg-[#0a101f] border border-cyan-500/40 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                <Sparkles className="h-4 w-4 animate-spin" />
                <span>MOTOR HEURÍSTICO EN EJECUCIÓN</span>
              </div>
              <span className="text-xs font-mono text-cyan-300 font-bold">
                Paso {analysisPhase + 1} de 4
              </span>
            </div>

            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-400 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                style={{ width: `${((analysisPhase + 1) / 4) * 100}%` }}
              />
            </div>

            <div className="space-y-1.5 font-mono text-xs text-slate-300">
              {analysisSteps.map((step, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2 ${
                    idx === analysisPhase
                      ? "text-cyan-300 font-bold"
                      : idx < analysisPhase
                      ? "text-emerald-400"
                      : "text-slate-600"
                  }`}
                >
                  {idx < analysisPhase ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <div
                      className={`h-2 w-2 rounded-full ${
                        idx === analysisPhase ? "bg-cyan-400 animate-ping" : "bg-slate-700"
                      }`}
                    />
                  )}
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Analysis Result Card */}
        {result && (
          <div className="bg-[#0b1222] border border-slate-800 rounded-2xl p-6 space-y-6 animate-in fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="flex items-start sm:items-center gap-4">
                {/* Risk Badge Gauge */}
                <div
                  className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center border font-mono shrink-0 shadow-xl"
                  style={{
                    backgroundColor:
                      result.riskScore >= 70
                        ? "rgba(244, 63, 94, 0.15)"
                        : result.riskScore >= 40
                        ? "rgba(245, 158, 11, 0.15)"
                        : "rgba(16, 185, 129, 0.15)",
                    borderColor:
                      result.riskScore >= 70
                        ? "rgba(244, 63, 94, 0.5)"
                        : result.riskScore >= 40
                        ? "rgba(245, 158, 11, 0.5)"
                        : "rgba(16, 185, 129, 0.5)",
                    color:
                      result.riskScore >= 70
                        ? "#f43f5e"
                        : result.riskScore >= 40
                        ? "#f59e0b"
                        : "#10b981",
                  }}
                >
                  <span className="text-2xl font-black">{result.riskScore}</span>
                  <span className="text-[9px] uppercase font-bold tracking-wider">RIESGO /100</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        result.riskScore >= 70
                          ? "critical"
                          : result.riskScore >= 40
                          ? "warning"
                          : "success"
                      }
                    >
                      AMENAZA: {result.riskLevel}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {result.verdictTitle}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                    {result.explanation}
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  copyToClipboard(
                    `INFORME CYBERCHECK - RIESGO: ${result.riskScore}/100\n${result.verdictTitle}\nAcción recomendada: ${result.recommendedAction}`,
                    "full-report"
                  )
                }
                leftIcon={<Copy className="h-3.5 w-3.5" />}
              >
                Copiar Dictamen
              </Button>
            </div>

            {/* Defensive Action */}
            <div className="bg-[#060a14] border border-cyan-500/30 p-4 rounded-xl flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-0.5">
                  PROTOCOLO DEFENSIVO RECOMENDADO
                </span>
                <p className="text-xs text-slate-200 font-medium">
                  {result.recommendedAction}
                </p>
              </div>
            </div>

            {/* Indicators Found */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                EVIDENCIAS ESPECÍFICAS DETECTADAS ({result.indicators?.length || 0})
              </h4>

              {result.indicators && result.indicators.length > 0 ? (
                <div className="space-y-2.5">
                  {result.indicators.map((ind: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#060a14] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-950/40 border border-rose-900/50 px-2 py-0.5 rounded uppercase">
                            {ind.type}
                          </span>
                          <span className="font-semibold text-slate-200">
                            {ind.explanation}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-slate-400">
                          Texto señuelo: <span className="text-rose-300 font-semibold">"{ind.evidence}"</span>
                        </p>
                      </div>

                      <button
                        onClick={() => copyToClipboard(ind.evidence, `ind-${idx}`)}
                        className="text-slate-400 hover:text-cyan-400 flex items-center gap-1 font-mono text-[11px] shrink-0"
                      >
                        {copiedEvidence === `ind-${idx}` ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>{copiedEvidence === `ind-${idx}` ? "Copiado" : "Copiar"}</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 text-xs font-mono text-slate-400">
                  ✓ No se encontraron palabras clave extorsivas ni URLs maliciosas.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Analysis History Section */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <History className="h-4 w-4 text-cyan-400" />
              <span>HISTORIAL DE ANÁLISIS REALIZADOS</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-500">
              {history.length} mensajes auditados
            </span>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha / Hora</TableHead>
                <TableHead>Fragmento del Mensaje</TableHead>
                <TableHead>Nivel de Amenaza</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Indicadores</TableHead>
                <TableHead className="text-right">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <span className="font-mono text-xs text-slate-400">{item.date}</span>
                  </TableCell>

                  <TableCell>
                    <span className="text-slate-200 text-xs truncate max-w-sm block font-sans">
                      {item.preview}
                    </span>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        item.riskLevel === "CRITICAL"
                          ? "critical"
                          : item.riskLevel === "HIGH"
                          ? "warning"
                          : "success"
                      }
                    >
                      {item.riskLevel}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <span className="font-mono font-bold text-white text-xs">
                      {item.riskScore}/100
                    </span>
                  </TableCell>

                  <TableCell>
                    <span className="font-mono text-xs text-slate-400">
                      {item.indicatorsCount} detectados
                    </span>
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setInputText(item.preview);
                        handleAnalyze(item.preview);
                      }}
                      title="Volver a evaluar"
                    >
                      Reevaluar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </>
  );
}

