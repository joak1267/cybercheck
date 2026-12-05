"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Key, Mail, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 700);
  };

  return (
    <div className="w-full max-w-md bg-[#090e1a] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 relative shadow-2xl">
      <div className="text-center space-y-2">
        <div className="inline-flex h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 items-center justify-center text-cyan-400">
          <Key className="h-6 w-6" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Recuperación de Contraseña
        </h1>
        <p className="text-xs text-slate-400">
          Ingresá tu correo corporativo y te enviaremos un enlace criptográfico seguro para restablecer tu acceso.
        </p>
      </div>

      {isSuccess ? (
        <div className="space-y-4 pt-2">
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Instrucciones enviadas</p>
              <p className="text-[11px] text-emerald-400/80 leading-relaxed mt-1">
                Si <strong>{email}</strong> coincide con una cuenta activa, recibirás un enlace de un solo uso con vigencia de 15 minutos.
              </p>
            </div>
          </div>

          <Link href="/auth/login" className="block w-full">
            <Button variant="outline" size="lg" className="w-full">
              Volver al inicio de sesión
            </Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
              Correo Corporativo Registrado
            </label>
            <div className="relative">
              <Mail className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@tuempresa.com"
                className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-4 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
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
            {isLoading ? "PROCESANDO SOLICITUD..." : "ENVIAR ENLACE DE RESTABLECIMIENTO"}
          </Button>

          <div className="pt-2 text-center">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Regresar al inicio de sesión</span>
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
