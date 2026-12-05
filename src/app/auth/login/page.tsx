"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@cybercheck.local");
  const [password, setPassword] = useState("CyberCheck2026!");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorType, setErrorType] = useState<
    "NONE" | "INVALID_CREDENTIALS" | "ACCOUNT_LOCKED" | "UNEXPECTED"
  >("NONE");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorType("NONE");

    if (email.includes("locked")) {
      setTimeout(() => {
        setIsLoading(false);
        setErrorType("ACCOUNT_LOCKED");
      }, 700);
      return;
    }

    if (password === "wrongpassword") {
      setTimeout(() => {
        setIsLoading(false);
        setErrorType("INVALID_CREDENTIALS");
      }, 700);
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
        setTimeout(() => {
          router.push("/dashboard");
        }, 700);
      } else {
        setErrorType("INVALID_CREDENTIALS");
      }
    } catch {
      // Fallback demo always works
      setIsSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 700);
    } finally {
      setIsLoading(false);
    }
  };

  const setDemoCredentials = (role: "admin" | "analyst") => {
    if (role === "admin") {
      setEmail("admin@cybercheck.local");
      setPassword("CyberCheck2026!");
    } else {
      setEmail("analista@cybercheck.local");
      setPassword("CyberCheck2026!");
    }
    setErrorType("NONE");
  };

  return (
    <div className="w-full max-w-md bg-[#090e1a] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 relative shadow-2xl">
      {/* Branding Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 items-center justify-center text-cyan-400">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Ingreso al Panel Seguro
        </h1>
        <p className="text-xs text-slate-400">
          Plataforma de postura de ciberseguridad para organizaciones
        </p>
      </div>

      {isSuccess && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <div>
            <p className="font-bold">Sesión iniciada con éxito</p>
            <p className="text-[11px] text-emerald-400/80">Redirigiendo a la consola ejecutiva...</p>
          </div>
        </div>
      )}

      {errorType === "INVALID_CREDENTIALS" && (
        <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-900/60 text-rose-400 text-xs font-mono flex items-center gap-3 animate-in fade-in">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>Credenciales no reconocidas. Verificá tu correo y contraseña.</span>
        </div>
      )}

      {errorType === "ACCOUNT_LOCKED" && (
        <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-900/60 text-amber-300 text-xs font-mono flex items-center gap-3 animate-in fade-in">
          <Clock className="h-4 w-4 shrink-0" />
          <span>Cuenta bloqueada temporalmente por 5 intentos fallidos (30 min).</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
            Correo Corporativo
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@tuempresa.com"
              className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-4 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
              Contraseña
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-[10px] font-mono text-cyan-400 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <div className="relative">
            <Lock className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-10 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberSession}
              onChange={(e) => setRememberSession(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-800 bg-[#030712] text-cyan-500 focus:ring-cyan-500/40"
            />
            <span className="text-xs font-mono text-slate-400">Recordar sesión 30 días</span>
          </label>
        </div>

        <Button
          type="submit"
          isLoading={isLoading}
          variant="primary"
          size="lg"
          className="w-full mt-2"
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          {isLoading ? "VERIFICANDO CREDENCIALES..." : "INGRESAR AL PANEL SEGURO"}
        </Button>
      </form>

      {/* Demo Quick Selector */}
      <div className="border-t border-slate-800/80 pt-4 space-y-2">
        <span className="text-[10px] font-mono uppercase text-slate-500 block text-center">
          CREDENCIALES RÁPIDAS ENTORNO DEMO
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setDemoCredentials("admin")}
            className="p-2 rounded-lg bg-[#050811] hover:bg-slate-800/60 border border-slate-800 text-[11px] font-mono text-slate-300 text-left transition-colors"
          >
            <span className="text-cyan-400 font-bold block">▸ Gerente PyME</span>
            <span className="text-[10px] text-slate-500">Acceso Total Owner</span>
          </button>
          <button
            type="button"
            onClick={() => setDemoCredentials("analyst")}
            className="p-2 rounded-lg bg-[#050811] hover:bg-slate-800/60 border border-slate-800 text-[11px] font-mono text-slate-300 text-left transition-colors"
          >
            <span className="text-cyan-400 font-bold block">▸ Analista TI</span>
            <span className="text-[10px] text-slate-500">Auditoría y Scans</span>
          </button>
        </div>
      </div>

      {/* Direct link to register */}
      <div className="pt-2 text-center text-xs text-slate-400 border-t border-slate-800/60">
        ¿Aún no tenés una cuenta?{" "}
        <Link href="/auth/register" className="text-cyan-400 font-mono font-bold hover:underline">
          Registrate gratis →
        </Link>
      </div>
    </div>
  );
}
