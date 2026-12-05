"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  Zap,
  ChevronRight,
  Activity,
  Shield,
} from "lucide-react";
import { CybercheckLogo } from "./CybercheckLogo";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Producto", href: "/features" },
  { label: "Cómo Funciona", href: "/how-it-works" },
  { label: "Seguridad", href: "/security" },
  { label: "Planes", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contacto", href: "/contact" },
];

export interface LandingNavbarProps {
  onOpenDemo?: () => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({ onOpenDemo }) => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "h-14 bg-[#030712]/92 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-cyan-950/20"
          : "h-16 bg-[#030712]/75 backdrop-blur-md border-b border-white/[0.04]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Brand with Original SVG Logo */}
        <CybercheckLogo linkHref="/" size="md" />

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "text-cyan-400 bg-cyan-500/10 font-bold border border-cyan-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Status Indicator */}
          <Link
            href="/status"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 text-[11px] font-mono text-slate-300 transition-colors"
            title="Ver estado operativo de la plataforma"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-400">Estado:</span>
            <span className="text-emerald-400 font-bold">100% Operativo</span>
          </Link>

          {/* Demo Direct Access */}
          {onOpenDemo ? (
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-2.5 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-[11px] font-mono text-indigo-300 font-bold transition-all duration-200 flex items-center gap-1 hover:shadow-sm hover:shadow-indigo-500/20 cursor-pointer"
            >
              <Zap className="h-3 w-3 text-indigo-400" />
              <span>Ver Demo</span>
            </button>
          ) : (
            <Link href="/dashboard">
              <button
                type="button"
                className="px-2.5 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-[11px] font-mono text-indigo-300 font-bold transition-all duration-200 flex items-center gap-1 hover:shadow-sm hover:shadow-indigo-500/20"
              >
                <Zap className="h-3 w-3 text-indigo-400" />
                <span>Ver Demo</span>
              </button>
            </Link>
          )}

          {/* Login Link */}
          <Link href="/auth/login">
            <Button variant="ghost" size="sm" className="text-xs text-slate-300 hover:text-white">
              Iniciar Sesión
            </Button>
          </Link>

          {/* Register CTA */}
          <Link href="/auth/register?plan=free">
            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              className="shadow-lg shadow-cyan-950/40"
            >
              Empezar Gratis
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <Link href="/dashboard">
            <span className="text-[10px] font-mono px-2 py-1 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-bold">
              Demo
            </span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#070c16]/98 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2">
          <div className="space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between p-2.5 rounded-lg text-xs font-mono transition-colors ${
                  pathname === link.href
                    ? "bg-cyan-500/15 text-cyan-400 font-bold"
                    : "text-slate-300 hover:bg-slate-800/60"
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <Link
              href="/status"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Estado de los Scanners</span>
              </div>
              <span className="text-emerald-400 font-bold">Operativo</span>
            </Link>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href="/auth/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full"
              >
                <Button variant="outline" size="sm" className="w-full">
                  Iniciar Sesión
                </Button>
              </Link>
              {onOpenDemo ? (
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDemo();
                  }}
                >
                  Ver Demo
                </Button>
              ) : (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full"
                >
                  <Button variant="secondary" size="sm" className="w-full">
                    Ver Demo
                  </Button>
                </Link>
              )}
            </div>

            <Link
              href="/auth/register?plan=free"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full pt-1"
            >
              <Button
                variant="primary"
                size="md"
                className="w-full"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Comenzar Prueba Gratis
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
