"use client";

import React from "react";
import Link from "next/link";
import { CybercheckLogo } from "@/components/landing/CybercheckLogo";
import { ShieldCheck, ShieldAlert, Lock, ArrowUpRight, Terminal } from "lucide-react";

export const PublicFooter: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#030712] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Col 1 & 2: Branding & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <CybercheckLogo variant="full" size="md" href="/" />

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Plataforma defensiva de ciberseguridad y gestión de postura perimetral. Diseñada para que directores de negocio y responsables de TI entiendan sus riesgos y mitiguen vulnerabilidades antes de sufrir un incidente.
            </p>

            <div className="p-3 rounded-xl bg-[#070c16] border border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
                <Lock className="h-3 w-3" />
                <span>POLÍTICA ESTRICTA DE USO DEFENSIVO</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal">
                CYBERCHECK exige validación criptográfica de titularidad antes de auditar cualquier dominio. Prohibido su uso contra activos ajenos.
              </p>
            </div>
          </div>

          {/* Col 3: Producto */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Producto
            </h3>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/features" className="hover:text-cyan-400 transition-colors">
                  Capacidades & Scanners
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-cyan-400 transition-colors">
                  Cómo Funciona (6 Pasos)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-cyan-400 transition-colors">
                  Planes & Precios
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>Demo Interactiva</span>
                  <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-1 rounded">Live</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Seguridad & Confianza */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Seguridad
            </h3>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/security" className="hover:text-cyan-400 transition-colors">
                  Seguridad desde el Diseño
                </Link>
              </li>
              <li>
                <Link href="/security#anti-ssrf" className="hover:text-cyan-400 transition-colors">
                  Protección Anti-SSRF
                </Link>
              </li>
              <li>
                <Link href="/security#ownership" className="hover:text-cyan-400 transition-colors">
                  Verificación de Titularidad
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Estado de la Plataforma</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Legal & Soporte */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Legal & Soporte
            </h3>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <Link href="/faq" className="hover:text-cyan-400 transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">
                  Contacto Comercial & Soporte
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-400 transition-colors">
                  Términos de Servicio
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-cyan-400 transition-colors">
                  Política de Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} CYBERCHECK Inc. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6 text-slate-400 text-xs">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Infraestructura Cifrada TLS 1.3
            </span>
            <span>Versión 2.4.0-stable</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
