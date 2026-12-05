"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Check,
  Sparkles,
  Zap,
  ArrowRight,
  X,
} from "lucide-react";
import { useCybercheck } from "@/lib/CybercheckContext";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { PRICING_TIERS } from "@/config/pricing.config";
import { useToast } from "@/components/ui/Toast";

export const UpgradeModal: React.FC = () => {
  const { isUpgradeModalOpen, setIsUpgradeModalOpen, plan, setPlan } = useCybercheck();
  const { success } = useToast();
  const [selectedCycle, setSelectedCycle] = useState<"monthly" | "annual">("annual");

  if (!isUpgradeModalOpen) return null;

  const handleSelectPlan = (tierId: string) => {
    if (tierId === "enterprise") {
      setIsUpgradeModalOpen(false);
      window.location.href = "/contact?subject=enterprise";
      return;
    }

    if (tierId === "business") {
      setPlan("BUSINESS");
      success("Plan Actualizado", "Has cambiado exitosamente al plan Business.");
    } else if (tierId === "professional") {
      setPlan("PROFESSIONAL");
      success("Plan Actualizado", "Has activado el plan Professional.");
    }
    setIsUpgradeModalOpen(false);
  };

  return (
    <Dialog
      isOpen={isUpgradeModalOpen}
      onClose={() => setIsUpgradeModalOpen(false)}
      title="Mejorar Plan de Suscripción"
      description="Seleccioná el plan ideal para expandir la cobertura perimetral de tu organización."
      maxWidth="xl"
    >
      <div className="space-y-6 pt-2">
        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-3">
          <span
            className={`text-xs font-mono ${
              selectedCycle === "monthly" ? "text-white font-bold" : "text-slate-400"
            }`}
          >
            Mensual
          </span>
          <button
            type="button"
            onClick={() =>
              setSelectedCycle(selectedCycle === "monthly" ? "annual" : "monthly")
            }
            className="w-12 h-6 rounded-full bg-slate-800 p-0.5 relative transition-colors"
            aria-label="Alternar ciclo de facturación"
          >
            <div
              className={`w-5 h-5 rounded-full bg-cyan-400 transition-transform ${
                selectedCycle === "annual" ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <div className="flex items-center gap-1.5">
            <span
              className={`text-xs font-mono ${
                selectedCycle === "annual" ? "text-white font-bold" : "text-slate-400"
              }`}
            >
              Anual
            </span>
            <span className="text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded font-bold">
              20% AHORRO
            </span>
          </div>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRICING_TIERS.filter((t) => t.id !== "free").map((tier) => {
            const price =
              selectedCycle === "annual" ? tier.annualPrice : tier.monthlyPrice;
            const isCurrent =
              (plan === "PROFESSIONAL_TRIAL" || plan === "PROFESSIONAL") &&
              tier.id === "professional";

            return (
              <div
                key={tier.id}
                className={`p-5 rounded-xl border flex flex-col justify-between relative transition-all ${
                  tier.popular
                    ? "bg-[#0b1322] border-cyan-500/60 shadow-lg shadow-cyan-950/40"
                    : "bg-[#070c16] border-slate-800"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-cyan-400 text-slate-950 text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase">
                    Recomendado
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <h3 className="text-sm font-bold text-white">{tier.name}</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">{tier.description}</p>
                  </div>

                  <div className="pt-1">
                    {price !== null ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black font-mono text-white">
                          ${price}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">/ mes</span>
                      </div>
                    ) : (
                      <div className="text-xl font-black font-mono text-white">A Medida</div>
                    )}
                  </div>

                  <div className="border-t border-slate-800/80 pt-3 space-y-1.5">
                    {tier.highlightedFeatures.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                        <Check className="h-3 w-3 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    variant={isCurrent ? "secondary" : tier.popular ? "primary" : "outline"}
                    size="sm"
                    className="w-full text-xs"
                    onClick={() => handleSelectPlan(tier.id)}
                  >
                    {isCurrent ? "Plan Actual (En Uso)" : tier.ctaText}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Dialog>
  );
};
