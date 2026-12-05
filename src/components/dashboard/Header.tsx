"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  RefreshCw,
  Building,
  User,
  LogOut,
  ChevronDown,
  Menu,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useCybercheck } from "@/lib/CybercheckContext";
import { NotificationCenter } from "./NotificationCenter";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";

export interface HeaderProps {
  onOpenMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const router = useRouter();
  const {
    score,
    scoreDelta,
    lastScanTime,
    runSecurityScan,
    isScanning,
    plan,
    trialDaysRemaining,
    setIsUpgradeModalOpen,
  } = useCybercheck();
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    router.push("/auth/login");
  };

  return (
    <header className="h-16 border-b border-slate-800/80 bg-[#070c16]/80 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between z-20 shrink-0 select-none">
      {/* Left: Mobile hamburger + Organization Selector */}
      <div className="flex items-center gap-3 sm:gap-4">
        {onOpenMobileMenu && (
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        {/* Organization Switcher */}
        <div className="relative">
          <button
            onClick={() => setOrgMenuOpen(!orgMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0b101c] hover:bg-slate-800 border border-slate-800 transition-colors text-xs font-mono text-slate-200"
          >
            <Building className="h-3.5 w-3.5 text-cyan-400" />
            <span className="font-bold hidden sm:inline">Distribuidora Andina SRL</span>
            <span className="font-bold sm:hidden">Andina SRL</span>
            <ChevronDown className="h-3 w-3 text-slate-500" />
          </button>

          {orgMenuOpen && (
            <div className="absolute left-0 mt-2 w-56 bg-[#0a0f1d] border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in">
              <span className="text-[10px] font-mono text-slate-500 uppercase px-2 py-1 block">
                ORGANIZACIONES ACTIVAS
              </span>
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 font-bold flex items-center justify-between">
                <span>Distribuidora Andina</span>
                <span className="text-[9px] bg-cyan-500/20 px-1.5 py-0.2 rounded">ACTIVA</span>
              </div>
            </div>
          )}
        </div>

        {/* Security Score Live Summary Chip */}
        <div className="hidden lg:flex items-center gap-2 bg-[#0a101d] border border-slate-800 px-3 py-1 rounded-lg text-xs font-mono">
          <span className="text-slate-400">Score:</span>
          <span className="font-bold text-white">{score}/100</span>
          {scoreDelta > 0 && (
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
              <TrendingUp className="h-3 w-3" />
              +{scoreDelta}
            </span>
          )}
        </div>

        {/* Pulse Monitoring Chip */}
        <div className="hidden xl:flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full text-emerald-400 text-xs font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>SUPERVISIÓN ACTIVA</span>
        </div>
      </div>

      {/* Right: Actions, Notifications & Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Subscription Status Pill */}
        <div className="hidden md:flex items-center gap-2 bg-[#0c1424] border border-cyan-500/30 px-2.5 py-1 rounded-lg text-xs font-mono">
          <Sparkles className="h-3 w-3 text-cyan-400" />
          <span className="text-slate-300">
            {plan === "PROFESSIONAL_TRIAL"
              ? `Professional Trial (${trialDaysRemaining}d)`
              : `Plan ${plan}`}
          </span>
          <button
            type="button"
            onClick={() => setIsUpgradeModalOpen(true)}
            className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300 underline ml-0.5"
          >
            Mejorar
          </button>
        </div>

        {/* Run Security Scan button */}
        <Button
          onClick={runSecurityScan}
          isLoading={isScanning}
          variant="primary"
          size="sm"
          leftIcon={<RefreshCw className={`h-3.5 w-3.5 ${isScanning ? "animate-spin" : ""}`} />}
        >
          <span className="hidden sm:inline">
            {isScanning ? "ESCANEANDO..." : "EJECUTAR ESCANEO"}
          </span>
          <span className="sm:hidden">SCAN</span>
        </Button>

        {/* Notification Center */}
        <NotificationCenter />

        {/* User profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors"
          >
            <div className="h-8 w-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-mono font-bold text-xs">
              MQ
            </div>
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-[#0a0f1d] border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in">
              <div className="p-2 border-b border-slate-800/80 mb-1">
                <p className="text-xs font-bold text-white">Martín Quiroga</p>
                <p className="text-[11px] font-mono text-slate-500 truncate">admin@cybercheck.local</p>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 mt-1 inline-block">
                  OWNER / CISO VIRTUAL
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen(false);
                  setIsUpgradeModalOpen(true);
                }}
                className="w-full text-left p-2 rounded-lg text-xs text-cyan-400 hover:bg-cyan-500/10 flex items-center gap-2 font-bold font-mono"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Mejorar suscripción</span>
              </button>
              <Link
                href="/settings"
                onClick={() => setUserMenuOpen(false)}
                className="w-full text-left p-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
              >
                <span>Configuración de cuenta</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left p-2 rounded-lg text-xs text-rose-400 hover:bg-rose-950/30 flex items-center gap-2 mt-1"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Cerrar sesión</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
