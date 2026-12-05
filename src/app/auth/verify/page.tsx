"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

function VerifyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "admin@andina-distribucion.com";
  const domain = searchParams.get("domain") || "andina-distribucion.com";

  const [digits, setDigits] = useState(["7", "4", "2", "8", "9", "1"]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resendTimer, setResendTimer] = useState(48);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleDigitChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const updated = [...digits];
    updated[index] = value;
    setDigits(updated);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);

      setTimeout(() => {
        router.push(`/auth/onboarding?domain=${encodeURIComponent(domain)}`);
      }, 900);
    }, 800);
  };

  return (
    <div className="w-full max-w-md bg-[#090e1a] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 relative shadow-2xl">
      {/* Icon */}
      <div className="text-center space-y-2">
        <div className="inline-flex h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 items-center justify-center text-cyan-400">
          <Mail className="h-6 w-6" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Verificá tu correo corporativo
        </h1>
        <p className="text-xs text-slate-400 max-w-xs mx-auto">
          Hemos enviado un código criptográfico de 6 dígitos a:
        </p>
        <div className="p-2 rounded-lg bg-[#040711] border border-slate-800 text-xs font-mono text-cyan-400 font-bold">
          {email}
        </div>
      </div>

      {isSuccess && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <div>
            <p className="font-bold">Identidad confirmada exitosamente</p>
            <p className="text-[11px] text-emerald-400/80">Iniciando espacio de trabajo...</p>
          </div>
        </div>
      )}

      {/* Code input form */}
      <form onSubmit={handleVerify} className="space-y-6">
        <div>
          <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block text-center mb-3">
            CÓDIGO DE VERIFICACIÓN DE 6 DÍGITOS
          </label>
          <div className="flex justify-center gap-2">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                className="w-11 h-12 text-center text-lg font-mono font-bold bg-[#030712] border border-slate-800 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors"
              />
            ))}
          </div>
        </div>

        <Button
          type="submit"
          isLoading={isLoading}
          variant="primary"
          size="lg"
          className="w-full"
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          {isLoading ? "VALIDANDO CÓDIGO..." : "CONFIRMAR Y CONTINUAR"}
        </Button>
      </form>

      {/* Resend link */}
      <div className="pt-2 text-center text-xs font-mono text-slate-400 border-t border-slate-800/80">
        {resendTimer > 0 ? (
          <span>Reenviar nuevo código en {resendTimer}s</span>
        ) : (
          <button
            type="button"
            onClick={() => setResendTimer(60)}
            className="text-cyan-400 hover:underline inline-flex items-center gap-1"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Reenviar código ahora</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md bg-[#090e1a] border border-slate-800 rounded-2xl p-8 text-center text-xs font-mono text-slate-400">
          Cargando verificación...
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
