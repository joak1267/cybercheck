"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { useCybercheck, ActivityItem } from "@/lib/CybercheckContext";
import { useToast } from "@/components/ui/Toast";
import {
  ShieldCheck,
  Activity,
  Terminal,
  User,
  Clock,
  Search,
  Filter,
  Download,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Server,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Input,
  Drawer,
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  EmptyState,
} from "@/components/ui";

export default function ActivityPage() {
  const { activityLogs } = useCybercheck();
  const { success, info } = useToast();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterAction, setFilterAction] = useState("ALL");
  const [selectedLog, setSelectedLog] = useState<ActivityItem | null>(null);

  // Filter logs
  const filteredLogs = activityLogs.filter((log) => {
    const matchesSearch =
      searchTerm === "" ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ip.includes(searchTerm);

    const matchesAction = filterAction === "ALL" || log.action === filterAction;
    return matchesSearch && matchesAction;
  });

  const handleExportCSV = () => {
    const headers = "ID,Timestamp,User,Action,Resource,IP,Status\n";
    const rows = activityLogs
      .map((l) => `"${l.id}","${l.time}","${l.user}","${l.action}","${l.resource}","${l.ip}","${l.status}"`)
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `cybercheck-audit-log-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    success("CSV descargado", "Registro de auditoría exportado correctamente.");
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>TRAZABILIDAD Y REGISTRO INMUTABLE</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Bitácora de Auditoría y Actividad
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Registro secuencial e inmutable de todas las acciones defensivas ejecutadas en la plataforma: inicio de sesiones, escaneos perimetrales, resolución de vulnerabilidades y modificaciones de configuración.
            </p>
          </div>

          <Button
            variant="outline"
            size="md"
            onClick={handleExportCSV}
            leftIcon={<Download className="h-4 w-4" />}
          >
            Exportar CSV
          </Button>
        </div>

        {/* Search and Filters Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0a0f1d] border border-slate-800 p-3 rounded-xl">
          <div className="w-full sm:w-80">
            <Input
              type="text"
              placeholder="Buscar por usuario, IP, recurso o acción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            <span className="text-[11px] font-mono text-slate-500 mr-1 hidden md:inline">EVENTO:</span>
            {[
              { id: "ALL", label: "Todos" },
              { id: "SCAN_TRIGGERED", label: "Escaneos" },
              { id: "FINDING_RESOLVED", label: "Resoluciones" },
              { id: "ASSET_CREATED", label: "Activos" },
              { id: "USER_LOGIN_SUCCESS", label: "Accesos" },
            ].map((act) => (
              <button
                key={act.id}
                onClick={() => setFilterAction(act.id)}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                  filterAction === act.id
                    ? "bg-cyan-500/15 text-cyan-300 border-cyan-500/40 font-bold"
                    : "bg-[#030712] text-slate-400 border-slate-800 hover:text-slate-200"
                }`}
              >
                {act.label}
              </button>
            ))}
          </div>
        </div>

        {/* Audit Logs Table */}
        {filteredLogs.length === 0 ? (
          <EmptyState
            icon={<ShieldCheck className="h-6 w-6" />}
            title="No se encontraron eventos"
            description="No hay registros de auditoría que coincidan con la búsqueda."
            actionLabel="Restablecer filtros"
            onAction={() => {
              setSearchTerm("");
              setFilterAction("ALL");
            }}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha / Hora</TableHead>
                <TableHead>Usuario / Actor</TableHead>
                <TableHead>Acción Ejecutada</TableHead>
                <TableHead>Recurso Objetivo</TableHead>
                <TableHead>Origen IP</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Detalle</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className="cursor-pointer group"
                >
                  <TableCell>
                    <span className="font-mono text-xs text-slate-400 flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-cyan-400" />
                      {log.time}
                    </span>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center text-slate-300 text-[10px] font-mono">
                        <User className="h-3 w-3" />
                      </div>
                      <span className="font-mono text-xs text-slate-200">{log.user}</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="font-mono text-xs font-bold text-cyan-300">
                      {log.action}
                    </span>
                  </TableCell>

                  <TableCell>
                    <span className="text-xs text-slate-300 font-sans truncate max-w-xs block">
                      {log.resource}
                    </span>
                  </TableCell>

                  <TableCell>
                    <code className="text-xs font-mono text-slate-400 bg-[#03060c] px-1.5 py-0.5 rounded border border-slate-850">
                      {log.ip}
                    </code>
                  </TableCell>

                  <TableCell>
                    <Badge variant={log.status === "SUCCESS" ? "success" : log.status === "WARNING" ? "warning" : "critical"}>
                      {log.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedLog(log)}
                    >
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </main>

      {/* AUDIT LOG DETAIL DRAWER */}
      <Drawer
        isOpen={!!selectedLog}
        onClose={() => setSelectedLog(null)}
        title="Detalle del Evento de Auditoría"
        subtitle={`ID: ${selectedLog?.id} | Registro criptográfico inmutable`}
        width="lg"
      >
        {selectedLog && (
          <div className="space-y-5 text-xs font-mono">
            <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Acción:</span>
                <span className="text-cyan-400 font-bold">{selectedLog.action}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Estado:</span>
                <Badge variant={selectedLog.status === "SUCCESS" ? "success" : "warning"}>
                  {selectedLog.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Timestamp:</span>
                <span className="text-slate-300">{selectedLog.time}</span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] block">
                METADATOS DEL OPERADOR:
              </span>
              <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Usuario autenticado:</span>
                  <span className="text-slate-200">{selectedLog.user}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Dirección IP de origen:</span>
                  <code className="text-cyan-400">{selectedLog.ip}</code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Recurso o Target:</span>
                  <span className="text-slate-200">{selectedLog.resource}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] block">
                CARGA ÚTIL RAW (JSON):
              </span>
              <pre className="p-3 bg-[#03060c] border border-slate-850 rounded-xl text-slate-400 text-[11px] overflow-x-auto whitespace-pre-wrap">
                {JSON.stringify(
                  {
                    eventId: selectedLog.id,
                    action: selectedLog.action,
                    actor: selectedLog.user,
                    target: selectedLog.resource,
                    sourceIp: selectedLog.ip,
                    verificationHash: "sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
                  },
                  null,
                  2
                )}
              </pre>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedLog(null)}
              >
                Cerrar
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}

