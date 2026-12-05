"use client";

import React from "react";
import Link from "next/link";
import { CybercheckLogo } from "@/components/landing/CybercheckLogo";
import { Lock } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[#030712] text-slate-100 flex flex-col justify-between relative overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar with Minimal Brand & Back to Home */}
      <header className="h-16 border-b border-slate-800/60 px-4 sm:px-8 flex items-center justify-between z-10">
        <CybercheckLogo variant="full" size="sm" href="/" />

        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
          <Lock className="h-3 w-3 text-cyan-400" />
          <span className="hidden sm:inline">ENTORNO CIFRADO TLS 1.3</span>
          <span className="sm:hidden">SEGURO</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-4">
        {children}
      </main>

      {/* Footer */}
      <footer className="h-12 border-t border-slate-800/60 px-4 sm:px-8 flex items-center justify-between text-[11px] font-mono text-slate-500 z-10">
        <span>© {new Date().getFullYear()} CYBERCHECK SaaS</span>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-slate-400 transition-colors">
            Privacidad
          </Link>
          <Link href="/terms" className="hover:text-slate-400 transition-colors">
            Términos
          </Link>
          <Link href="/status" className="hover:text-slate-400 transition-colors">
            Estado
          </Link>
        </div>
      </footer>
    </div>
  );
}
