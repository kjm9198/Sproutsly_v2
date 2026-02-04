"use client";

import { motion } from "framer-motion";
import { Zap, Target, Activity, TrendingUp } from "lucide-react";

// ============================================
// TYPEWRITER TELEMETRY (Synaptic Telemetry)
// Shows typing stats in a cyberpunk HUD style
// ============================================

interface TypewriterTelemetryProps {
  bestWpm: number;
  averageWpm: number;
  averageAccuracy: number;
  totalTests: number;
  totalCharsTyped: number;
  recentHistory?: { wpm: number; accuracy: number; _creationTime: number }[];
}

// Generate activity heatmap data (last 30 days)
function generateHeatmapData(history: { _creationTime: number }[] = []) {
  const now = Date.now();
  const days: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[] = [];
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000);
    const dateStr = date.toISOString().split('T')[0];
    const dayStart = new Date(dateStr).getTime();
    const dayEnd = dayStart + 24 * 60 * 60 * 1000;
    
    const count = history.filter(h => h._creationTime >= dayStart && h._creationTime < dayEnd).length;
    const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 10 ? 3 : 4;
    
    days.push({ date: dateStr, count, level: level as 0 | 1 | 2 | 3 | 4 });
  }
  
  return days;
}

// Circular Progress Ring
function AccuracyRing({ value, size = 80 }: { value: number; size?: number }) {
  const circumference = 2 * Math.PI * 35;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  const isHigh = value >= 95;
  
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="35" fill="none" stroke="rgb(30, 41, 59)" strokeWidth="6" />
        <motion.circle
          cx="40" cy="40" r="35" fill="none"
          stroke={isHigh ? "rgb(52, 211, 153)" : "rgb(168, 85, 247)"}
          strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-lg font-black ${isHigh ? 'text-emerald-400' : 'text-purple-400'}`}>{value}%</span>
        <span className="text-[8px] font-mono text-slate-500 uppercase">ACC</span>
      </div>
    </div>
  );
}

// Activity Heatmap (GitHub style)
function ActivityHeatmap({ data }: { data: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[] }) {
  const levelColors = {
    0: "bg-slate-800/50",
    1: "bg-emerald-900/60",
    2: "bg-emerald-700/70",
    3: "bg-emerald-500/80",
    4: "bg-emerald-400",
  };

  // Split into weeks (columns of 7)
  const weeks: typeof data[] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-[3px]">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day, di) => (
              <motion.div
                key={day.date}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: (wi * 7 + di) * 0.01 }}
                className={`w-3 h-3 rounded-sm ${levelColors[day.level]} ${day.level > 0 ? 'shadow-[0_0_4px_rgba(52,211,153,0.3)]' : ''}`}
                title={`${day.date}: ${day.count} sessions`}
              />
            ))}
          </div>
        ))}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-end gap-1 mt-2">
        <span className="text-[8px] font-mono text-slate-600 mr-1">Less</span>
        {[0, 1, 2, 3, 4].map(level => (
          <div key={level} className={`w-2.5 h-2.5 rounded-sm ${levelColors[level as 0 | 1 | 2 | 3 | 4]}`} />
        ))}
        <span className="text-[8px] font-mono text-slate-600 ml-1">More</span>
      </div>
    </div>
  );
}

export function TypewriterTelemetry({
  bestWpm,
  averageWpm,
  averageAccuracy,
  totalTests,
  totalCharsTyped,
  recentHistory = [],
}: TypewriterTelemetryProps) {
  const heatmapData = generateHeatmapData(recentHistory);
  const totalSessions = heatmapData.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="bg-slate-900/50 border border-white/5 rounded-sm backdrop-blur-xl p-5 h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-none bg-purple-500 animate-pulse" />
        <span className="text-[10px] font-mono text-purple-400 tracking-[0.2em] uppercase">
          SYNAPTIC TELEMETRY
        </span>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {/* Burst Speed */}
        <div className="bg-slate-800/50 p-3 border border-white/5 rounded-sm">
          <div className="flex items-center gap-1 mb-1">
            <Zap size={12} className="text-yellow-400" />
            <span className="text-[8px] font-mono text-slate-500 uppercase">BURST</span>
          </div>
          <p className="text-2xl font-black text-white">{bestWpm}</p>
          <p className="text-[9px] font-mono text-slate-600">PEAK WPM</p>
        </div>

        {/* Average Speed */}
        <div className="bg-slate-800/50 p-3 border border-white/5 rounded-sm">
          <div className="flex items-center gap-1 mb-1">
            <Activity size={12} className="text-cyan-400" />
            <span className="text-[8px] font-mono text-slate-500 uppercase">AVG</span>
          </div>
          <p className="text-2xl font-black text-white">{averageWpm}</p>
          <p className="text-[9px] font-mono text-slate-600">SPEED</p>
        </div>

        {/* Stability Ring */}
        <div className="flex items-center justify-center">
          <AccuracyRing value={averageAccuracy} size={70} />
        </div>
      </div>

      {/* Activity Matrix */}
      <div className="border-t border-white/5 pt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Target size={12} className="text-emerald-400" />
            <span className="text-[9px] font-mono text-slate-500 uppercase">ACTIVITY MATRIX</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-400">{totalSessions} sessions</span>
        </div>
        <ActivityHeatmap data={heatmapData} />
      </div>

      {/* Bottom Stats */}
      <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/5">
        <div className="text-center">
          <p className="text-lg font-black text-white">{totalTests}</p>
          <p className="text-[8px] font-mono text-slate-600 uppercase">TESTS</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-black text-white">{Math.round(totalCharsTyped / 1000)}k</p>
          <p className="text-[8px] font-mono text-slate-600 uppercase">CHARS</p>
        </div>
        <div className="flex items-center gap-1 text-emerald-400">
          <TrendingUp size={14} />
          <span className="text-xs font-bold">+{Math.round(averageWpm * 0.1)}</span>
        </div>
      </div>
    </div>
  );
}

export default TypewriterTelemetry;
