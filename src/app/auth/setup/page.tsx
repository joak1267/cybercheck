"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Globe,
  Copy,
  Check,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Code,
  Mail,
  AlertOctagon,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

function SetupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const domain = searchParams.get("domain") || "andina-distribucion.com";

  const [method, setMethod] = useState<"dns" | "html" | "email">("dns");
  const [copied, setCopied] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const txtRecordValue = `cybercheck-verification=cc_prod_89f023ea7bc89d41`;
  const metaTagValue = `<meta name="cybercheck-site-verification" content="cc_prod_89f023ea7bc89d41" />`;

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerify = () => {
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
      setIsVerified(true);
    }, 1400);
  };

  const handleProceed = () => {
    router.push(`/auth/first-scan?domain=${encodeURIComponent(domain)}`);
  };

  return (
    <div className="w-full max-w-2xl bg-[#090e1a] border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-6 relative shadow-2xl">
      {/* Step Indicator */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Globe className="h-4 w-4" />
          <span>PASO 2 Y 3: VERIFICACIÓN DE DOMINIO</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold">
          PROGRESO 50%
        </span>
      </div>

      {/* Title */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Demostrá la titularidad de {domain}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 font-sans">
          Elegí el método más conveniente para tu equipo técnico. El registro DNS TXT es el estándar recomendado por su rapidez y compatibilidad universal.
        </p>
      </div>

      {/* Verification Status Banner if Verified */}
      {isVerified && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-start gap-3 animate-in fade-in">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-sm">¡Dominio verificado con éxito!</p>
            <p className="text-[11px] text-emerald-400/80 leading-relaxed font-sans">
              La zona DNS respondió correctamente con el token criptográfico esperado. La infraestructura ha sido autorizada para escaneo defensivo.
            </p>
          </div>
        </div>
      )}

      {/* Tabs for Methods */}
      {!isVerified && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2 border-b border-slate-800/80 pb-2">
            <button
              type="button"
              onClick={() => setMethod("dns")}
              className={`p-2.5 rounded-lg text-xs font-mono text-center transition-colors ${
                method === "dns"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "bg-[#060a14] text-slate-400 hover:text-white"
              }`}
            >
              1. Registro DNS TXT (Recomendado)
            </button>
            <button
              type="button"
              onClick={() => setMethod("html")}
              className={`p-2.5 rounded-lg text-xs font-mono text-center transition-colors ${
                method === "html"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "bg-[#060a14] text-slate-400 hover:text-white"
              }`}
            >
              2. Meta Tag HTML
            </button>
            <button
              type="button"
              onClick={() => setMethod("email")}
              className={`p-2.5 rounded-lg text-xs font-mono text-center transition-colors ${
                method === "email"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                  : "bg-[#060a14] text-slate-400 hover:text-white"
              }`}
            >
              3. Email de Seguridad
            </button>
          </div>

          {/* METHOD 1: DNS TXT */}
          {method === "dns" && (
            <div className="space-y-3 p-4 rounded-xl bg-[#060a14] border border-slate-800">
              <p className="text-xs text-slate-300 font-sans">
                Creá un nuevo registro <strong>TXT</strong> en el panel de tu proveedor DNS (Cloudflare, GoDaddy, DonWeb, Route53, cPanel):
              </p>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-lg bg-[#030712] border border-slate-800 gap-2">
                  <span className="text-slate-500">Nombre / Host:</span>
                  <span className="text-white font-bold">@ o {domain}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-lg bg-[#030712] border border-slate-800 gap-2">
                  <span className="text-slate-500">Tipo de Registro:</span>
                  <span className="text-cyan-400 font-bold">TXT</span>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-500 text-[10px] uppercase">Valor / Contenido:</span>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#030712] border border-slate-800">
                    <span className="text-cyan-300 truncate font-bold mr-2 text-[11px]">
                      {txtRecordValue}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(txtRecordValue)}
                      className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white shrink-0 transition-colors flex items-center gap-1 text-[10px]"
                    >
                      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      <span>{copied ? "Copiado" : "Copiar"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* METHOD 2: HTML META TAG */}
          {method === "html" && (
            <div className="space-y-3 p-4 rounded-xl bg-[#060a14] border border-slate-800">
              <p className="text-xs text-slate-300 font-sans">
                Pegá la siguiente metaetiqueta en la sección <code>&lt;head&gt;</code> de la página principal de <strong>https://{domain}</strong>:
              </p>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#030712] border border-slate-800 text-xs font-mono">
                <span className="text-cyan-300 truncate mr-2 text-[11px]">{metaTagValue}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(metaTagValue)}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white shrink-0 transition-colors flex items-center gap-1 text-[10px]"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? "Copiado" : "Copiar"}</span>
                </button>
              </div>
            </div>
          )}

          {/* METHOD 3: EMAIL */}
          {method === "email" && (
            <div className="space-y-3 p-4 rounded-xl bg-[#060a14] border border-slate-800">
              <p className="text-xs text-slate-300 font-sans">
                Enviaremos un enlace seguro de autorización a una de las siguientes casillas administrativas reservadas:
              </p>

              <div className="space-y-2 text-xs font-mono">
                {[`security@${domain}`, `admin@${domain}`, `postmaster@${domain}`].map((mail, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-[#030712] border border-slate-800 flex items-center justify-between"
                  >
                    <span className="text-slate-300">{mail}</span>
                    <Badge variant="cyan" size="sm">Disponible</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-800/80">
        {!isVerified ? (
          <Button
            type="button"
            isLoading={isChecking}
            onClick={handleVerify}
            variant="primary"
            size="lg"
            className="w-full"
            leftIcon={<RefreshCw className={`h-4 w-4 ${isChecking ? "animate-spin" : ""}`} />}
          >
            {isChecking ? "CONSULTANDO REGISTROS DNS..." : "VERIFICAR TITULARIDAD AHORA"}
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleProceed}
            variant="primary"
            size="lg"
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            EJECUTAR PRIMER ESCANEO PERIMETRAL (8 FASES)
          </Button>
        )}
      </div>
    </div>
  );
}

export default function SetupPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-2xl bg-[#090e1a] border border-slate-800 rounded-2xl p-8 text-center text-xs font-mono text-slate-400">
          Cargando panel de verificación...
        </div>
      }
    >
      <SetupContent />
    </Suspense>
  );
}
