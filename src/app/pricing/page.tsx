"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Check,
  X,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Mail,
  ChevronDown,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PRICING_TIERS, COMPARISON_CATEGORIES } from "@/config/pricing.config";

const BILLING_FAQS = [
  {
    q: "¿Puedo cambiar de plan o cancelar en cualquier momento?",
    a: "Sí. Podés ascender de plan de forma inmediata prorrateando el costo o degradar/cancelar tu suscripción en un clic desde la sección de Facturación sin penalizaciones.",
  },
  {
    q: "¿Qué sucede cuando finaliza la prueba de 14 días del plan Professional?",
    a: "No realizamos cobros sorpresa. Al finalizar el período de prueba, si decidís no activar una suscripción de pago, tu cuenta pasará automáticamente al plan Free Community conservando tu historial.",
  },
  {
    q: "¿Qué métodos de pago aceptan y emiten factura legal?",
    a: "Aceptamos tarjetas de crédito y débito corporativas (Visa, Mastercard, Amex) y transferencias bancarias para planes anuales o Enterprise. Emitimos factura electrónica válida para deducción fiscal.",
  },
  {
    q: "¿Cómo se contabilizan los dominios verificados?",
    a: "Cada dominio principal verificado (ej: miempresa.com) incluye sus correspondientes subdominios de acuerdo a los límites de tu plan. Podés rotar o reemplazar dominios en cualquier momento.",
  },
  {
    q: "¿Ofrecen condiciones especiales para organismos sin fines de lucro o startups?",
    a: "Sí. Contamos con bonificaciones para ONGs, fundaciones y startups en etapas tempranas incubadas. Escribinos a través del formulario de contacto para evaluar tu solicitud.",
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Sparkles className="h-3.5 w-3.5" />
              <span>PRECIOS CLAROS Y TRANSPARENTES</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Planes a la medida de tu empresa
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans">
              Protegé el perímetro de tu organización con la flexibilidad que necesitás. Comenzá gratis o activá una prueba de 14 días de funciones avanzadas.
            </p>

            {/* Billing Toggle */}
            <div className="pt-4 flex items-center justify-center gap-3">
              <span
                className={`text-xs font-mono ${
                  billingCycle === "monthly" ? "text-white font-bold" : "text-slate-400"
                }`}
              >
                Facturación Mensual
              </span>
              <button
                type="button"
                onClick={() =>
                  setBillingCycle(billingCycle === "monthly" ? "annual" : "monthly")
                }
                className="w-12 h-6 rounded-full bg-slate-800 p-0.5 relative transition-colors"
                aria-label="Alternar ciclo de facturación"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-cyan-400 transition-transform ${
                    billingCycle === "annual" ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
              <div className="flex items-center gap-1.5">
                <span
                  className={`text-xs font-mono ${
                    billingCycle === "annual" ? "text-white font-bold" : "text-slate-400"
                  }`}
                >
                  Facturación Anual
                </span>
                <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded font-bold">
                  20% DE AHORRO
                </span>
              </div>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_TIERS.map((tier) => {
              const price =
                billingCycle === "annual" ? tier.annualPrice : tier.monthlyPrice;

              return (
                <div
                  key={tier.id}
                  className={`rounded-2xl p-6 flex flex-col justify-between relative transition-all ${
                    tier.popular
                      ? "bg-[#091124] border-2 border-cyan-500/70 shadow-2xl shadow-cyan-950/50"
                      : "bg-[#080d19] border border-slate-800"
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-400 text-slate-950 text-[10px] font-mono font-bold px-3 py-0.5 rounded-full uppercase tracking-wider">
                      {tier.badge}
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <h2 className="text-base font-bold text-white">{tier.name}</h2>
                      <p className="text-xs text-slate-400 mt-1 min-h-[36px]">
                        {tier.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      {price !== null ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-black font-mono text-white">
                            ${price}
                          </span>
                          <span className="text-xs font-mono text-slate-400">/ mes</span>
                        </div>
                      ) : (
                        <div className="text-2xl font-black font-mono text-white">A Medida</div>
                      )}
                      {billingCycle === "annual" && price !== null && price > 0 && (
                        <span className="text-[10px] font-mono text-slate-500 block">
                          Facturado anualmente (${price * 12}/año)
                        </span>
                      )}
                    </div>

                    <div className="border-t border-slate-800/80 pt-4 space-y-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                        INCLUYE:
                      </span>
                      {tier.highlightedFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6">
                    <Link href={tier.ctaHref} className="block w-full">
                      <Button
                        variant={tier.ctaVariant}
                        size="md"
                        className="w-full"
                      >
                        {tier.ctaText}
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Feature Comparison Matrix */}
          <section className="pt-10 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl font-bold text-white">
                Comparativa Técnica de Capacidades
              </h2>
              <p className="text-xs text-slate-400 font-sans">
                Desglose detallado de especificaciones, límites de escaneo y coberturas por plan.
              </p>
            </div>

            <div className="border border-slate-800 rounded-2xl overflow-hidden bg-[#080d19]">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-slate-800 bg-[#060a14] text-xs font-mono text-slate-400">
                      <th className="p-4 w-2/5">Capacidad / Límite</th>
                      <th className="p-4 w-[15%] text-center">Free</th>
                      <th className="p-4 w-[15%] text-center text-cyan-400 font-bold">
                        Professional
                      </th>
                      <th className="p-4 w-[15%] text-center">Business</th>
                      <th className="p-4 w-[15%] text-center">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-xs">
                    {COMPARISON_CATEGORIES.map((cat, cIdx) => (
                      <React.Fragment key={cIdx}>
                        {/* Category Header Row */}
                        <tr className="bg-[#0a1020] text-cyan-400 font-mono font-bold text-[11px] tracking-wider uppercase">
                          <td colSpan={5} className="py-2.5 px-4">
                            {cat.categoryName}
                          </td>
                        </tr>
                        {cat.features.map((feat, fIdx) => (
                          <tr
                            key={fIdx}
                            className="hover:bg-slate-800/30 transition-colors"
                          >
                            <td className="p-4">
                              <p className="font-bold text-slate-200">{feat.name}</p>
                              {feat.description && (
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                  {feat.description}
                                </p>
                              )}
                            </td>
                            {/* Free */}
                            <td className="p-4 text-center font-mono text-slate-300">
                              {typeof feat.free === "boolean" ? (
                                feat.free ? (
                                  <Check className="h-4 w-4 text-emerald-400 mx-auto" />
                                ) : (
                                  <X className="h-4 w-4 text-slate-600 mx-auto" />
                                )
                              ) : (
                                feat.free
                              )}
                            </td>
                            {/* Professional */}
                            <td className="p-4 text-center font-mono text-cyan-300 bg-cyan-500/5">
                              {typeof feat.professional === "boolean" ? (
                                feat.professional ? (
                                  <Check className="h-4 w-4 text-cyan-400 mx-auto" />
                                ) : (
                                  <X className="h-4 w-4 text-slate-600 mx-auto" />
                                )
                              ) : (
                                feat.professional
                              )}
                            </td>
                            {/* Business */}
                            <td className="p-4 text-center font-mono text-slate-300">
                              {typeof feat.business === "boolean" ? (
                                feat.business ? (
                                  <Check className="h-4 w-4 text-emerald-400 mx-auto" />
                                ) : (
                                  <X className="h-4 w-4 text-slate-600 mx-auto" />
                                )
                              ) : (
                                feat.business
                              )}
                            </td>
                            {/* Enterprise */}
                            <td className="p-4 text-center font-mono text-slate-300">
                              {typeof feat.enterprise === "boolean" ? (
                                feat.enterprise ? (
                                  <Check className="h-4 w-4 text-emerald-400 mx-auto" />
                                ) : (
                                  <X className="h-4 w-4 text-slate-600 mx-auto" />
                                )
                              ) : (
                                feat.enterprise
                              )}
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Billing FAQ Accordion */}
          <section className="pt-10 max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-white">Preguntas sobre Facturación</h2>
              <p className="text-xs text-slate-400">
                Todo lo que necesitás saber antes de activar tu suscripción.
              </p>
            </div>

            <div className="space-y-3">
              {BILLING_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-[#080d19] overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-4 flex items-center justify-between gap-4 text-xs sm:text-sm font-bold text-slate-200 hover:text-white"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-cyan-400" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs text-slate-400 leading-relaxed font-sans border-t border-slate-800/60 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Enterprise Contact Bar */}
          <div className="rounded-2xl border border-slate-800 bg-[#060a14] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-lg font-bold text-white">
                ¿Requerís un plan a medida para más de 10 dominios o con vCISO dedicado?
              </h3>
              <p className="text-xs text-slate-400">
                Coordinamos una sesión con nuestro equipo de arquitectura de seguridad para adaptar CYBERCHECK a tu infraestructura.
              </p>
            </div>
            <Link href="/contact?subject=enterprise" className="shrink-0">
              <Button variant="secondary" size="md">
                Hablar con Ventas Enterprise
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
