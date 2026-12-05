"use client";

import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "critical"
    | "high"
    | "medium"
    | "low"
    | "info"
    | "success"
    | "warning"
    | "outline"
    | "cyan";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({
  className = "",
  variant = "info",
  size = "md",
  children,
  ...props
}) => {
  const base =
    "inline-flex items-center font-mono font-bold uppercase tracking-wider rounded border transition-colors select-none";

  const sizeStyles = {
    sm: "text-[9px] px-1.5 py-0.2 leading-none",
    md: "text-[10px] px-2 py-0.5",
  };

  const variants = {
    critical: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    high: "bg-orange-500/15 text-orange-400 border-orange-500/30",
    medium: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    low: "bg-slate-800 text-slate-300 border-slate-700",
    info: "bg-cyan-500/10 text-cyan-400 border-cyan-500/25",
    success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    warning: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    outline: "bg-transparent text-slate-400 border-slate-800",
    cyan: "bg-cyan-950/40 text-cyan-300 border-cyan-800/60",
  };

  return (
    <span className={`${base} ${sizeStyles[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};
