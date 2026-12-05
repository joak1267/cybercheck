"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Clock,
  Shield,
  Server,
  Zap,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";

const SERVICES = [
  {
    name: "Motor de Escaneo Perimetral (Core Engine)",
    description: "Auditoría no intrusiva de puertos, cabeceras y SSL/TLS",
    status: "OPERATIONAL",
    uptime: "99.99%",
    latency: "38ms",
  },
  {
    name: "Nodos Resolutores DNS y Filtro Anti-SSRF",
    description: "Validación de zonas DNS públicas y bloqueo de rangos privados",
    status: "OPERATIONAL",
    uptime: "100.0%",
    latency: "14ms",
  },
  {
    name: "Pipeline de Detección de Phishing y BEC",
    description: "Análisis heurístico de encabezados, enlaces y suplantación",
    status: "OPERATIONAL",
    uptime: "99.98%",
    latency: "185ms",
  },
  {
    name: "Servicio de Notificaciones y Webhooks",
    description: "Despacho inmediato de alertas críticas por email y HTTP",
    status: "OPERATIONAL",
    uptime: "100.0%",
    latency: "42ms",
  },
  {
    name: "API Gateway y Autenticación RBAC",
    description: "Control de sesiones, tokens de API y aislamiento multitenant",
    status: "OPERATIONAL",
    uptime: "99.99%",
    latency: "28ms",
  },
  {
    name: "Consola Web y Dashboard Ejecutivo",
    description: "Interfaz de usuario, generación de reportes e incidentes",
    status: "OPERATIONAL",
    uptime: "100.0%",
    latency: "18ms",
  },
];

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Activity className="h-3.5 w-3.5" />
              <span>ESTADO DE DISPONIBILIDAD EN TIEMPO REAL</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Estado de los Servicios de CYBERCHECK
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-sans">
              Monitoreo permanente de infraestructura, latencias de escaneo y disponibilidad de la plataforma defensiva.
            </p>
          </div>

          {/* Global Status Banner */}
          <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">
                  Todos los Sistemas Operan con Normalidad
                </h2>
                <p className="text-xs font-mono text-emerald-400">
                  Uptime promedio últimos 90 días: 99.98%
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
              <RefreshCw className="h-3.5 w-3.5 text-cyan-400 animate-spin" />
              <span>Actualizado hace 1 min</span>
            </div>
          </div>

          {/* Services List */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              SUBSISTEMAS Y NODOS DE ESCANEO
            </h3>

            <div className="border border-slate-800 rounded-2xl bg-[#080d19] divide-y divide-slate-800/80 overflow-hidden">
              {SERVICES.map((srv, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-800/20 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{srv.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                        OPERATIVO
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{srv.description}</p>
                  </div>

                  <div className="flex items-center gap-6 text-xs font-mono text-slate-400 shrink-0">
                    <div>
                      <span className="text-[10px] text-slate-500 block">DISPONIBILIDAD</span>
                      <span className="text-slate-200 font-bold">{srv.uptime}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">LATENCIA</span>
                      <span className="text-cyan-400 font-bold">{srv.latency}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Past Incidents Log */}
          <div className="space-y-4 pt-4">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              REGISTRO DE EVENTOS (ÚLTIMOS 30 DÍAS)
            </h3>

            <div className="p-6 rounded-2xl bg-[#080d19] border border-slate-800 space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>No se registraron incidentes de servicio ni caídas en los últimos 30 días.</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
