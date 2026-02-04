"use client";

import { motion } from "framer-motion";
import { ChevronRight, Zap, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

// ============================================
// HUB CARD COMPONENT
// Large action-oriented card for dashboard hubs
// ============================================

interface HubCardProps {
  title: string;
  subtitle?: string;
  href: string;
  icon: LucideIcon;
  accentColor: "purple" | "emerald" | "orange" | "blue";
  stats?: { label: string; value: string | number }[];
  progress?: { current: number; max: number; label?: string };
  ctaLabel?: string;
  badge?: string;
  children?: ReactNode;
  delay?: number;
}

const colorSchemes = {
  purple: {
    bg: "from-purple-950/40 via-slate-900/60 to-slate-900/40",
    border: "border-purple-500/20 hover:border-purple-500/40",
    glow: "bg-purple-500/10",
    glowHover: "group-hover:bg-purple-500/20",
    text: "text-purple-400",
    textHover: "group-hover:text-purple-300",
    icon: "text-purple-400",
    bar: "bg-purple-500",
    barGlow: "shadow-[0_0_15px_rgba(168,85,247,0.5)]",
    cta: "bg-purple-600 hover:bg-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.4)]",
    badge: "bg-purple-500/20 border-purple-500/40 text-purple-400",
  },
  emerald: {
    bg: "from-emerald-950/40 via-slate-900/60 to-slate-900/40",
    border: "border-emerald-500/20 hover:border-emerald-500/40",
    glow: "bg-emerald-500/10",
    glowHover: "group-hover:bg-emerald-500/20",
    text: "text-emerald-400",
    textHover: "group-hover:text-emerald-300",
    icon: "text-emerald-400",
    bar: "bg-emerald-500",
    barGlow: "shadow-[0_0_15px_rgba(16,185,129,0.5)]",
    cta: "bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.4)]",
    badge: "bg-emerald-500/20 border-emerald-500/40 text-emerald-400",
  },
  orange: {
    bg: "from-orange-950/40 via-slate-900/60 to-slate-900/40",
    border: "border-orange-500/20 hover:border-orange-500/40",
    glow: "bg-orange-500/10",
    glowHover: "group-hover:bg-orange-500/20",
    text: "text-orange-400",
    textHover: "group-hover:text-orange-300",
    icon: "text-orange-400",
    bar: "bg-orange-500",
    barGlow: "shadow-[0_0_15px_rgba(249,115,22,0.5)]",
    cta: "bg-orange-600 hover:bg-orange-500 shadow-[0_0_25px_rgba(249,115,22,0.4)]",
    badge: "bg-orange-500/20 border-orange-500/40 text-orange-400",
  },
  blue: {
    bg: "from-blue-950/40 via-slate-900/60 to-slate-900/40",
    border: "border-blue-500/20 hover:border-blue-500/40",
    glow: "bg-blue-500/10",
    glowHover: "group-hover:bg-blue-500/20",
    text: "text-blue-400",
    textHover: "group-hover:text-blue-300",
    icon: "text-blue-400",
    bar: "bg-blue-500",
    barGlow: "shadow-[0_0_15px_rgba(59,130,246,0.5)]",
    cta: "bg-blue-600 hover:bg-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.4)]",
    badge: "bg-blue-500/20 border-blue-500/40 text-blue-400",
  },
};

export function HubCard({
  title,
  subtitle,
  href,
  icon: Icon,
  accentColor,
  stats,
  progress,
  ctaLabel = "ENTER",
  badge,
  children,
  delay = 0,
}: HubCardProps) {
  const scheme = colorSchemes[accentColor];
  const progressPercent = progress ? Math.min(100, (progress.current / progress.max) * 100) : 0;

  return (
    <div className="h-full flex flex-col">
      <Link href={href} className="block h-full flex flex-col group">
        <div
          className={cn(
            "relative h-full flex flex-col overflow-hidden rounded-sm border backdrop-blur-xl transition-all duration-300",
            "bg-gradient-to-br",
            scheme.bg,
            scheme.border
          )}
        >
          {/* Ambient glow */}
          <div
            className={cn(
              "absolute top-0 right-0 w-40 h-40 blur-[80px] rounded-full transition-all duration-500 pointer-events-none",
              scheme.glow,
              scheme.glowHover
            )}
          />
          <div
            className={cn(
              "absolute bottom-0 left-0 w-32 h-32 blur-[60px] rounded-full transition-all duration-500 pointer-events-none opacity-50",
              scheme.glow,
              scheme.glowHover
            )}
          />

          {/* Content - flex column with justify-between to pin button at bottom */}
          <div className="relative z-10 h-full flex flex-col justify-between p-4 lg:p-5">
            {/* Top section - all content except button */}
            <div className="flex flex-col min-h-0">
              {/* Header */}
              <div className="flex items-start justify-between mb-3 shrink-0">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "p-2 lg:p-2.5 rounded-sm border transition-all",
                    `bg-${accentColor}-500/10 border-${accentColor}-500/30`
                  )}
                >
                  <Icon size={22} className={scheme.icon} />
                </div>
                <div>
                  <h3 className="text-base lg:text-lg font-black text-white uppercase tracking-tight">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className={cn("text-[10px] font-mono uppercase tracking-widest", scheme.text)}>
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>
              {badge && (
                <span
                  className={cn(
                    "px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm border",
                    scheme.badge
                  )}
                >
                  {badge}
                </span>
              )}
            </div>

            {/* Progress bar */}
            {progress && (
              <div className="mb-3">
                <div className="flex justify-between text-[9px] font-mono uppercase tracking-widest mb-1.5">
                  <span className="text-slate-500">{progress.label || "PROGRESS"}</span>
                  <span className={scheme.text}>
                    {progress.current}/{progress.max}
                  </span>
                </div>
                <div className="h-1.5 bg-slate-800/80 rounded-sm overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, delay: delay + 0.3 }}
                    className={cn("h-full rounded-sm", scheme.bar, scheme.barGlow)}
                  />
                </div>
              </div>
            )}

            {/* Stats grid */}
            {stats && stats.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mb-3">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="text-center p-1.5 lg:p-2 bg-slate-800/50 border border-white/5 rounded-sm"
                  >
                    <p className="text-sm lg:text-base font-black text-white">{stat.value}</p>
                    <p className="text-[8px] lg:text-[9px] font-mono text-slate-500 uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Custom children - fills available space */}
            {children && <div className="flex-1 mb-3 min-h-0 overflow-hidden">{children}</div>}
            </div>

            {/* CTA Button - always at absolute bottom */}
            <div className="shrink-0 mt-auto pt-3">
              <div
                className={cn(
                  "action-button flex items-center justify-center gap-2 py-2.5 rounded-sm font-bold text-xs lg:text-sm uppercase tracking-widest text-white transition-all",
                  scheme.cta
                )}
              >
                {ctaLabel}
                <ChevronRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

// ============================================
// DAILY CHALLENGE COMPONENT
// Bottom banner with rotating daily level
// ============================================

interface DailyChallengeProps {
  levelId: string;
  levelName: string;
  playsRemaining: number;
  maxPlays: number;
  isSubscribed?: boolean;
  onPlay?: () => void;
}

export function DailyChallenge({
  levelId,
  levelName,
  playsRemaining,
  maxPlays,
  isSubscribed = false,
  onPlay,
}: DailyChallengeProps) {
  const canPlay = playsRemaining > 0 || isSubscribed;

  return (
    <div className="relative overflow-hidden rounded-sm border border-purple-500/30 bg-gradient-to-r from-purple-950/60 via-slate-900/80 to-slate-900/60 backdrop-blur-xl">
      {/* Animated gradient border */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 animate-pulse" />

      <div className="relative z-10 flex items-center justify-between px-3 lg:px-5 py-2.5 lg:py-3">
        {/* Left: Challenge info */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-sm bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
              <Zap size={24} className="text-purple-400 fill-purple-400" />
            </div>
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse shadow-[0_0_10px_#a855f7]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono text-purple-400 uppercase tracking-[0.2em]">
                DAILY CHALLENGE
              </span>
              <span className="px-1.5 py-0.5 text-[8px] font-bold bg-purple-500/20 border border-purple-500/40 rounded-sm text-purple-300 uppercase">
                NEW
              </span>
            </div>
            <p className="text-sm lg:text-base font-black text-white uppercase mt-0.5">{levelName}</p>
          </div>
        </div>

        {/* Center: Plays remaining */}
        <div className="hidden md:flex items-center gap-4">
          {!isSubscribed && (
            <div className="text-center">
              <p className="text-xl font-black text-white">{playsRemaining}</p>
              <p className="text-[9px] font-mono text-slate-500 uppercase">
                PLAYS LEFT
              </p>
            </div>
          )}
          <div className="flex gap-1">
            {Array.from({ length: maxPlays }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "w-2.5 h-2.5 rounded-sm transition-all",
                  i < playsRemaining
                    ? "bg-purple-500 shadow-[0_0_8px_#a855f7]"
                    : "bg-slate-700"
                )}
              />
            ))}
          </div>
          {!isSubscribed && playsRemaining === 0 && (
            <div className="flex items-center gap-2 text-slate-500">
              <span className="text-xs">🔒</span>
              <Link
                href="/subscribe"
                className="text-[10px] font-bold text-purple-400 hover:text-purple-300 uppercase tracking-wider underline underline-offset-2"
              >
                UNLOCK UNLIMITED
              </Link>
            </div>
          )}
        </div>

        {/* Right: CTA */}
        <Link
          href={canPlay ? `/game-hub/${levelId}` : "/subscribe"}
          className={cn(
            "px-4 lg:px-5 py-2 rounded-sm font-bold text-xs uppercase tracking-widest transition-all",
            canPlay
              ? "bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_25px_rgba(168,85,247,0.4)]"
                : "bg-slate-800 text-slate-500 border border-slate-700"
            )}
          >
            {canPlay ? "PLAY NOW" : "SUBSCRIBE"}
          </Link>
        </div>
      </div>
  );
}

// ============================================
// QUICK STAT BAR
// Compact stats row for header
// ============================================

interface QuickStatProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  color?: "purple" | "orange" | "emerald" | "yellow";
}

export function QuickStatBar({ stats }: { stats: QuickStatProps[] }) {
  const colors = {
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    yellow: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  };

  return (
    <div className="flex flex-wrap justify-center gap-1.5 lg:gap-2">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        const color = stat.color || "purple";
        return (
          <div
            key={i}
            className={cn(
              "flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-sm border",
              colors[color]
            )}
          >
            <Icon size={14} />
            <span className="text-[10px] font-mono uppercase tracking-wide">{stat.label}:</span>
            <span className="text-xs font-black text-white">{stat.value}</span>
          </div>
        );
      })}
    </div>
  );
}

export default HubCard;
