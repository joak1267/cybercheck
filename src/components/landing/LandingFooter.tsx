"use client";

import React from "react";
import Link from "next/link";
import { CybercheckLogo } from "./CybercheckLogo";
import { ShieldCheck, Lock, ExternalLink, Activity, Terminal } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="w-full relative bg-gradient-to-b from-[#030712] via-[#02050e] to-[#010308] text-slate-400 text-sm overflow-hidden">
      {/* Subtle glowing transition line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand & Purpose */}
          <div className="lg:col-span-2 space-y-4">
            <CybercheckLogo variant="full" size="md" href="/" />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Plataforma de ciberseguridad defensiva y gestión continua de postura perimetral (EASM + vCISO). Diseñada para que empresas y equipos técnicos detecten y mitiguen riesgos antes de ser vulnerados.
            </p>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-1.5 max-w-sm">
              <div className="flex items-center gap-1.5 text-cyan-400 font-semibold font-mono text-[11px]">
                <Lock className="h-3 w-3" />
                <span>POLÍTICA ESTRICTA DE USO ÉTICO Y DEFENSIVO</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                CYBERCHECK realiza auditorías externas pasivas y exige validación criptográfica de titularidad DNS para monitoreo continuo. Prohibido su uso malicioso contra infraestructura de terceros.
              </p>
            </div>
          </div>

          {/* Col 1: Producto */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Producto
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/features" className="hover:text-cyan-300 transition-colors">
                  Capacidades & Scanners
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-cyan-300 transition-colors">
                  Metodología en 6 Pasos
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-cyan-300 transition-colors">
                  Planes & Precios
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
                  <span>Dashboard Interactivo</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    Live
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/onboarding" className="hover:text-cyan-300 transition-colors">
                  Onboarding Guiado
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Seguridad & Confianza */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Seguridad & Red
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/security" className="hover:text-cyan-300 transition-colors">
                  Arquitectura Zero-Trust
                </Link>
              </li>
              <li>
                <Link href="/security#anti-ssrf" className="hover:text-cyan-300 transition-colors">
                  Filtro Anti-SSRF (RFC 1918)
                </Link>
              </li>
              <li>
                <Link href="/security#ownership" className="hover:text-cyan-300 transition-colors">
                  Validación DNS TXT
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Estado de Red (99.99%)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Empresa & Legal */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Empresa & Legal
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/faq" className="hover:text-cyan-300 transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                  Contacto Comercial & Soporte
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-300 transition-colors">
                  Términos de Servicio
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-cyan-300 transition-colors">
                  Política de Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} CYBERCHECK Inc. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>TLS 1.3 Cifrado Activo</span>
            </span>
            <span>•</span>
            <span>Build v2.4.0-release</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
