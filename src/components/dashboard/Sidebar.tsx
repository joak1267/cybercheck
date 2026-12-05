"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldAlert,
  ShieldCheck,
  LayoutDashboard,
  Globe,
  Activity,
  FileText,
  MailWarning,
  Settings,
  Flame,
  ChevronRight,
  ChevronLeft,
  X,
  Menu,
} from "lucide-react";
import { useCybercheck } from "@/lib/CybercheckContext";
import { CybercheckLogo } from "@/components/landing/CybercheckLogo";

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeKey?: "vulnerabilities" | "phishing";
}

const NAVIGATION: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Activos & Dominios", href: "/assets", icon: Globe },
  { name: "Vulnerabilidades", href: "/vulnerabilities", icon: ShieldAlert, badgeKey: "vulnerabilities" },
  { name: "Analizador Phishing", href: "/phishing", icon: MailWarning, badgeKey: "phishing" },
  { name: "Centro de Incidentes", href: "/incidents", icon: Flame },
  { name: "Monitoreo Continuo", href: "/monitoring", icon: Activity },
  { name: "Reportes Ejecutivos", href: "/reports", icon: FileText },
  { name: "Historial de Actividad", href: "/activity", icon: ShieldCheck },
  { name: "Configuración", href: "/settings", icon: Settings },
];

export interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ mobileOpen = false, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { findings } = useCybercheck();

  const activeFindingsCount = findings.filter((f) => f.status === "ACTIVE").length;

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 flex flex-col justify-between transition-all duration-300 ease-in-out border-r border-slate-800/80 bg-[#070c16]/95 backdrop-blur-md select-none shrink-0 ${
          isCollapsed ? "w-18" : "w-64"
        } ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="h-16 border-b border-slate-800/80 flex items-center justify-between px-3">
            <CybercheckLogo
              variant={isCollapsed ? "icon" : "full"}
              size={isCollapsed ? "md" : "sm"}
              href="/dashboard"
            />

            {/* Collapse toggle (desktop only) */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
              title={isCollapsed ? "Expandir menú" : "Colapsar menú"}
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>

            {/* Close button (mobile only) */}
            {mobileOpen && (
              <button
                onClick={onCloseMobile}
                className="md:hidden p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Navigation links */}
          <nav className="p-3 space-y-1">
            {NAVIGATION.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onCloseMobile}
                  title={isCollapsed ? item.name : undefined}
                  className={`flex items-center ${
                    isCollapsed ? "justify-center px-2" : "justify-between px-3"
                  } py-2.5 rounded-lg text-xs font-medium font-mono transition-all group ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 font-bold shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-cyan-400"
                          : "text-slate-500 group-hover:text-slate-300"
                      }`}
                    />
                    {!isCollapsed && <span>{item.name}</span>}
                  </div>

                  {!isCollapsed && item.badgeKey === "vulnerabilities" && activeFindingsCount > 0 && (
                    <span className="text-[10px] font-mono font-bold bg-rose-500/20 text-rose-400 px-1.5 py-0.2 rounded border border-rose-500/30">
                      {activeFindingsCount}
                    </span>
                  )}

                  {!isCollapsed && item.badgeKey === "phishing" && (
                    <span className="text-[9px] font-mono font-bold bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded border border-cyan-500/30">
                      NUEVO
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Profile & Plan Info */}
        <div className="p-4 border-t border-slate-800/80 bg-[#050811]">
          {!isCollapsed ? (
            <>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                  TENANT SAAS
                </span>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  PLAN PRO
                </span>
              </div>
              <p className="text-xs font-bold text-slate-200 truncate">Distribuidora Andina SRL</p>
              <p className="text-[11px] text-slate-400 truncate">admin@cybercheck.local</p>
            </>
          ) : (
            <div className="flex justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" title="Plan PRO Activo" />
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
