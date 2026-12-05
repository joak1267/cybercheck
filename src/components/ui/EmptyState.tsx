"use client";

import React from "react";
import { Button } from "./Button";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className = "",
}) => {
  return (
    <div
      className={`p-10 rounded-xl border border-slate-800/80 bg-[#0d131f] text-center flex flex-col items-center justify-center space-y-3 ${className}`}
    >
      {icon && (
        <div className="h-12 w-12 rounded-xl bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 mb-1">
          {icon}
        </div>
      )}
      <h3 className="text-base font-bold text-white tracking-tight">{title}</h3>
      <p className="text-xs text-slate-400 max-w-sm leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary" size="sm" className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
