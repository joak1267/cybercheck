"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, ArrowLeft } from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function PrivacyPage() {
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
              Política de Privacidad y Tratamiento de Datos
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-2">
              Última actualización: Septiembre 2026 · Versión 2.4
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#080d19] border border-slate-800 space-y-6 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                1. Alcance y Compromiso de Privacidad
              </h2>
              <p>
                CYBERCHECK (&quot;la Plataforma&quot;) es un servicio SaaS de ciberseguridad defensiva dedicado a la evaluación de la postura de seguridad externa de activos digitales. La presente Política describe de manera transparente qué datos recolectamos, cómo los procesamos y bajo qué estándares de seguridad son resguardados.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                2. Datos de Cuenta y Contacto
              </h2>
              <p>
                Al registrar una organización, recolectamos datos de identificación administrativa mínimos necesarios para la prestación del servicio: nombre y apellido del responsable, correo corporativo, denominación social de la empresa y país de operación.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                3. Datos Recolectados Durante la Auditoría Perimetral
              </h2>
              <p>
                Los motores de análisis de CYBERCHECK interactúan exclusivamente con registros e interfaces de red accesibles públicamente:
              </p>
              <ul className="list-disc pl-5 space-y-1 font-mono text-xs text-slate-400">
                <li>Registros públicos de DNS (A, AAAA, MX, TXT, CNAME, NS, CAA).</li>
                <li>Certificados digitales públicos SSL/TLS y sus cadenas de certificación.</li>
                <li>Encabezados HTTP devueltos por servidores web de los dominios verificados.</li>
                <li>Puertos accesibles públicamente asociados a las IPs de los dominios autorizados.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                4. Política de No Almacenamiento de Credenciales Privadas
              </h2>
              <p>
                CYBERCHECK <strong>no solicita, no recolecta ni almacena</strong> contraseñas de hosting, llaves privadas SSH, tokens de acceso a bases de datos ni código fuente privado de la organización.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                5. Aislamiento y Retención de la Información
              </h2>
              <p>
                Cada cuenta opera en un entorno lógico multitenant aislado. Los resultados de los escaneos, reportes e historiales de actividad son retenidos únicamente durante el período de vigencia de la suscripción del cliente y eliminados de forma segura ante solicitud de baja del titular.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white font-mono uppercase text-cyan-400">
                6. Contacto del Delegado de Protección de Datos
              </h2>
              <p>
                Para ejercer derechos de acceso, rectificación o supresión de datos personales, podés escribir a nuestro equipo de privacidad a{" "}
                <a href="mailto:privacy@cybercheck.local" className="text-cyan-400 hover:underline">
                  privacy@cybercheck.local
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
