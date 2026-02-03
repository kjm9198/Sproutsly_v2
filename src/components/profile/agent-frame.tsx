"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

// ============================================
// DYNAMIC AVATAR FRAME COMPONENT
// Tier 0 (Lv 1-4): Slate border (Cadet)
// Tier 1 (Lv 5-9): Cyan glow (Operator)  
// Tier 2 (Lv 10-14): Amber pulse (Specialist)
// Tier 3 (Lv 15+): Emerald glitch (Elite)
// ============================================

interface AgentFrameProps {
  level: number;
  avatarUrl?: string;
  username?: string;
  size?: "sm" | "md" | "lg";
}

const TIER_CONFIG = {
  0: {
    name: "CADET",
    borderClass: "border-slate-700",
    glowClass: "",
    animationClass: "",
    badgeColor: "bg-slate-700 text-slate-400",
  },
  1: {
    name: "OPERATOR",
    borderClass: "border-cyan-400",
    glowClass: "shadow-[0_0_20px_rgba(34,211,238,0.5),0_0_40px_rgba(34,211,238,0.2)]",
    animationClass: "",
    badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  },
  2: {
    name: "SPECIALIST",
    borderClass: "border-amber-400",
    glowClass: "shadow-[0_0_25px_rgba(251,191,36,0.5),0_0_50px_rgba(251,191,36,0.2)]",
    animationClass: "animate-pulse",
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  },
  3: {
    name: "ELITE",
    borderClass: "border-emerald-400",
    glowClass: "shadow-[0_0_30px_rgba(52,211,153,0.6),0_0_60px_rgba(52,211,153,0.3)]",
    animationClass: "agent-frame-glitch",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  },
};

const SIZE_CONFIG = {
  sm: { container: "w-16 h-16", border: "border-2", text: "text-lg", badge: "text-[8px] px-1.5 py-0.5" },
  md: { container: "w-24 h-24", border: "border-3", text: "text-2xl", badge: "text-[9px] px-2 py-0.5" },
  lg: { container: "w-32 h-32", border: "border-4", text: "text-3xl", badge: "text-[10px] px-2 py-1" },
};

export function AgentFrame({ level, avatarUrl, username, size = "lg" }: AgentFrameProps) {
  const tier = Math.min(3, Math.floor(level / 5)) as 0 | 1 | 2 | 3;
  const config = TIER_CONFIG[tier];
  const sizeConfig = SIZE_CONFIG[size];

  return (
    <div className="relative inline-flex flex-col items-center">
      {/* Main Avatar Container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`
          relative ${sizeConfig.container} rounded-lg overflow-hidden
          ${sizeConfig.border} ${config.borderClass} ${config.glowClass} ${config.animationClass}
          bg-slate-900/80 backdrop-blur-sm
        `}
      >
        {/* Inner Frame Lines (Cyberpunk corners) */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top-left corner */}
          <div className={`absolute top-0 left-0 w-3 h-[2px] ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
          <div className={`absolute top-0 left-0 w-[2px] h-3 ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
          {/* Top-right corner */}
          <div className={`absolute top-0 right-0 w-3 h-[2px] ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
          <div className={`absolute top-0 right-0 w-[2px] h-3 ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
          {/* Bottom-left corner */}
          <div className={`absolute bottom-0 left-0 w-3 h-[2px] ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
          <div className={`absolute bottom-0 left-0 w-[2px] h-3 ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
          {/* Bottom-right corner */}
          <div className={`absolute bottom-0 right-0 w-3 h-[2px] ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
          <div className={`absolute bottom-0 right-0 w-[2px] h-3 ${tier >= 1 ? 'bg-current' : 'bg-slate-700'}`} style={{ color: tier === 3 ? '#34d399' : tier === 2 ? '#fbbf24' : tier === 1 ? '#22d3ee' : '#475569' }} />
        </div>

        {/* Avatar Content */}
        <div className="w-full h-full flex items-center justify-center">
          {avatarUrl ? (
            <img src={avatarUrl} alt={username || "Agent"} className="w-full h-full object-cover" />
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-slate-800">
              <span className={`font-black text-white ${sizeConfig.text}`}>
                {username?.slice(0, 2).toUpperCase() || "AG"}
              </span>
            </div>
          )}
        </div>

        {/* Scan Line Effect for Elite */}
        {tier === 3 && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent animate-scan-line" />
          </div>
        )}
      </motion.div>

      {/* Tier Badge */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={`
          mt-2 ${sizeConfig.badge} font-mono font-bold uppercase tracking-[0.15em]
          border rounded-sm ${config.badgeColor}
          flex items-center gap-1
        `}
      >
        <Shield size={size === "sm" ? 8 : size === "md" ? 10 : 12} />
        {config.name}
      </motion.div>

      {/* Level indicator */}
      <span className="text-[10px] font-mono text-slate-500 mt-1">LV.{level}</span>
    </div>
  );
}

export default AgentFrame;
