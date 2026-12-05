"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:underline mb-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver a Inicio</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Términos de Servicio y Autorización de Auditoría
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-2">
              Última actualización: Septiembre 2026 · Versión 2.4
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#080d19] border border-slate-800 space-y-6 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                1. Aceptación de los Términos
              </h2>
              <p>
                Al registrar una cuenta, verificar un dominio o utilizar cualquiera de las herramientas proporcionadas por CYBERCHECK (&quot;el Servicio&quot;), el usuario y la organización que representa aceptan someterse plenamente a las condiciones estipuladas en este acuerdo.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                2. Declaración Obligatoria de Titularidad y Autorización
              </h2>
              <p>
                El usuario declara y garantiza bajo apercibimiento de ley que posee la titularidad legal, el consentimiento expreso o la debida delegación de autoridad técnica para ordenar la auditoría perimetral de los dominios e infraestructuras registradas.
              </p>
              <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-900/40 text-rose-300 text-xs font-mono">
                Queda expresamente prohibido intentar eludir la verificación de titularidad o ingresar dominios, direcciones IP o activos de terceros no autorizados.
              </div>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                3. Naturaleza Defensiva y No Intrusiva
              </h2>
              <p>
                CYBERCHECK opera bajo una doctrina estrictamente defensiva. El Servicio no realiza ataques de penetración destructivos, no altera bases de datos ni intenta degradar la disponibilidad operativa. Los análisis se limitan a peticiones estándar de red y consultas a registros DNS públicos.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                4. Limitación de Responsabilidad
              </h2>
              <p>
                El Security Score y los reportes emitidos constituyen instrumentos de orientación y evaluación de postura externa basados en las mejores prácticas de la industria. CYBERCHECK no garantiza que la aplicación de sus guías impida de forma absoluta cualquier incidente de ciberseguridad imprevisto originado por factores internos, ingeniería social humana o vulnerabilidades de día cero (zero-day).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                5. Suspensión por Uso Indebido
              </h2>
              <p>
                CYBERCHECK se reserva el derecho de cancelar o suspender de inmediato el acceso a cualquier cuenta que intente utilizar los analizadores con fines hostiles, actividades de reconocimiento ilícito o violaciones a la normativa vigente.
              </p>
            </section>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
