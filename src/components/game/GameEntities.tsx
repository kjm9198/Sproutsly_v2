"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface GameEntityProps {
  active?: boolean;
  error?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg" | "full";
}

export const HazardBlock = ({ active = true, error = false, className, size = "full" }: GameEntityProps) => {
  const isScanning = active && !error;
  
  return (
    <div className={cn(
      "relative transition-all duration-700 overflow-hidden",
      size === "full" ? "absolute inset-0" : 
      size === "sm" ? "w-8 h-8" : 
      size === "md" ? "w-12 h-12" : "w-16 h-16",
      className
    )}>
      {/* Volumetric Red / Cyan Container */}
      <div className={cn(
          "absolute inset-0 border-2 transition-all duration-700",
          error ? "border-red-500 bg-red-950/60 shadow-[0_0_40px_rgba(239,68,68,0.4)]" :
          active ? "border-cyan-500/40 bg-cyan-500/10 backdrop-blur-sm shadow-[0_0_30px_rgba(34,211,238,0.2)]" :
          "border-red-600 bg-red-900/40 shadow-[inner_0_0_60px_rgba(220,38,38,0.3)]"
      )}>
          {/* Hexagonal Grid Overlay when active/solved */}
          {active && !error && (
              <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='35' viewBox='0 0 20 35' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 17.32L10 23.09L20 17.32V5.77L10 0L0 5.77V17.32Z' fill='%2306b6d4' /%3E%3C/svg%3E")`,
                  backgroundSize: '15px 26px',
              }} />
          )}

          {/* SCANNER TEXT OVERLAY (Level 3 specific feature) */}
          <AnimatePresence>
            {isScanning && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center z-20"
              >
                <div className="flex flex-col items-center gap-2">
                  <motion.div 
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-[10px] font-mono font-black text-cyan-400 tracking-[0.4em] uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  >
                    SCANNING...
                  </motion.div>
                  <motion.div 
                    animate={{ width: ["0%", "100%", "0%"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-px bg-cyan-400/50 shadow-[0_0_5px_#22d3ee]" 
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Glitch / Flow Lines */}
          <motion.div 
              animate={{ 
                  y: ["-100%", "500%"],
                  opacity: error ? [0.5, 1, 0.5] : (active ? 0.2 : 0.8)
              }}
              transition={{ duration: error ? 0.3 : 2, repeat: Infinity, ease: "linear" }}
              className={cn(
                  "absolute top-0 left-0 right-0 h-[2px] z-10",
                  error ? "bg-red-400 shadow-[0_0_15px_#f87171]" : 
                  active ? "bg-cyan-400 shadow-[0_0_15px_#22d3ee]" : "bg-red-500 shadow-[0_0_15px_#f87171]"
              )}
          />

          {/* Interior Energy Pulse */}
          <motion.div 
              animate={error ? { 
                  opacity: [0.1, 0.3, 0.1],
                  scale: [0.95, 1.05, 0.95]
              } : {}}
              transition={{ duration: 0.5, repeat: Infinity }}
              className={cn(
                  "absolute inset-4 rounded-sm transition-colors duration-700",
                  error ? "bg-red-500/20 blur-xl" : (active ? "bg-cyan-500/5 blur-md" : "bg-red-600/10 blur-xl")
              )}
          />
      </div>
    </div>
  );
};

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
  const configs = {
    sm: { height: 40, width: 8, guard: 24, hiltH: 14, hiltW: 4 },
    md: { height: 80, width: 12, guard: 36, hiltH: 22, hiltW: 8 },
    lg: { height: 140, width: 16, guard: 48, hiltH: 30, hiltW: 10 },
    full: { height: 220, width: 22, guard: 60, hiltH: 40, hiltW: 12 },
  };

  const config = configs[size];
  const targetHeight = error ? config.height * 0.4 : (active ? config.height : config.height * 0.4);

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      <motion.div 
        animate={{ height: targetHeight }}
        className="relative flex flex-col items-center justify-end overflow-visible"
        style={{ width: config.width }}
      >
        <svg 
            width={config.width} 
            height="100%" 
            viewBox={`0 0 ${config.width} 100`} 
            preserveAspectRatio="none"
            className="overflow-visible"
        >
            <defs>
                <filter id="bladeGlow" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>
            {/* Outer Glow */}
            <motion.path 
                d={`M${config.width/2} 0 L${config.width} 100 L0 100 Z`}
                animate={{ 
                    fill: error ? "#ef4444" : (active ? "#22d3ee" : "#334155"),
                    opacity: active || error ? 0.6 : 0.2
                }}
                style={{ filter: "url(#bladeGlow)" }}
            />
            {/* Dark Metal Core */}
            <path 
                d={`M${config.width/2} 4 L${config.width - 2} 100 L2 100 Z`}
                fill="#0f172a"
            />
            {/* Internal Energy Line */}
            {(active || error) && (
                <motion.line 
                    x1={config.width/2} y1="10" x2={config.width/2} y2="100"
                    stroke={error ? "#f87171" : "#22d3ee"}
                    strokeWidth="1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            )}
        </svg>
      </motion.div>

      {/* Industrial T-Guard */}
      <div 
        style={{ width: config.guard, height: config.guard / 5 }}
        className={cn(
            "bg-[#1e293b] border-x-4 rounded-sm -mt-1 relative z-30 transition-all duration-500",
            active ? "border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]" : 
            error ? "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]" : "border-slate-800"
        )}
      >
        {/* Detail center link */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className={cn("w-2 h-full", active ? "bg-cyan-500/20" : "bg-slate-700")} />
        </div>
      </div>

      {/* Handle / Hilt */}
      <div 
        style={{ width: config.hiltW, height: config.hiltH }}
        className="bg-slate-900 border-x border-slate-700 relative"
      >
        {/* Wrap texture */}
        <div className="absolute inset-x-0 inset-y-1 opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#475569_2px,#475569_3px)] shadow-inner" />
      </div>

      {/* Heavy Pommel */}
      <div 
        style={{ width: config.hiltW * 1.5, height: config.hiltW / 2 }}
        className="bg-slate-800 border border-slate-700 rounded-sm"
      />

      {/* Trailing Energy Dissipation (Substantial Centered Effect) */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
        {(active || error) && (
            [...Array(3)].map((_, i) => (
                <motion.div 
                    key={i}
                    animate={{ 
                        opacity: [0, 0.4, 0], 
                        scale: [0.5, 1.5, 0.5],
                        y: [-20, 60]
                    }}
                    transition={{ 
                        duration: error ? 0.3 : 2, 
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeOut"
                    }}
                    className={cn(
                        "absolute w-4 h-4 blur-md rounded-full",
                        error ? "bg-red-500" : "bg-cyan-400"
                    )}
                />
            ))
        )}
      </div>
    </div>
  );
};

