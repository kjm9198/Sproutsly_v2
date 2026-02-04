"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

// ============================================
// CYBER CARD VARIANTS
// ============================================

type CyberCardVariant = "default" | "glow-purple" | "glow-cyan" | "glow-emerald" | "glow-orange" | "danger" | "gradient-purple" | "gradient-emerald";

interface CyberCardProps {
  children: ReactNode;
  variant?: CyberCardVariant;
  className?: string;
  animate?: boolean;
  delay?: number;
  noPadding?: boolean;
  hover?: boolean;
}

/**
 * CyberCard - Unified glassmorphic card component
 * 
 * Consistent styling across Dashboard, Settings, Profile pages:
 * - bg-slate-900/50 base with backdrop-blur-xl
 * - border-white/5 default, colored borders for glow variants
 * - rounded-sm (sharp cyber aesthetic)
 * - Optional glow effects via variants
 */
export function CyberCard({
  children,
  variant = "default",
  className,
  animate = true,
  delay = 0,
  noPadding = false,
  hover = false,
}: CyberCardProps) {
  const variantStyles: Record<CyberCardVariant, string> = {
    default: "bg-slate-900/50 border-white/5",
    "glow-purple": "bg-slate-900/50 border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    "glow-cyan": "bg-slate-900/50 border-cyan-500/30 shadow-[0_0_20px_rgba(34,211,238,0.15)]",
    "glow-emerald": "bg-slate-900/50 border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.15)]",
    "glow-orange": "bg-slate-900/50 border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.15)]",
    danger: "bg-red-500/5 border-red-500/20",
    "gradient-purple": "bg-gradient-to-br from-purple-900/30 via-slate-900/50 to-slate-900/30 border-purple-500/20",
    "gradient-emerald": "bg-gradient-to-br from-emerald-900/30 via-slate-900/50 to-slate-900/30 border-emerald-500/20",
  };

  const hoverStyles = hover
    ? "hover:border-white/10 hover:bg-slate-900/60 transition-all cursor-pointer"
    : "";

  const content = (
    <div
      className={cn(
        "border rounded-sm backdrop-blur-xl",
        variantStyles[variant],
        hoverStyles,
        !noPadding && "p-6",
        className
      )}
    >
      {children}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      {content}
    </motion.div>
  );
}

// ============================================
// SECTION LABEL COMPONENT
// ============================================

interface SectionLabelProps {
  title: string;
  icon?: ReactNode;
  color?: "purple" | "cyan" | "emerald" | "orange" | "yellow" | "red";
  statusDot?: boolean;
}

/**
 * SectionLabel - Unified section header for cards
 * Consistent styling: dot indicator + icon + uppercase tracking text
 */
export function SectionLabel({
  title,
  icon,
  color = "purple",
  statusDot = true,
}: SectionLabelProps) {
  const colorClasses: Record<string, string> = {
    purple: "text-purple-400 bg-purple-500",
    cyan: "text-cyan-400 bg-cyan-500",
    emerald: "text-emerald-400 bg-emerald-500",
    orange: "text-orange-400 bg-orange-500",
    yellow: "text-yellow-400 bg-yellow-500",
    red: "text-red-400 bg-red-500",
  };

  return (
    <div className="flex items-center gap-2">
      {statusDot && (
        <div
          className={cn(
            "w-2 h-2 rounded-none animate-pulse",
            colorClasses[color].split(" ")[1]
          )}
        />
      )}
      {icon && <span className={colorClasses[color].split(" ")[0]}>{icon}</span>}
      <h2
        className={cn(
          "text-[11px] font-black uppercase tracking-[0.2em]",
          colorClasses[color].split(" ")[0]
        )}
      >
        {title}
      </h2>
    </div>
  );
}

// ============================================
// STATUS INDICATOR COMPONENT
// ============================================

interface StatusIndicatorProps {
  label: string;
  value: string | number;
  color?: "purple" | "cyan" | "emerald" | "orange" | "yellow";
}

/**
 * StatusIndicator - Unified status badge/pill
 */
export function StatusIndicator({
  label,
  value,
  color = "cyan",
}: StatusIndicatorProps) {
  const colorClasses: Record<string, string> = {
    purple: "bg-purple-400/10 border-purple-400/30 text-purple-400",
    cyan: "bg-cyan-400/10 border-cyan-400/30 text-cyan-400",
    emerald: "bg-emerald-400/10 border-emerald-400/30 text-emerald-400",
    orange: "bg-orange-400/10 border-orange-400/30 text-orange-400",
    yellow: "bg-yellow-400/10 border-yellow-400/30 text-yellow-400",
  };

  return (
    <div className={cn("px-4 py-2 rounded-sm border", colorClasses[color])}>
      <span className="text-[8px] font-mono uppercase tracking-widest opacity-60 block">
        {label}
      </span>
      <span className="text-[11px] font-black uppercase tracking-wider">
        {value}
      </span>
    </div>
  );
}

// ============================================
// CYBER INPUT COMPONENT
// ============================================

interface CyberInputProps {
  label: string;
  value: string;
  readOnly?: boolean;
  onChange?: (value: string) => void;
}

/**
 * CyberInput - Unified input field styling
 */
export function CyberInput({
  label,
  value,
  readOnly = false,
  onChange,
}: CyberInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">
        {label}
      </label>
      <input
        type="text"
        value={value}
        readOnly={readOnly}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-sm text-slate-300 text-sm font-mono focus:border-purple-400/50 focus:outline-none transition-colors"
      />
    </div>
  );
}

// ============================================
// CYBER TOGGLE COMPONENT
// ============================================

interface CyberToggleProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  iconOn?: ReactNode;
  iconOff?: ReactNode;
}

/**
 * CyberToggle - Unified toggle switch styling
 */
export function CyberToggle({
  label,
  description,
  enabled,
  onToggle,
  iconOn,
  iconOff,
}: CyberToggleProps) {
  return (
    <div className="flex items-center justify-between p-4 border border-slate-800 rounded-sm bg-slate-900/30 hover:border-slate-700 transition-colors">
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "p-2 rounded-sm border",
            enabled
              ? "bg-purple-400/10 border-purple-400/30 text-purple-400"
              : "bg-slate-800/50 border-slate-700 text-slate-500"
          )}
        >
          {enabled ? iconOn : iconOff}
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-200 uppercase tracking-wider">
            {label}
          </p>
          <p className="text-[9px] font-mono text-slate-500 mt-0.5">
            {description}
          </p>
        </div>
      </div>
      <button
        onClick={onToggle}
        className={cn(
          "w-12 h-6 rounded-sm relative transition-all",
          enabled
            ? "bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
            : "bg-slate-800 border border-slate-700"
        )}
      >
        <div
          className={cn(
            "absolute top-1 w-4 h-4 bg-slate-950 rounded-sm transition-transform",
            enabled ? "left-7" : "left-1"
          )}
        />
      </button>
    </div>
  );
}

export default CyberCard;
