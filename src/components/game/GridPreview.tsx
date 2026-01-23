"use client";

import React from "react";
import { motion } from "framer-motion";
import { LEVEL_CONFIGS, LevelConfig } from "./CommandCenter";
import { SproutEIcon } from "./SproutEIcon";

interface GridPreviewProps {
  levelId?: string;
  config?: LevelConfig;
}

export default function GridPreview({ levelId, config: propConfig }: GridPreviewProps) {
  const config = propConfig || (levelId ? LEVEL_CONFIGS[levelId] : LEVEL_CONFIGS["a-1"]) || LEVEL_CONFIGS["a-1"];
  
  const { 
    gridWidth, 
    gridHeight, 
    start, 
    target, 
    hazards = [], 
    walls = [], 
    stars = [], 
    boss, 
    sword 
  } = config;

  return (
    <div 
      className="relative w-full max-w-[400px] bg-transparent overflow-hidden"
      style={{ aspectRatio: `${gridWidth} / ${gridHeight}` }}
    >
      <div 
        className="relative w-full h-full grid gap-1.5 p-2"
        style={{
          gridTemplateColumns: `repeat(${gridWidth}, 1fr)`,
          gridTemplateRows: `repeat(${gridHeight}, 1fr)`,
        }}
      >
        {Array.from({ length: gridWidth * gridHeight }).map((_, i) => {
          const x = i % gridWidth;
          const y = Math.floor(i / gridWidth);
          
          const isStart = x === start.x && y === start.y;
          const isTarget = x === target.x && y === target.y;
          const isHazard = hazards.some(h => h.x === x && h.y === y);
          const isWall = walls.some(w => w.x === x && w.y === y);
          const isStar = stars.some(s => s.x === x && s.y === y);
          const isBoss = boss?.x === x && boss?.y === y;
          const isSword = sword?.x === x && sword?.y === y;

          return (
            <div 
              key={`${x}-${y}`}
              className={`
                relative flex items-center justify-center rounded-lg border border-white/5 transition-all
                ${isWall ? "bg-slate-800/80" : "bg-slate-900/40"}
              `}
              style={{
                background: isWall ? "rgba(30, 41, 59, 0.8)" : "rgba(15, 23, 42, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                borderRadius: "8px"
              }}
            >
              {isStart && (
                <motion.div 
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 scale-110"
                >
                   <SproutEIcon size="sm" direction={start.dir} />
                </motion.div>
              )}
              {isTarget && (
                <div className="relative flex items-center justify-center w-full h-full">
                  <div className="relative flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full border-2 border-emerald-500/40" />
                    <div className="absolute w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_15px_#10b981]" />
                    <div className="sonar-pulse bg-emerald-500/30 absolute inset-0 rounded-full scale-[2]" />
                  </div>
                </div>
              )}
              {isHazard && (
                <div className="w-6 h-6 rounded-full bg-red-600 shadow-[0_0_20px_#ef4444] animate-pulse" />
              )}
              {isWall && (
                <div className="relative flex items-center justify-center">
                   <div className="w-2.5 h-2.5 bg-red-500 rounded-full shadow-[0_0_10px_#ef4444]" />
                   <div className="absolute w-[3px] h-8 bg-red-500 shadow-[0_0_12px_red]" />
                </div>
              )}
              {isStar && (
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], rotate: [45, 225, 405] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-5 h-5 border-2 border-sky-400 rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.3)]"
                >
                  <div className="w-1.5 h-1.5 bg-sky-400 blur-[1px]" />
                </motion.div>
              )}
              {isSword && (
                <img src="/sword.png" alt="Sword" className="w-6 h-6 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]" />
              )}
              {isBoss && (
                <div className="z-20 filter hue-rotate-[140deg] saturate-[2] drop-shadow-[0_0_15px_red] scale-110">
                  <SproutEIcon size="sm" direction="S" />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="absolute top-4 left-4 flex items-center gap-2 opacity-50">
        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
        <span className="text-[10px] font-mono text-indigo-400 tracking-tighter uppercase">Sector Node Scan // Active</span>
      </div>
      <div className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-500 opacity-50">
        TACTICAL_GRID: {gridWidth}x{gridHeight}
      </div>
    </div>
  );
}