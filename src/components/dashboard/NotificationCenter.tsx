"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bell, Check, ShieldAlert, AlertTriangle, Info, CheckCircle2 } from "lucide-react";
import { useCybercheck } from "@/lib/CybercheckContext";
import { Button } from "@/components/ui/Button";

export const NotificationCenter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { notifications, unreadNotificationsCount, markAllNotificationsAsRead } = useCybercheck();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const icons = {
    critical: <ShieldAlert className="h-4 w-4 text-rose-500 shrink-0" />,
    warning: <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />,
    info: <Info className="h-4 w-4 text-cyan-400 shrink-0" />,
    success: <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />,
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
        aria-label="Centro de notificaciones"
      >
        <Bell className="h-4 w-4" />
        {unreadNotificationsCount > 0 && (
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-cyan-500 text-[10px] font-mono font-bold text-slate-950 flex items-center justify-center animate-pulse">
            {unreadNotificationsCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#0a0f1d] border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-[#080d1a]">
            <div>
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                CENTRO DE NOTIFICACIONES
              </h4>
              <p className="text-[10px] text-slate-400">
                {unreadNotificationsCount} alertas no leídas
              </p>
            </div>
            {unreadNotificationsCount > 0 && (
              <button
                onClick={markAllNotificationsAsRead}
                className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
              >
                <Check className="h-3 w-3" />
                <span>Marcar todas leídas</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-800/80 max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 font-mono">
                No hay notificaciones recientes.
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-4 flex items-start gap-3 transition-colors ${
                    n.read ? "bg-[#0a0f1d] opacity-60" : "bg-[#0d1527]/80 hover:bg-[#0f1930]"
                  }`}
                >
                  <div className="mt-0.5">{icons[n.type]}</div>
                  <div className="flex-1 space-y-0.5 text-xs">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-slate-100">{n.title}</h5>
                      <span className="text-[10px] font-mono text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                      {n.message}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
