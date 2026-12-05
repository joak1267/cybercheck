"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PRICING_TIERS } from "@/config/pricing.config";

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            PLANES TRANSPARENTES
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Invertí en prevención antes de pagar por un rescate
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            Comenzá gratis con tu primer dominio. Escalá a monitoreo continuo cuando tu empresa lo requiera.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-900/80 border border-white/[0.08] backdrop-blur-md shadow-lg">
              <span
                className={`text-xs font-mono ${
                  billingCycle === "monthly" ? "text-white font-bold" : "text-slate-400"
                }`}
              >
                Mensual
              </span>
              <button
                type="button"
                onClick={() =>
                  setBillingCycle(billingCycle === "monthly" ? "annual" : "monthly")
                }
                className="w-12 h-6 rounded-full bg-slate-800 p-0.5 relative transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/40 cursor-pointer"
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
                  Anual
                </span>
                <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full font-bold shadow-sm shadow-cyan-500/20">
                  20% OFF
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price =
              billingCycle === "annual" ? tier.annualPrice : tier.monthlyPrice;

            return (
              <div
                key={tier.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative transition-all duration-300 ${
                  tier.popular
                    ? "surface-card border-2 border-cyan-400/80 shadow-[0_0_40px_-10px_rgba(6,182,212,0.35)] -translate-y-2 bg-gradient-to-b from-slate-900/90 to-[#070c16]/95"
                    : "surface-card hover:border-white/20 hover:-translate-y-1"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 text-[10px] font-mono font-black px-3.5 py-0.5 rounded-full uppercase tracking-wider shadow-md shadow-cyan-500/40">
                    {tier.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white font-sans">{tier.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 min-h-[36px] font-sans">
                      {tier.description}
                    </p>
                  </div>

                  <div className="pt-2">
                    {price !== null ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black font-mono text-white transition-all">
                          ${price}
                        </span>
                        <span className="text-xs font-mono text-slate-400">/ mes</span>
                      </div>
                    ) : (
                      <div className="text-2xl font-black font-mono text-white">A Medida</div>
                    )}
                    {billingCycle === "annual" && price !== null && price > 0 && (
                      <span className="text-[10px] font-mono text-slate-500 block">
                        Facturado anualmente
                      </span>
                    )}
                  </div>

                  <div className="border-t border-slate-800/80 pt-4 space-y-2">
                    {tier.highlightedFeatures.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-sans">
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

        <div className="text-center pt-2">
          <Link href="/pricing" className="text-xs font-mono text-cyan-400 hover:underline">
            Ver tabla comparativa técnica completa de los 4 planes →
          </Link>
        </div>
      </div>
    </section>
  );
};
