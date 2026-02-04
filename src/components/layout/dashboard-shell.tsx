"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  children: ReactNode;
  className?: string;
  /** Show scanline CRT effect overlay */
  scanlines?: boolean;
  /** Show grid background pattern */
  grid?: boolean;
  /** Show ambient glow effects */
  ambientGlow?: boolean;
  /** Max width constraint */
  maxWidth?: "5xl" | "6xl" | "7xl" | "full";
  /** Padding preset */
  padding?: "default" | "compact" | "none";
}

/**
 * DashboardShell - Unified wrapper for dashboard pages
 * 
 * Provides consistent:
 * - Scanline CRT overlay effect
 * - Grid background pattern
 * - Ambient glow effects (purple/emerald)
 * - Proper scrolling and max-width constraints
 * 
 * Used by: Dashboard, Settings, Profile pages
 */
export function DashboardShell({
  children,
  className,
  scanlines = true,
  grid = true,
  ambientGlow = true,
  maxWidth = "7xl",
  padding = "default",
}: DashboardShellProps) {
  const maxWidthClasses: Record<string, string> = {
    "5xl": "max-w-5xl",
    "6xl": "max-w-6xl",
    "7xl": "max-w-7xl",
    full: "max-w-full",
  };

  const paddingClasses: Record<string, string> = {
    default: "px-4 py-8 lg:px-8",
    compact: "px-4 py-6",
    none: "",
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 relative overflow-y-auto custom-scrollbar">
      {/* Terminal Scanline Effect */}
      {scanlines && (
        <div className="fixed inset-0 pointer-events-none opacity-20 z-40">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(168,85,247,0.015)_2px,rgba(168,85,247,0.015)_4px)]" />
        </div>
      )}

      {/* Background Terminal Grid */}
      {grid && (
        <div className="fixed inset-0 bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />
      )}

      {/* Ambient Glow Effects */}
      {ambientGlow && (
        <>
          <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[150px] rounded-full pointer-events-none" />
          <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
        </>
      )}

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={cn(
          "relative z-10 mx-auto",
          maxWidthClasses[maxWidth],
          paddingClasses[padding],
          className
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ============================================
// PAGE HEADER COMPONENT
// ============================================

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  statusText?: string;
  statusColor?: "purple" | "cyan" | "emerald" | "orange";
  children?: ReactNode;
}

/**
 * PageHeader - Unified page header with status indicator
 */
export function PageHeader({
  title,
  subtitle,
  statusText = "SYSTEMS ONLINE",
  statusColor = "purple",
  children,
}: PageHeaderProps) {
  const colorClasses: Record<string, { dot: string; text: string }> = {
    purple: { dot: "bg-purple-500", text: "text-purple-400" },
    cyan: { dot: "bg-cyan-500", text: "text-cyan-400" },
    emerald: { dot: "bg-emerald-500", text: "text-emerald-400" },
    orange: { dot: "bg-orange-500", text: "text-orange-400" },
  };

  const colors = colorClasses[statusColor];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      {/* Status Line */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className={cn(
            "w-2 h-2 rounded-none animate-pulse shadow-[0_0_10px_currentColor]",
            colors.dot
          )}
        />
        <span
          className={cn(
            "text-xs font-mono tracking-[0.3em] uppercase",
            colors.text
          )}
        >
          {statusText}
        </span>
      </div>

      {/* Title */}
      <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter text-white leading-tight">
        {title}
      </h1>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-2">
          {subtitle}
        </p>
      )}

      {/* Optional children (stats bar, etc.) */}
      {children && <div className="mt-4">{children}</div>}
    </motion.header>
  );
}

// ============================================
// SYSTEM FOOTER COMPONENT
// ============================================

interface SystemFooterProps {
  version?: string;
  status?: string;
}

/**
 * SystemFooter - Unified footer with system status
 */
export function SystemFooter({
  version = "SPROUTLY_v2.0.26",
  status = "ALL SYSTEMS NOMINAL",
}: SystemFooterProps) {
  return (
    <div className="pt-8 border-t border-slate-800/50 flex items-center justify-between text-[9px] font-mono text-slate-600 uppercase tracking-widest">
      <span>{version}</span>
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-none bg-emerald-400 animate-pulse" />
        <span>{status}</span>
      </div>
    </div>
  );
}

export default DashboardShell;
