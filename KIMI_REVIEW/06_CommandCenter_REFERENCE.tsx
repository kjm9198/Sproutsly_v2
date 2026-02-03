// FILE: src/components/game/CommandCenter.tsx
// STATUS: REFERENCE EXAMPLE - Shows proper terminal aesthetic
// LINES: 886 total (showing key design patterns)

"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { 
  Activity, Terminal, Code, Target, Shield,
  Cpu, Server, Zap, CheckCircle, type LucideIcon
} from "lucide-react";

// LEVEL CONFIGURATION - Note SECTOR naming not "Level 1"
const LEVEL_CONFIGS: Record<string, LevelConfig> = {
  "a-1": {
    gridWidth: 3,
    gridHeight: 3,
    start: { x: 0, y: 1, dir: "E" },
    target: { x: 2, y: 1 },
    hazards: [],
    allowedCommands: ["move_forward"],
    starterCode: `# TODO: Reach the flag\nmove_forward()\n`,
  },
  "a-2": {
    gridWidth: 5,
    gridHeight: 3,
    start: { x: 0, y: 1, dir: "E" },
    target: { x: 4, y: 1 },
    hazards: [],
    stars: [{ x: 3, y: 1 }],
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# TODO: Reach the flag\nmove_forward()\n`,
  },
};

export default function CommandCenter({ levelId, onLifeLoss }: CommandCenterProps) {
  // Terminal-style header with cyan accents
  return (
    <div className="h-full w-full flex flex-col bg-slate-950 relative overflow-hidden">
      {/* Terminal grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />
      
      {/* Scanline effect */}
      <div className="scanlines absolute inset-0 pointer-events-none" />

      {/* TOP STATUS BAR - Note cyan-400 accents */}
      <div className="relative z-20 flex items-center justify-between px-6 py-4 bg-slate-950/95 border-b border-cyan-400/20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]" />
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.2em] font-black">
              SECTOR ALPHA // LEVEL {levelNumber}
            </span>
          </div>
        </div>

        {/* System stats with terminal styling */}
        <div className="flex items-center gap-6">
          <StatusIndicator icon={Activity} label="CPU" value="94%" color="cyan" />
          <StatusIndicator icon={Zap} label="PWR" value="HIGH" color="emerald" />
          <StatusIndicator icon={Shield} label="SYS" value="OK" color="cyan" />
        </div>
      </div>

      {/* MAIN GRID - Note emerald-400 for success */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="grid gap-1 p-6 bg-slate-900/50 border border-cyan-400/20 rounded-sm backdrop-blur-md glow-cyan">
          {/* Grid cells with terminal coloring */}
          {Array.from({ length: gridHeight }).map((_, y) =>
            Array.from({ length: gridWidth }).map((_, x) => {
              const isTarget = x === target.x && y === target.y;
              const isHazard = hazards.some(h => h.x === x && h.y === y);
              const isRobot = x === robot.x && y === robot.y;
              
              return (
                <motion.div
                  key={`${x}-${y}`}
                  className={`w-16 h-16 border flex items-center justify-center relative ${
                    isHazard 
                      ? 'bg-red-950/30 border-red-500/50' 
                      : isTarget 
                      ? 'bg-emerald-950/30 border-emerald-500/50 glow-emerald' 
                      : 'bg-slate-900/30 border-slate-700/30'
                  }`}
                >
                  {isTarget && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="text-emerald-400 text-2xl"
                    >
                      🎯
                    </motion.div>
                  )}
                  {isHazard && (
                    <span className="text-red-500 text-xl">⚠️</span>
                  )}
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* TERMINAL LOG - Note uppercase tracking */}
      <div className="relative z-10 bg-slate-950/95 border-t border-cyan-400/20 p-4 h-48 overflow-hidden">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800">
          <Terminal size={14} className="text-cyan-400" />
          <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-[0.3em]">
            SYSTEM LOG // EXECUTION TRACE
          </span>
        </div>
        
        <div className="space-y-1 text-[10px] font-mono h-32 overflow-y-auto">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`flex items-center gap-2 ${
                log.type === "success" 
                  ? "text-emerald-400" 
                  : log.type === "error" 
                  ? "text-red-400" 
                  : "text-slate-500"
              }`}
            >
              <span className="opacity-50">[{log.timestamp}]</span>
              <span>{log.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Helper component - Status indicator with icons
function StatusIndicator({ 
  icon: Icon, 
  label, 
  value, 
  color = "cyan" 
}: { 
  icon: LucideIcon; 
  label: string; 
  value: string; 
  color?: "cyan" | "emerald" | "red";
}) {
  const colorClasses = {
    cyan: "text-cyan-400",
    emerald: "text-emerald-400",
    red: "text-red-400"
  };

  return (
    <div className="flex items-center gap-2">
      <Icon size={12} className={colorClasses[color]} />
      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
        {label}
      </span>
      <span className={`text-[9px] font-mono uppercase tracking-wider font-black ${colorClasses[color]}`}>
        {value}
      </span>
    </div>
  );
}

/* 
KEY DESIGN PATTERNS TO FOLLOW:
- Use cyan-400 (#22d3ee) for primary accents
- Use emerald-400 (#34d399) for success states
- Use red-500 (#ef4444) for errors/hazards
- JetBrains Mono font
- Uppercase text with tracking-[0.2em] or tracking-widest
- "SECTOR ALPHA" not "Level 1"
- Glow effects on interactive elements (.glow-cyan, .glow-emerald)
- Terminal grid backgrounds
- Scanline effects
- Border colors: cyan-400/20 for primary, slate-700/30 for neutral
*/
