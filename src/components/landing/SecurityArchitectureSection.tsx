"use client";

import React from "react";
import { Lock, Shield, Server, EyeOff, Key, Terminal, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const SecurityArchitectureSection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            ARQUITECTURA DEFENSIVA
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Seguridad desde el diseño. Cero intrusión.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            Nuestra plataforma sigue principios de Confianza Cero y protección perimetral estricta para garantizar la integridad de todos los sistemas.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Item 1: Cryptographic Domain Ownership */}
          <div className="p-6 sm:p-8 rounded-3xl surface-card space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Key className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">PRINCIPIO ÉTICO OBLIGATORIO</span>
                <h3 className="text-base font-bold text-white">Validación Criptográfica de Titularidad</h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              <strong>¿Puede un atacante usar CYBERCHECK para escanear a sus víctimas? No.</strong> Exigimos demostrar control administrativo del dominio mediante un token DNS TXT firmado antes de habilitar cualquier informe.
            </p>

            <div className="p-3 rounded-xl bg-[#050811] border border-slate-800 font-mono text-xs text-slate-400 flex items-center justify-between">
              <span>Token unívoco:</span>
              <span className="text-cyan-400 font-bold">cybercheck-verification=cc_prod_...</span>
            </div>
          </div>

          {/* Item 2: Anti-SSRF Guard */}
          <div className="p-6 sm:p-8 rounded-3xl surface-card space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">DEFENSA DE RED</span>
                <h3 className="text-base font-bold text-white">Motor Anti-SSRF en Tiempo Real</h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Bloqueo estricto de cualquier consulta hacia rangos privados o de infraestructura para impedir pivoteo a redes locales:
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2 rounded-lg bg-[#050811] border border-slate-800 text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>RFC 1918 Bloqueado</span>
              </div>
              <div className="p-2 rounded-lg bg-[#050811] border border-slate-800 text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Loopback Bloqueado</span>
              </div>
              <div className="p-2 rounded-lg bg-[#050811] border border-slate-800 text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>AWS Metadata 169.254</span>
              </div>
              <div className="p-2 rounded-lg bg-[#050811] border border-slate-800 text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>Validación Pre-Resolv</span>
              </div>
            </div>
          </div>

          {/* Item 3: Multitenant Isolation */}
          <div className="p-6 sm:p-8 rounded-3xl surface-card space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Server className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">SEGMENTACIÓN DE DATOS</span>
                <h3 className="text-base font-bold text-white">Aislamiento Multitenant y RBAC</h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Los datos, reportes y registros de cada organización operan en espacios lógicos estrictamente segregados con control de acceso por roles (Propietario, Analista, Auditor de TI) y sesiones seguras.
            </p>
          </div>

          {/* Item 4: Zero Credentials Stored */}
          <div className="p-6 sm:p-8 rounded-3xl surface-card space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <EyeOff className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">CERO RIESGO DE FUGA</span>
                <h3 className="text-base font-bold text-white">Cero Almacenamiento de Credenciales</h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              CYBERCHECK no solicita ni almacena contraseñas de cPanel, llaves SSH privadas ni credenciales de base de datos. Todo el análisis se efectúa de forma perimetral externa tal como lo vería internet.
            </p>
          </div>
        </div>

        <div className="text-center pt-2">
          <Link href="/security">
            <Button variant="outline" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Ver Arquitectura de Seguridad Completa
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
