"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Terminal, Bug, Cpu, FlaskConical } from "lucide-react";
import { useEffect, useRef } from "react";

// ============================================
// PLAYGROUND CONSTRUCT (Architect Stats)
// Shows code/playground activity in odometer style
// ============================================

interface PlaygroundConstructProps {
  linesCompiled: number;
  experimentsCount: number;
  bugsSquashed: number;
  algorithmsCleared: number;
}

// Animated Counter (Odometer effect)
function OdometerCounter({ value, label, icon: Icon, color }: { 
  value: number; 
  label: string; 
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const animation = animate(count, value, { 
      duration: 2,
      ease: "easeOut",
    });
    
    const unsubscribe = rounded.on("change", (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = latest.toLocaleString();
      }
    });

    return () => {
      animation.stop();
      unsubscribe();
    };
  }, [value, count, rounded]);

  const colorClasses: Record<string, string> = {
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  };

  const iconColorClasses: Record<string, string> = {
    purple: "text-purple-400",
    cyan: "text-cyan-400",
    emerald: "text-emerald-400",
    orange: "text-orange-400",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-3 border rounded-sm ${colorClasses[color]}`}
    >
      <div className="flex items-center gap-2 mb-2">
        <Icon size={14} className={iconColorClasses[color]} />
        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span ref={displayRef} className="text-2xl font-black text-white font-mono tabular-nums">0</span>
      </div>
    </motion.div>
  );
}

// Visual Code Block Indicator
function CodeBlockVisual({ progress }: { progress: number }) {
  const blocks = 10;
  const filled = Math.floor((progress / 100) * blocks);

  return (
    <div className="flex gap-1">
      {Array.from({ length: blocks }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.05 }}
          className={`w-2 h-6 rounded-sm origin-bottom ${
            i < filled 
              ? 'bg-gradient-to-t from-purple-600 to-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.4)]' 
              : 'bg-slate-800'
          }`}
        />
      ))}
    </div>
  );
}

export function PlaygroundConstruct({
  linesCompiled,
  experimentsCount,
  bugsSquashed,
  algorithmsCleared,
}: PlaygroundConstructProps) {
  // Calculate progress (arbitrary max of 1000 lines for visual)
  const codeProgress = Math.min(100, (linesCompiled / 1000) * 100);

  return (
    <div className="bg-slate-900/50 border border-white/5 rounded-sm backdrop-blur-xl p-5 h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-none bg-cyan-500 animate-pulse" />
        <span className="text-[10px] font-mono text-cyan-400 tracking-[0.2em] uppercase">
          CONSTRUCT ARCHITECT
        </span>
      </div>

      {/* Main Counter (Lines of Code) */}
      <div className="bg-slate-800/50 border border-cyan-500/10 rounded-sm p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Terminal size={16} className="text-cyan-400" />
            <span className="text-[10px] font-mono text-slate-500 uppercase">LINES COMPILED</span>
          </div>
          <span className="text-[10px] font-mono text-cyan-400">{Math.round(codeProgress)}%</span>
        </div>
        
        {/* Big Counter Display */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-2"
        >
          <span className="text-4xl font-black text-white font-mono tabular-nums tracking-tight">
            {linesCompiled.toLocaleString()}
          </span>
          <span className="text-lg text-slate-600 ml-2">LOC</span>
        </motion.div>

        {/* Visual Progress */}
        <div className="flex items-center justify-center mt-3">
          <CodeBlockVisual progress={codeProgress} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <OdometerCounter 
          value={experimentsCount} 
          label="EXPERIMENTS" 
          icon={FlaskConical}
          color="purple"
        />
        <OdometerCounter 
          value={bugsSquashed} 
          label="BUGS SQUASHED" 
          icon={Bug}
          color="emerald"
        />
      </div>

      {/* Algorithms Badge */}
      <div className="mt-4 pt-3 border-t border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-orange-400" />
            <span className="text-[9px] font-mono text-slate-500 uppercase">ALGORITHMS MASTERED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-black text-orange-400">{algorithmsCleared}</span>
            <span className="text-[10px] font-mono text-slate-600">/37</span>
          </div>
        </div>
        {/* Mini progress bar */}
        <div className="h-1 bg-slate-800 rounded-sm mt-2 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(algorithmsCleared / 37) * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-orange-600 to-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
          />
        </div>
      </div>
    </div>
  );
}

export default PlaygroundConstruct;
