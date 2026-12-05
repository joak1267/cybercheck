"use client";

import React from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "destructive" | "ghost" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-sans font-bold tracking-tight rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 disabled:opacity-45 disabled:pointer-events-none select-none active:scale-[0.97]";

    const variantStyles = {
      primary:
        "btn-dynamic-primary border border-cyan-300/40 text-slate-950 font-extrabold cursor-pointer",
      secondary:
        "btn-dynamic-secondary cursor-pointer",
      outline:
        "border border-white/10 hover:border-cyan-500/50 bg-slate-900/40 hover:bg-cyan-500/10 text-slate-200 hover:text-cyan-300 backdrop-blur-md shadow-sm transition-all hover:shadow-cyan-950/20 cursor-pointer",
      destructive:
        "bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white shadow-lg shadow-rose-950/40 border border-rose-500/40 cursor-pointer",
      ghost:
        "bg-transparent hover:bg-white/[0.06] text-slate-300 hover:text-white border border-transparent cursor-pointer",
      link:
        "bg-transparent text-cyan-400 hover:text-cyan-300 underline-offset-4 hover:underline p-0 border-0 cursor-pointer",
    };

    const sizeStyles = {
      sm: "h-8 px-3.5 text-xs gap-1.5",
      md: "h-10 px-4 text-xs sm:text-sm gap-2",
      lg: "h-12 px-6 text-sm sm:text-base gap-2.5 shadow-xl",
      icon: "h-9 w-9 p-0",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current" />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
