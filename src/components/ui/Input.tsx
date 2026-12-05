"use client";

import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, leftIcon, rightIcon, ...props }, ref) => {
    return (
      <div className="w-full space-y-1">
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3 text-slate-500 pointer-events-none flex items-center">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full bg-[#030712] border ${
              error ? "border-rose-500/80 focus:border-rose-500" : "border-slate-800 focus:border-cyan-500"
            } rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 px-3 py-2.5 transition-colors focus:outline-none focus:ring-1 ${
              error ? "focus:ring-rose-500/50" : "focus:ring-cyan-500/50"
            } ${leftIcon ? "pl-9" : ""} ${rightIcon ? "pr-9" : ""} disabled:opacity-50 ${className}`}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 text-slate-500 flex items-center">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <p className="text-[11px] font-mono text-rose-400">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", error, ...props }, ref) => {
    return (
      <div className="w-full space-y-1">
        <textarea
          ref={ref}
          className={`w-full bg-[#030712] border ${
            error ? "border-rose-500/80 focus:border-rose-500" : "border-slate-800 focus:border-cyan-500"
          } rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 p-3 transition-colors focus:outline-none focus:ring-1 ${
            error ? "focus:ring-rose-500/50" : "focus:ring-cyan-500/50"
          } disabled:opacity-50 resize-y ${className}`}
          {...props}
        />
        {error && <p className="text-[11px] font-mono text-rose-400">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
