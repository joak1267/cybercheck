"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, X } from "lucide-react";

export const DemoBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="w-full bg-gradient-to-r from-cyan-950/90 via-indigo-950/90 to-slate-950/90 border-b border-cyan-500/20 px-4 py-2 text-xs font-mono text-cyan-200 flex items-center justify-between z-50">
      <div className="max-w-7xl mx-auto flex-1 flex items-center justify-center gap-2 sm:gap-3 text-center">
        <span className="inline-flex items-center gap-1 bg-cyan-500/20 text-cyan-300 text-[10px] font-bold px-2 py-0.5 rounded border border-cyan-500/40 shrink-0">
          <Sparkles className="h-3 w-3" />
          ENTORNO DEMO
        </span>
        <span className="text-slate-300 text-[11px] sm:text-xs">
          Explorá la plataforma con datos de prueba realistas o auditá tu propio dominio.
        </span>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-1 text-cyan-400 font-bold hover:underline shrink-0 text-[11px] sm:text-xs"
        >
          <span>Auditar mi empresa</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <button
        onClick={() => setDismissed(true)}
        className="text-slate-400 hover:text-white p-1 rounded transition-colors ml-2"
        aria-label="Cerrar aviso demo"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
