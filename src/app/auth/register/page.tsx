"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Mail,
  Lock,
  Building,
  Globe,
  User,
  CheckCircle2,
  AlertOctagon,
  Eye,
  EyeOff,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPlan = searchParams.get("plan") || "professional";

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Personal Info & Password
  const [firstName, setFirstName] = useState("Martín");
  const [lastName, setLastName] = useState("Quiroga");
  const [email, setEmail] = useState("admin@andina-distribucion.com");
  const [password, setPassword] = useState("CyberCheck2026!");
  const [showPassword, setShowPassword] = useState(false);

  // Step 2: Organization & Domain
  const [companyName, setCompanyName] = useState("Distribuidora Andina SRL");
  const [domain, setDomain] = useState("andina-distribucion.com");
  const [teamSize, setTeamSize] = useState("10-50");

  // Step 3: Authorization & Legal Checkboxes
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // State
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Password strength evaluation
  const getPasswordStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score; // 0 to 4
  };

  const passwordScore = getPasswordStrength(password);

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 8) {
      setErrorMessage("Por favor completá un correo válido y una contraseña de al menos 8 caracteres.");
      return;
    }
    setErrorMessage("");
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !domain.trim()) {
      setErrorMessage("Por favor ingresá el nombre de tu empresa y su dominio principal.");
      return;
    }
    setErrorMessage("");
    setStep(3);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthorized || !acceptedTerms) {
      setErrorMessage("Debés confirmar la autorización legal de auditoría y aceptar los términos.");
      return;
    }

    setErrorMessage("");
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      router.push(`/auth/verify?email=${encodeURIComponent(email)}&domain=${encodeURIComponent(domain)}`);
    }, 800);
  };

  return (
    <div className="w-full max-w-lg bg-[#090e1a] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 relative shadow-2xl">
      {/* Top Wizard Steps Tracker */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span className="text-cyan-400 font-bold">PASO {step} DE 3</span>
          <span className="text-[10px] text-slate-500 uppercase">
            PLAN {initialPlan.toUpperCase()}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-cyan-400 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          {step === 1 && "Creá tu cuenta de seguridad"}
          {step === 2 && "Configurá tu organización"}
          {step === 3 && "Autorización de auditoría perimetral"}
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          {step === 1 && "Acceso exclusivo para responsables de TI y directores de negocio."}
          {step === 2 && "Definí el dominio principal que será evaluado por nuestros motores."}
          {step === 3 && "Requisito ético y legal obligatorio antes de comenzar el análisis."}
        </p>
      </div>

      {errorMessage && (
        <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-900/60 text-rose-300 text-xs font-mono flex items-center gap-2">
          <AlertOctagon className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* STEP 1 FORM */}
      {step === 1 && (
        <form onSubmit={handleNextStep1} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                Nombre
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                Apellido
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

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
                className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              Enviaremos un código de validación de seguridad a este correo.
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-10 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {/* Password strength meter */}
            <div className="pt-1 space-y-1">
              <div className="flex gap-1 h-1 w-full">
                <div
                  className={`h-full rounded-full flex-1 transition-colors ${
                    passwordScore >= 1 ? "bg-rose-500" : "bg-slate-800"
                  }`}
                />
                <div
                  className={`h-full rounded-full flex-1 transition-colors ${
                    passwordScore >= 2 ? "bg-amber-500" : "bg-slate-800"
                  }`}
                />
                <div
                  className={`h-full rounded-full flex-1 transition-colors ${
                    passwordScore >= 3 ? "bg-cyan-400" : "bg-slate-800"
                  }`}
                />
                <div
                  className={`h-full rounded-full flex-1 transition-colors ${
                    passwordScore >= 4 ? "bg-emerald-400" : "bg-slate-800"
                  }`}
                />
              </div>
              <span className="text-[10px] font-mono text-slate-400 block">
                {passwordScore < 2 && "Contraseña débil (usá mayúsculas y símbolos)"}
                {passwordScore === 2 && "Fortaleza media"}
                {passwordScore === 3 && "Buena seguridad"}
                {passwordScore === 4 && "Contraseña robusta"}
              </span>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full mt-3"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Continuar al Paso 2: Organización
          </Button>

          <div className="text-center pt-2">
            <span className="text-xs text-slate-400">
              ¿Ya tenés cuenta?{" "}
              <Link href="/auth/login" className="text-cyan-400 font-mono hover:underline">
                Iniciar sesión
              </Link>
            </span>
          </div>
        </form>
      )}

      {/* STEP 2 FORM */}
      {step === 2 && (
        <form onSubmit={handleNextStep2} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
              Nombre de la Empresa o Razón Social
            </label>
            <div className="relative">
              <Building className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Ej: Distribuidora Andina SRL"
                className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
              Dominio Web Principal a Supervisar
            </label>
            <div className="relative">
              <Globe className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={domain}
                onChange={(e) => setDomain(e.target.value.toLowerCase().trim())}
                placeholder="andina-distribucion.com"
                className="w-full bg-[#030712] border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              Sin &quot;https://&quot; ni &quot;www.&quot;. Ejemplo: tuempresa.com
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
              Tamaño del Equipo / Colaboradores
            </label>
            <select
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value="1-10">1 a 10 empleados</option>
              <option value="10-50">10 a 50 empleados</option>
              <option value="50-200">50 a 200 empleados</option>
              <option value="200+">Más de 200 empleados</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setStep(1)}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Atrás
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Continuar
            </Button>
          </div>
        </form>
      )}

      {/* STEP 3 FORM */}
      {step === 3 && (
        <form onSubmit={handleFinalSubmit} className="space-y-4">
          <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-slate-400">
              <span>Organización:</span>
              <span className="text-white font-bold">{companyName}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Dominio registrado:</span>
              <span className="text-cyan-400 font-bold">{domain}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Responsable:</span>
              <span className="text-slate-200">{firstName} {lastName}</span>
            </div>
          </div>

          {/* Legal Checkboxes */}
          <div className="space-y-3 pt-1">
            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-xl bg-[#040711] border border-slate-800/80 hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                required
                checked={isAuthorized}
                onChange={(e) => setIsAuthorized(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/40"
              />
              <span className="text-xs text-slate-300 font-sans leading-relaxed">
                <strong>Declaro bajo apercibimiento legal</strong> que soy el propietario o poseo expresa autorización técnica para solicitar la auditoría perimetral de <strong>{domain}</strong>.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer p-3 rounded-xl bg-[#040711] border border-slate-800/80 hover:border-slate-700 transition-colors">
              <input
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/40"
              />
              <span className="text-xs text-slate-300 font-sans leading-relaxed">
                Acepto los{" "}
                <Link href="/terms" target="_blank" className="text-cyan-400 hover:underline">
                  Términos de Servicio
                </Link>{" "}
                y la{" "}
                <Link href="/privacy" target="_blank" className="text-cyan-400 hover:underline">
                  Política de Privacidad
                </Link>{" "}
                de CYBERCHECK.
              </span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setStep(2)}
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Atrás
            </Button>
            <Button
              type="submit"
              isLoading={isLoading}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              {isLoading ? "PROVISIONANDO..." : "CREAR MI CUENTA"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-lg bg-[#090e1a] border border-slate-800 rounded-2xl p-8 text-center text-xs font-mono text-slate-400">
          Cargando formulario de registro...
        </div>
      }
    >
      <RegisterContent />
    </Suspense>
  );
}
