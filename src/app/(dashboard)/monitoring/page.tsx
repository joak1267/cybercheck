"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { useCybercheck } from "@/lib/CybercheckContext";
import { useToast } from "@/components/ui/Toast";
import {
  Activity,
  Bell,
  Clock,
  ShieldAlert,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
  Filter,
  RefreshCw,
  Sliders,
  Settings,
  ShieldCheck,
  Zap,
  Radio,
  SlidersHorizontal,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Dialog,
  Tabs,
  EmptyState,
} from "@/components/ui";

interface TimelineEvent {
  id: string;
  group: "Hoy" | "Ayer" | "Esta semana" | "Anteriores";
  time: string;
  category: "SSL" | "DNS" | "RISK" | "SCAN" | "SYSTEM";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "INFO" | "SUCCESS";
  title: string;
  description: string;
  scoreChange?: number;
  asset: string;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "evt-1",
    group: "Hoy",
    time: "10:35 hs",
    category: "SCAN",
    severity: "SUCCESS",
    title: "Auditoría perimetral periódica completada",
    description: "Evaluación sin impacto en rendimiento. Postura general validada en 76/100 (+0pts).",
    asset: "andina-distribucion.com",
  },
  {
    id: "evt-2",
    group: "Hoy",
    time: "09:42 hs",
    category: "DNS",
    severity: "HIGH",
    title: "Observación de política DMARC pasiva",
    description: "El registro _dmarc continúa configurado con p=none. Sin protección activa contra falsificación de identidad.",
    asset: "andina-distribucion.com",
  },
  {
    id: "evt-3",
    group: "Ayer",
    time: "18:30 hs",
    category: "SSL",
    severity: "INFO",
    title: "Certificado SSL auditado y vigente",
    description: "Certificado emitido por Let's Encrypt verificado. 74 días de vigencia restantes.",
    asset: "portal.andina-distribucion.com",
  },
  {
    id: "evt-4",
    group: "Ayer",
    time: "14:15 hs",
    category: "RISK",
    severity: "MEDIUM",
    title: "Verificación de cabeceras HTTP perimetrales",
    description: "Falta cabecera X-Frame-Options en el frontend principal. Riesgo potencial de Clickjacking.",
    asset: "andina-distribucion.com",
  },
  {
    id: "evt-5",
    group: "Esta semana",
    time: "10/09 - 03:00 hs",
    category: "SCAN",
    severity: "SUCCESS",
    title: "Verificación cartográfica de subdominios",
    description: "3 subdominios activos mapeados y sin servicios de administración accesibles públicamente.",
    asset: "Todos los dominios",
  },
  {
    id: "evt-6",
    group: "Esta semana",
    time: "08/09 - 11:20 hs",
    category: "SYSTEM",
    severity: "INFO",
    title: "Línea base de seguridad inicial registrada",
    description: "Configuración inicial de supervisión activa y reglas de detección de desviaciones.",
    asset: "Organización",
  },
];

export default function MonitoringPage() {
  const { runSecurityScan, isScanning } = useCybercheck();
  const { success, info } = useToast();

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);

  // Configuration States
  const [frequency, setFrequency] = useState("24h");
  const [threshold, setThreshold] = useState("5");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackAlerts, setSlackAlerts] = useState(false);

  // Filter events
  const filteredEvents = TIMELINE_EVENTS.filter((evt) => {
    if (selectedCategory === "ALL") return true;
    return evt.category === selectedCategory;
  });

  // Group events
  const groupedEvents = filteredEvents.reduce((acc, evt) => {
    if (!acc[evt.group]) acc[evt.group] = [];
    acc[evt.group].push(evt);
    return acc;
  }, {} as Record<string, TimelineEvent[]>);

  const handleSaveConfig = () => {
    setIsConfigModalOpen(false);
    success("Parámetros de supervisión actualizados", `Frecuencia: ${frequency} | Umbral: ${threshold} pts`);
  };

  const handleManualCheck = () => {
    runSecurityScan();
    info("Sondeo perimetral disparado", "Comprobando certificados y postura perimetral...");
  };

  const severityBadgeVariant: Record<string, "critical" | "high" | "medium" | "info" | "success"> = {
    CRITICAL: "critical",
    HIGH: "high",
    MEDIUM: "medium",
    INFO: "info",
    SUCCESS: "success",
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <Activity className="h-3.5 w-3.5" />
              <span>SUPERVISIÓN PERIMETRAL CONTINUA</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Monitoreo Continuo y Registro de Desviaciones
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              CYBERCHECK re-analiza tus activos autorizados de forma silenciosa e identifica de inmediato si un certificado está por caducar, si se alteró un registro DNS crítico o si la postura de seguridad experimentó una degradación.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="md"
              onClick={() => setIsConfigModalOpen(true)}
              leftIcon={<Settings className="h-4 w-4" />}
            >
              Configurar Alertas
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleManualCheck}
              isLoading={isScanning}
              leftIcon={<RefreshCw className={`h-4 w-4 ${isScanning ? "animate-spin" : ""}`} />}
            >
              Comprobar Ahora
            </Button>
          </div>
        </div>

        {/* Live Monitoring Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>FRECUENCIA DE SONDEO</span>
              <Clock className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">Cada {frequency}</div>
            <span className="text-[11px] text-slate-500 font-mono">Sondeo defensivo sin interrupciones</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>CANAL DE ALERTA</span>
              <Bell className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {emailAlerts && slackAlerts ? "Email & Slack" : emailAlerts ? "Email Inmediato" : "Webhooks"}
            </div>
            <span className="text-[11px] text-emerald-500/80 font-mono">admin@cybercheck.local</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>SENSIBILIDAD / UMBRAL</span>
              <Sliders className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-amber-400">Δ &gt; {threshold} pts</div>
            <span className="text-[11px] text-amber-500/80 font-mono">Disparo ante caídas de score</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>SUPERVISIÓN DE SSL</span>
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-cyan-400">74 días</div>
            <span className="text-[11px] text-cyan-500/80 font-mono">Vigencia de portal.andina...</span>
          </Card>
        </div>

        {/* Category Filters Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0a0f1d] border border-slate-800 p-3 rounded-xl">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Filter className="h-3.5 w-3.5 text-cyan-400" />
            <span>FILTRAR POR TIPO DE EVENTO:</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            {[
              { id: "ALL", label: "Todos los eventos" },
              { id: "DNS", label: "DNS & DMARC" },
              { id: "SSL", label: "Certificados SSL" },
              { id: "SCAN", label: "Escaneos Periódicos" },
              { id: "RISK", label: "Cabeceras & Riesgo" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                  selectedCategory === cat.id
                    ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/40 font-bold"
                    : "bg-[#030712] text-slate-400 border-slate-800 hover:text-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chronological Grouped Timeline */}
        <div className="space-y-6">
          {Object.keys(groupedEvents).length === 0 ? (
            <EmptyState
              icon={<Activity className="h-6 w-6" />}
              title="No hay eventos en esta categoría"
              description="No se registraron cambios perimetrales ni alertas para el filtro actual."
              actionLabel="Ver todos los eventos"
              onAction={() => setSelectedCategory("ALL")}
            />
          ) : (
            Object.entries(groupedEvents).map(([groupName, groupList]) => (
              <div key={groupName} className="space-y-3">
                {/* Group Heading */}
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                    {groupName}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    ({groupList.length} registros)
                  </span>
                </div>

                {/* Event Cards */}
                <div className="space-y-2.5">
                  {groupList.map((evt) => (
                    <div
                      key={evt.id}
                      className="p-4 rounded-xl bg-[#090e1a] border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="mt-1">
                          <Bell
                            className={`h-4 w-4 ${
                              evt.severity === "CRITICAL"
                                ? "text-rose-400"
                                : evt.severity === "HIGH"
                                ? "text-orange-400"
                                : evt.severity === "SUCCESS"
                                ? "text-emerald-400"
                                : "text-cyan-400"
                            }`}
                          />
                        </div>

                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant={severityBadgeVariant[evt.severity] || "info"} size="sm">
                              {evt.severity}
                            </Badge>
                            <span className="text-xs font-bold text-white font-mono">
                              {evt.title}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500 bg-slate-800/60 px-1.5 py-0.5 rounded">
                              {evt.asset}
                            </span>
                          </div>

                          <p className="text-xs text-slate-300 font-sans leading-relaxed">
                            {evt.description}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono text-slate-400 block">{evt.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* MONITORING CONFIGURATION MODAL */}
      <Dialog
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        title="Configurar Supervisión Perimetral"
        description="Ajustá la periodicidad de los análisis automáticos, los canales de notificación y los umbrales de alerta."
        maxWidth="md"
      >
        <div className="space-y-5">
          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              FRECUENCIA DE RE-ANÁLISIS PERIMETRAL
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "6h", label: "Cada 6 hs" },
                { id: "12h", label: "Cada 12 hs" },
                { id: "24h", label: "Cada 24 hs" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setFrequency(item.id)}
                  className={`p-2.5 rounded-lg border text-xs font-mono font-medium transition-all ${
                    frequency === item.id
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
              UMBRAL DE SENSIBILIDAD (CAÍDA DE SCORE)
            </label>
            <select
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              className="w-full bg-[#030712] border border-slate-800 rounded-lg p-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value="3">Alta sensibilidad (Caída de 3 o más puntos)</option>
              <option value="5">Moderada - Recomendada (Caída de 5 o más puntos)</option>
              <option value="10">Baja sensibilidad (Caída de 10 o más puntos)</option>
            </select>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="text-xs font-mono text-slate-300 block">
              CANALES DE NOTIFICACIÓN INMEDIATA
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 rounded-lg bg-[#050811] border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500"
                />
                <div className="text-xs">
                  <span className="font-bold text-slate-200 block font-mono">Notificaciones por Email</span>
                  <span className="text-slate-400">admin@cybercheck.local</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg bg-[#050811] border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={slackAlerts}
                  onChange={(e) => setSlackAlerts(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500"
                />
                <div className="text-xs">
                  <span className="font-bold text-slate-200 block font-mono">Canal de Slack / Teams</span>
                  <span className="text-slate-400">#seguridad-alertas (Webhook activo)</span>
                </div>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsConfigModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSaveConfig}
            >
              Guardar Configuración
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

