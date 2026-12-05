"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

interface FAQItem {
  id: string;
  category: "Seguridad & Riesgo" | "Técnico & Operativo" | "Planes & Privacidad";
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "analisis",
    category: "Técnico & Operativo",
    question: "¿Qué analiza exactamente la auditoría externa de CYBERCHECK?",
    answer:
      "Realiza una auditoría perimetral no intrusiva sobre 8 dimensiones defensivas: autenticación de correo (registros SPF, DKIM y alineación DMARC estricta), certificados SSL/TLS y suites criptográficas, cabeceras HTTP defensivas (HSTS, CSP, X-Frame-Options), detección de subdominios huérfanos con riesgo de Takeover, exposición de puertos de administración en la nube, reputación en listas negras de spam/malware (RBL) y configuración DNSSEC.",
  },
  {
    id: "disponibilidad",
    category: "Seguridad & Riesgo",
    question: "¿El escaneo puede saturar, degradar o tirar abajo mis servidores?",
    answer:
      "Absolutamente no. Las auditorías de CYBERCHECK son 100% pasivas y de bajo impacto (OSINT + consultas RFC estándar). No se ejecutan ataques de denegación de servicio (DoS/DDoS), ni inyecciones de payloads destructivos, ni saturación de ancho de banda. Contamos además con un motor Anti-SSRF estricto que bloquea cualquier petición a rangos de IP privadas (RFC 1918 / RFC 4193).",
  },
  {
    id: "agentes",
    category: "Técnico & Operativo",
    question: "¿Necesito instalar agentes o software en mis servidores para empezar?",
    answer:
      "No. Para la postura de seguridad perimetral, reputación de dominio, correo y exposición externa, no se requiere ningún agente. Solo ingresás tu dominio y en menos de 60 segundos obtenés tu primer informe ejecutivo. Para integraciones futuras de inventario interno, CYBERCHECK utiliza conectores API estándar sin necesidad de software residente permanente.",
  },
  {
    id: "propiedad-dominio",
    category: "Seguridad & Riesgo",
    question: "¿Cómo garantizan que nadie audite dominios de terceros sin autorización?",
    answer:
      "Cualquier usuario puede correr un análisis público superficial (similar a consultar DNS públicamente). Sin embargo, para registrar un dominio en monitoreo continuo 24/7, acceder al inventario de subdominios profundos y habilitar los playbooks de remediación vCISO, el sistema exige validación de titularidad obligatoria mediante un registro DNS TXT criptográfico único.",
  },
  {
    id: "privacidad",
    category: "Planes & Privacidad",
    question: "¿Dónde y cómo se resguardan los datos y resultados de mi empresa?",
    answer:
      "Operamos bajo una arquitectura Zero-Knowledge para credenciales privadas. Jamás solicitamos ni guardamos claves privadas SSL ni contraseñas. Toda la telemetría de hallazgos y reportes ejecutivos está cifrada en reposo mediante AES-256-GCM y en tránsito con TLS 1.3 con estricto aislamiento multitenant a nivel base de datos.",
  },
  {
    id: "reemplazo-ciso",
    category: "Seguridad & Riesgo",
    question: "¿CYBERCHECK reemplaza a un CISO o a un consultor de seguridad?",
    answer:
      "No lo reemplaza: democratiza la función del CISO para empresas que hoy no pueden costear uno, y potencia a los equipos técnicos existentes. CYBERCHECK traduce telemetría técnica incomprensible a un Security Score accionable con impacto financiero y snippets de código listos para copiar, permitiendo a cualquier desarrollador o sysadmin remediar fallas críticas en minutos.",
  },
];

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("analisis");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", "Técnico & Operativo", "Seguridad & Riesgo", "Planes & Privacidad"];

  const filteredItems =
    selectedCategory === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-28 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4 backdrop-blur-md">
            <HelpCircle className="h-3.5 w-3.5 text-cyan-400" />
            <span>Resolución de Dudas & Transparencia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Preguntas frecuentes sobre arquitectura y auditoría
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Transparencia técnica total: cómo inspeccionamos, qué límites respetamos y por qué no afectamos la disponibilidad de tu infraestructura.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 p-1.5 rounded-2xl bg-slate-900/60 border border-white/[0.06] backdrop-blur-xl max-w-xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 text-cyan-200 shadow-md shadow-cyan-500/10"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] border border-transparent"
              }`}
            >
              {cat === "all" ? "Todas las preguntas" : cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {filteredItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "surface-card border-cyan-500/40 shadow-xl shadow-cyan-950/30"
                    : "surface-card hover:border-white/[0.14] hover:bg-slate-900/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 transition-all duration-300 ${
                        isOpen ? "bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)] scale-125" : "bg-slate-600"
                      }`}
                    />
                    <span className="text-base sm:text-lg font-semibold text-slate-100">{item.question}</span>
                  </div>
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-cyan-500/20 text-cyan-300 rotate-180"
                        : "bg-white/[0.04] text-slate-400 hover:text-white"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] animate-in fade-in-50 duration-200">
                    <p>{item.answer}</p>
                    <div className="mt-4 pt-3 flex items-center gap-2 text-xs text-slate-400 font-mono">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      <span>Categoría: {item.category} • Política defensiva verificada</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl surface-card flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.04] to-transparent pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-lg shadow-cyan-950/40">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-base font-semibold text-white">¿Tenés un caso de uso particular o auditoría a medida?</h4>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Nuestro equipo de ingenieros de seguridad responde consultas técnicas en menos de 2 horas.
              </p>
            </div>
          </div>
          <Link
            href="mailto:seguridad@cybercheck.com"
            className="btn-dynamic-secondary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-100 shrink-0 relative z-10"
          >
            <span>Consultar con un Ingeniero</span>
            <ArrowRight className="h-4 w-4 text-cyan-400" />
          </Link>
        </div>
      </div>
    </section>
  );
}
