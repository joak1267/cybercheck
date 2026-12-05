"use client";

import React from "react";
import Link from "next/link";

export interface CybercheckLogoProps {
  variant?: "full" | "icon" | "monochrome";
  size?: "sm" | "md" | "lg" | "xl";
  showSubtitle?: boolean;
  className?: string;
  linkHref?: string;
  href?: string;
}

const SIZE_MAP = {
  sm: { iconSize: 24, textClass: "text-sm", subClass: "text-[8px]" },
  md: { iconSize: 32, textClass: "text-base", subClass: "text-[9px]" },
  lg: { iconSize: 40, textClass: "text-xl", subClass: "text-[10px]" },
  xl: { iconSize: 48, textClass: "text-2xl", subClass: "text-[11px]" },
};

export const CybercheckLogo: React.FC<CybercheckLogoProps> = ({
  variant = "full",
  size = "md",
  showSubtitle = true,
  className = "",
  linkHref,
  href,
}) => {
  const destination = href || linkHref;
  const { iconSize, textClass, subClass } = SIZE_MAP[size];

  const Isotype = (
    <div
      className="relative shrink-0 flex items-center justify-center select-none group"
      style={{ width: iconSize, height: iconSize }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="cc-shield-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>

          <linearGradient id="cc-check-grad" x1="16" y1="18" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>

          <linearGradient id="cc-glow" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Outer Perimeter Hexagonal Shield Ring */}
        <path
          d="M24 4L38 10V22C38 31.5 32 39.5 24 44C16 39.5 10 31.5 10 22V10L24 4Z"
          stroke="url(#cc-shield-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="url(#cc-glow)"
        />

        {/* Decorative Circuit Micro-Nodes */}
        <circle cx="24" cy="4" r="2" fill="#22d3ee" />
        <circle cx="38" cy="10" r="1.5" fill="#3b82f6" />
        <circle cx="10" cy="10" r="1.5" fill="#22d3ee" />
        <circle cx="24" cy="44" r="1.5" fill="#06b6d4" />

        {/* Inner Geometric Verification Checkmark Node */}
        <path
          d="M17 24.5L22 29.5L31 19"
          stroke="url(#cc-check-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Central Posture Diamond Core */}
        <path
          d="M24 13L26.5 15.5L24 18L21.5 15.5L24 13Z"
          fill="#22d3ee"
          opacity="0.9"
        />
      </svg>
    </div>
  );

  const content = (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {Isotype}
      {variant !== "icon" && (
        <div className="flex flex-col leading-none">
          <span className={`${textClass} font-black text-white tracking-wider font-mono`}>
            CYBER<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400">CHECK</span>
          </span>
          {showSubtitle && (
            <span className={`${subClass} font-mono tracking-widest text-slate-400 mt-1 uppercase`}>
              DEFENSIVE POSTURE SaaS
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (destination) {
    return (
      <Link href={destination} className="inline-flex focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-lg">
        {content}
      </Link>
    );
  }

  return content;
};
