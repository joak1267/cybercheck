"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Server,
  EyeOff,
  FileCheck,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Key,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/Button";

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>POSTURA DEFENSIVA Y TRANSPARENCIA RADICAL</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Seguridad desde el Diseño
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans">
              No mostramos sellos falsos ni garantizamos infalibilidad mágica. Presentamos con rigor técnico los principios arquitectónicos con los que protegemos a tu organización y a la comunidad.
            </p>
          </div>

          {/* Section 1: Domain Ownership Verification (Anti-Abuse) */}
          <section id="ownership" className="p-8 rounded-2xl bg-[#080d19] border border-cyan-500/40 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <Key className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider">
                  PRINCIPIO ÉTICO PRIMORDIAL
                </span>
                <h2 className="text-xl font-bold text-white">
                  Verificación Criptográfica Obligatoria de Titularidad
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              <strong>¿Puede un atacante utilizar CYBERCHECK para escanear a sus víctimas? No.</strong> En CYBERCHECK es técnicamente imposible auditar un dominio sin antes demostrar que se tiene control administrativo sobre el mismo.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#050811] border border-slate-800 text-xs space-y-1">
                <span className="font-bold text-cyan-400 font-mono block">1. Registro DNS TXT</span>
                <p className="text-slate-400 text-[11px]">
                  Inserción de un token unívoco firmado en la zona DNS del dominio.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#050811] border border-slate-800 text-xs space-y-1">
                <span className="font-bold text-cyan-400 font-mono block">2. Metaetiqueta HTML</span>
                <p className="text-slate-400 text-[11px]">
                  Inclusión de una etiqueta criptográfica en la raíz del servidor web.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#050811] border border-slate-800 text-xs space-y-1">
                <span className="font-bold text-cyan-400 font-mono block">3. Email Administrativo</span>
                <p className="text-slate-400 text-[11px]">
                  Confirmación con token efímero enviado a cuentas de seguridad verificadas.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Anti-SSRF Protection */}
          <section id="anti-ssrf" className="p-8 rounded-2xl bg-[#080d19] border border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider">
                  PROTECCIÓN DE INFRAESTRUCTURA
                </span>
                <h2 className="text-xl font-bold text-white">
                  Motor Anti-SSRF (Server-Side Request Forgery)
                </h2>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              Nuestro motor de escaneo valida rigurosamente cada hostname antes de enviar cualquier consulta para impedir ataques de SSRF y pivoteo hacia redes internas:
            </p>

            <ul className="space-y-2 text-xs font-mono text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Bloqueo estricto de direcciones Loopback (127.0.0.0/8, ::1, localhost)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Bloqueo de rangos de redes privadas RFC 1918 (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>Bloqueo del servicio de metadatos de proveedores Cloud (AWS/GCP/Azure 169.254.169.254)</span>
              </li>
            </ul>
          </section>

          {/* Section 3: Data Privacy & Zero Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#080d19] border border-slate-800 space-y-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <EyeOff className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Cero Almacenamiento de Credenciales</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                CYBERCHECK no solicita contraseñas de cPanel, claves SSH ni credenciales de base de datos. Toda la auditoría se efectúa de forma perimetral externa tal como la observaría cualquier tercero en internet.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#080d19] border border-slate-800 space-y-3">
              <div className="h-9 w-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Server className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white">Aislamiento Multitenant y RBAC</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Los datos y registros de auditoría de cada empresa están estrictamente separados a nivel de base de datos con políticas de aislamiento de tenant y roles de usuario (Propietario, Analista, Auditor).
              </p>
            </div>
          </div>

          {/* Section 4: Responsible Disclosure */}
          <div className="p-6 rounded-xl bg-[#050914] border border-slate-800 text-xs font-mono space-y-2">
            <span className="text-cyan-400 font-bold block">PROGRAMA DE DIVULGACIÓN RESPONSABLE</span>
            <p className="text-slate-400 font-sans">
              Si sos un investigador de seguridad y descubrís cualquier vulnerabilidad en nuestra plataforma, te solicitamos reportarla a{" "}
              <a href="mailto:security@cybercheck.local" className="text-cyan-400 hover:underline">
                security@cybercheck.local
              </a>
              . Nos comprometemos a responder en menos de 24 horas y coordinar la mitigación de manera segura.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center pt-4">
            <Link href="/auth/register">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Comenzar Auditoría de tu Organización
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
