"use client";

import * as React from "react";
import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// ============================================
// GRID BACKGROUND COMPONENT (Purple-tinted)
// ============================================

const GridBackground = ({ variant = "default" }: { variant?: "none" | "default" | "dense" }) => {
  if (variant === "none") return null;
  
  const styles = {
    default: "bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.02)_1px,transparent_1px)] bg-[size:40px_40px]",
    dense: "bg-[linear-gradient(rgba(168,85,247,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.04)_1px,transparent_1px)] bg-[size:20px_20px]",
  };
  
  return (
    <div 
      className={cn(
        "fixed inset-0 pointer-events-none opacity-60",
        styles[variant]
      )}
    />
  );
};

// ============================================
// SCANLINE OVERLAY
// ============================================

const ScanlineOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-40 opacity-20">
    <div 
      className="absolute inset-0"
      style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(168,85,247,0.015) 2px, rgba(168,85,247,0.015) 4px)',
      }}
    />
  </div>
);

// ============================================
// DASHBOARD SHELL - Main page wrapper
// ============================================

interface DashboardShellProps {
  children: ReactNode;
  className?: string;
  /** Show scanline CRT effect overlay */
  scanlines?: boolean;
  /** Show grid background pattern */
  grid?: boolean;
  /** Grid density variant */
  gridVariant?: "none" | "default" | "dense";
  /** Show ambient glow effects */
  ambientGlow?: boolean;
  /** Max width constraint */
  maxWidth?: "5xl" | "6xl" | "7xl" | "full";
  /** Padding preset */
  padding?: "default" | "compact" | "none";
  /** Allow scrolling */
  scrollable?: boolean;
  /** Additional class for main content area */
  mainClassName?: string;
}

/**
 * DashboardShell - Unified wrapper for dashboard pages
 * 
 * Provides consistent:
 * - Scanline CRT overlay effect
 * - Grid background pattern (purple-tinted)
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
  gridVariant = "default",
  ambientGlow = true,
  maxWidth = "7xl",
  padding = "default",
  scrollable = true,
  mainClassName,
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
    <div className={cn(
      "h-full w-full bg-slate-950 relative flex flex-col",
      scrollable ? "overflow-y-auto custom-scrollbar" : "overflow-hidden",
      className
    )}>
      {/* Terminal Scanline Effect */}
      {scanlines && <ScanlineOverlay />}

      {/* Background Terminal Grid */}
      {grid && <GridBackground variant={gridVariant} />}

      {/* Ambient Glow Effects */}
      {ambientGlow && (
        <>
          <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[150px] rounded-full pointer-events-none" />
          <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/3 blur-[120px] rounded-full pointer-events-none" />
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
          mainClassName
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ============================================
// SIMPLE SHELL - Full-width without sidebar
// For auth pages, landing, etc.
// ============================================

interface SimpleShellProps {
  children: React.ReactNode;
  className?: string;
  gridVariant?: "none" | "default" | "dense";
  scanlines?: boolean;
  centered?: boolean;
}

export function SimpleShell({
  children,
  className,
  gridVariant = "default",
  scanlines = false,
  centered = false,
}: SimpleShellProps) {
  return (
    <div className={cn("min-h-screen w-full bg-slate-950 relative overflow-hidden", className)}>
      <div className="absolute inset-0 bg-[#020617]" />
      <GridBackground variant={gridVariant} />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/5 blur-[200px] rounded-full pointer-events-none" />
      {scanlines && <ScanlineOverlay />}
      
      <div className={cn(
        "relative z-10 min-h-screen",
        centered && "flex items-center justify-center"
      )}>
        {children}
      </div>
    </div>
  );
}

// ============================================
// MODAL SHELL - For popups and dialogs
// ============================================

interface ModalShellProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose?: () => void;
  className?: string;
}

export function ModalShell({ children, isOpen, onClose, className }: ModalShellProps) {
  if (!isOpen) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal content */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "relative z-10 w-full max-w-lg",
          className
        )}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// ============================================
// CONTENT CONTAINER - Max-width wrapper
// ============================================

interface ContentContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "DEFAULT" | "lg" | "xl" | "full";
}

export function ContentContainer({ 
  children, 
  className,
  size = "DEFAULT" 
}: ContentContainerProps) {
  const sizeClasses = {
    sm: "max-w-2xl",
    DEFAULT: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-none",
  };

  return (
    <div className={cn(
      "mx-auto w-full",
      sizeClasses[size],
      className
    )}>
      {children}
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
  statusColor?: "purple" | "emerald" | "orange";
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
        <div className="w-1.5 h-1.5 rounded-none bg-purple-400 animate-pulse" />
        <span>{status}</span>
      </div>
    </div>
  );
}

export default DashboardShell;
