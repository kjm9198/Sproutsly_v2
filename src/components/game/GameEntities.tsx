"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GameEntityProps {
  active?: boolean;
  error?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg" | "full";
}

export const HazardBlock = ({ active = true, error = false, className, size = "full" }: GameEntityProps) => (
  <div className={cn(
    "relative transition-all duration-500 overflow-hidden",
    size === "full" ? "absolute inset-0" : 
    size === "sm" ? "w-8 h-8" : 
    size === "md" ? "w-12 h-12" : "w-16 h-16",
    "border-2",
    error ? "opacity-20 border-red-900/50 bg-red-950/20" :
    active ? "opacity-100 border-red-500 bg-red-600/40 shadow-[0_0_60px_rgba(239,68,68,0.4)]" :
    "opacity-100 border-white/5 bg-white/[0.02]",
    className
  )}>
    <motion.div 
      initial={false}
      animate={{ 
          top: ["-10%", "110%"],
          opacity: error ? 0.1 : (active ? 1 : 0.3)
      }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      className="absolute left-0 right-0 h-[3px] bg-red-500 shadow-[0_0_15px_#f87171] z-10"
    />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.1)_1px,transparent_1px)] bg-[length:15px_15px]" />
  </div>
);

export const PassableWall = ({ active = true, error = false, className, size = "full" }: GameEntityProps) => (
  <div className={cn(
    "relative transition-all duration-500 overflow-hidden",
    size === "full" ? "absolute inset-0" : 
    size === "sm" ? "w-8 h-8" : 
    size === "md" ? "w-12 h-12" : "w-16 h-16",
    "border-2 border-dashed border-cyan-500/20",
    error ? "opacity-20 border-blue-900/50 bg-blue-950/20" :
    active ? "opacity-100 bg-cyan-950/20 shadow-[inner_0_0_30px_rgba(6,182,212,0.1)]" :
    "opacity-100 border-white/5 bg-white/[0.02]",
    className
  )}>
    {/* Hexagonal Honeycomb Pattern Mask */}
    <div className="absolute inset-0 opacity-10" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='35' viewBox='0 0 20 35' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 17.32L10 23.09L20 17.32V5.77L10 0L0 5.77V17.32Z' fill='%2306b6d4' fill-opacity='0.4'/%3E%3C/svg%3E")`,
      backgroundSize: '15px 26px',
    }} />
    
    <motion.div 
      initial={false}
      animate={{ 
          top: ["-10%", "110%"],
          opacity: error ? 0.1 : (active ? 0.8 : 0.2)
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      className="absolute left-0 right-0 h-[1.5px] bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-10"
    />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.1)_1px,transparent_1px)] bg-[length:15px_15px]" />
  </div>
);

export const SleekPhaseBlade = ({ active = true, error = false, className, size = "md" }: GameEntityProps) => {
  const heights = {
    sm: { active: 40, inactive: 25, error: 5 },
    md: { active: 80, inactive: 50, error: 8 },
    lg: { active: 140, inactive: 90, error: 10 },
    full: { active: 200, inactive: 120, error: 10 },
  };

  const scale = size === "sm" ? 0.4 : size === "md" ? 0.6 : size === "lg" ? 0.8 : 1;

  return (
    <div className={cn("relative flex flex-col items-center", className)} style={{ transform: `scale(${scale})` }}>
      {/* The Heroic Phase-Claymore Blade */}
      <motion.div 
          initial={false}
          animate={{ 
              height: error ? heights[size].error : (active ? heights[size].active : heights[size].inactive),
              opacity: error ? 0.05 : 1,
          }}
          className="relative transition-all duration-700 flex justify-center"
      >
          {/* Tapered Blade Silhouette (12px base to 4px tip) */}
          <div className="relative w-[12px] h-full overflow-hidden" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}>
             {/* Physical Dark Metal Core (#1e293b) */}
             <div className="absolute inset-x-[2px] inset-y-0 bg-[#1e293b] z-10" />
             
             {/* Glowing White Edges */}
             <div className={cn(
               "absolute inset-0 bg-white transition-all duration-500",
               active ? "shadow-[0_0_20px_#ffffff,0_0_40px_#ffffff]" : "opacity-30"
             )} />

             {/* Shimmering Texture */}
             <motion.div 
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-slate-100/20 to-transparent z-20"
             />
          </div>

          {/* Blade Point (Physical Tip) */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#1e293b] rotate-45 z-0" />
      </motion.div>
      
      {/* Heavy Industrial T-Guard */}
      <div className={cn(
          "w-[36px] h-[10px] bg-slate-800 border-x-4 border-slate-700 rounded-sm mt-[-2px] relative z-30 transition-all shadow-2xl",
          active ? "border-slate-400 shadow-[0_0_20px_rgba(255,255,255,0.2)]" : "border-slate-900"
      )}>
          {/* Detailed Handle with Wrap */}
          <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[8px] h-[22px] bg-slate-900 border-x border-slate-800">
             <div className="w-full h-full opacity-40 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#475569_2px,#475569_3px)] shadow-inner" />
          </div>
          {/* Heavy Pommel */}
          <div className="absolute top-[32px] left-1/2 -translate-x-1/2 w-[12px] h-[6px] bg-slate-800 rounded-sm border border-slate-700 shadow-lg" />
      </div>

      {/* Trailing Energy Dissipation */}
      {active && (
        <motion.div 
          animate={{ 
            opacity: [0, 0.4, 0], 
            scale: [0.5, 1.5, 0.5],
            y: [-10, 40]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 w-3 h-3 bg-white/20 blur-[6px] rounded-full"
        />
      )}
    </div>
  );
};

