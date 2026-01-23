"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, ChevronRight, Play, 
  Target, Zap, Shield, Info,
  Terminal, Layout, Cpu
} from "lucide-react";
import { SproutEIcon } from "./SproutEIcon";
import { SECTOR_ALPHA_PHASES } from "@/data/sector-alpha-phases";
import GridPreview from "./GridPreview";

// ============================================
// TYPES & CONSTANTS
// ============================================

interface MissionData {
  id: string; 
  title: string;
  sector: string;
  xp: number;
  difficulty: string;
  optimalMoves?: number;
  levelNumber: number;
}

interface MissionPreviewProps {
  missionData?: MissionData;
  onStart: () => void;
}

const PHASES = [
  { id: 1, title: "Mission Overview", icon: Info, color: "text-blue-400" },
  { id: 2, title: "Tactical Intel", icon: Target, color: "text-purple-400" },
  { id: 3, title: "Command Reference", icon: Terminal, color: "text-emerald-400" },
  { id: 4, title: "Field Preview", icon: Layout, color: "text-sky-400" },
];

const DEFAULT_CONTENT: Record<number, { heading: string; body: string; task?: string }> = {
  1: {
    heading: "Mission Overview",
    body: "Before we can run, we must learn to walk! Every programmer starts with the simplest command possible.",
    task: "Type move_forward() and press Run! The robot will move 1 step to reach the flag.",
  },
  2: {
    heading: "Tactical Intel",
    body: "Your Sprout-E unit is positioned on a 5x5 grid. The objective marker (flag) is located 1 tile ahead.",
    task: "Analyze the grid layout and identify the optimal path to the objective.",
  },
  3: {
    heading: "Command Reference",
    body: "Available commands for this mission:",
    task: "move_forward() - Moves the robot 1 tile in its facing direction.\nturn_left() - Rotates the robot 90° counter-clockwise.\nturn_right() - Rotates the robot 90° clockwise.",
  },
  4: {
    heading: "Field Preview",
    body: "The simulation environment is ready. Your Sprout-E unit awaits your commands. Execute with precision.",
    task: "Press 'INITIATE MISSION' to begin the live simulation.",
  },
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function MissionPreview({ missionData, onStart }: MissionPreviewProps) {
  const [currentPhase, setCurrentPhase] = useState(1);

  // Fallback mission data
  const mission = missionData || {
    id: "a-1",
    title: "BABY STEPS",
    sector: "Single Commands",
    xp: 20,
    difficulty: "BEGINNER",
    optimalMoves: 1,
    levelNumber: 1
  };

  // Dynamic phase lookup
  const levelPhases = SECTOR_ALPHA_PHASES[mission.id] || DEFAULT_CONTENT;
  const currentContent = levelPhases[currentPhase];

  const nextPhase = () => setCurrentPhase((prev) => Math.min(prev + 1, 4));
  const prevPhase = () => setCurrentPhase((prev) => Math.max(prev - 1, 1));

  // Render tactical grid details
  const renderTacticalTable = (tactical: any) => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
      {Object.entries(tactical).map(([key, value]) => (
        <div key={key} className="p-3 bg-white/5 border border-white/5 rounded-sm">
          <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">{key.replace('_', ' ')}</p>
          <p className="text-sm font-mono font-bold text-indigo-400">{value as string}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative h-screen w-full bg-[#020617] text-slate-100 flex flex-col font-sans overflow-hidden">
      
      {/* ============================================
          1. TOP STATUS BAR (High Impact Stats)
         ============================================ */}
      <div className="h-20 border-b border-white/10 flex items-center justify-between px-10 bg-black/40 backdrop-blur-md shrink-0 relative z-20">
        <div className="flex items-center gap-6">
          <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/30 rounded-sm">
             <SproutEIcon size="xs" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <h1 className="text-xs font-black tracking-[0.3em] text-emerald-500 uppercase">Mission Node {mission.levelNumber} Intel</h1>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white uppercase italic">{mission.title}</h2>
          </div>
        </div>
        
        <div className="flex gap-10">
            <StatItem label="XP REWARD" value={mission.xp.toString()} icon={Zap} color="text-sky-400" />
            <StatItem label="DIFFICULTY" value={mission.difficulty} icon={Shield} color="text-emerald-400" />
            <div className="h-10 w-px bg-white/10" />
            <div className="flex flex-col items-end justify-center">
              <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">Target Efficiency</p>
              <p className="text-base font-mono font-black text-white">{mission.optimalMoves || '??'} MOVES</p>
            </div>
        </div>
      </div>

      {/* ============================================
          2. MAIN BENTO GRID CONTENT
         ============================================ */}
      <div className="flex-1 grid grid-cols-12 gap-px bg-white/5 overflow-hidden relative z-10">
        
        {/* LEFT: MISSION NAVIGATION (Col 1-3) */}
        <div className="col-span-3 bg-[#020617] border-r border-white/10 flex flex-col p-8 space-y-4">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5" /> Mission Sequence
          </h3>
          
          <div className="space-y-3">
            {PHASES.map((phase) => (
              <button
                key={phase.id}
                onClick={() => setCurrentPhase(phase.id)}
                className={`w-full group relative flex items-center gap-5 p-5 transition-all duration-300 border ${
                  currentPhase === phase.id 
                    ? "bg-indigo-600/10 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.05)]" 
                    : "bg-black/20 border-transparent hover:border-white/10 hover:bg-white/5"
                }`}
              >
                {currentPhase === phase.id && (
                  <motion.div layoutId="activePhaseMarker" className="absolute left-0 w-1 h-full bg-indigo-500" />
                )}
                <div className={`w-10 h-10 flex items-center justify-center rounded-sm ${currentPhase === phase.id ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-900 text-slate-600'}`}>
                  <phase.icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className={`text-xs font-black uppercase tracking-widest mb-0.5 ${currentPhase === phase.id ? "text-indigo-400/60" : "text-slate-700"}`}>
                    Step 0{phase.id}
                  </p>
                  <p className={`text-lg font-black uppercase tracking-tight ${currentPhase === phase.id ? "text-white" : "text-slate-500"}`}>
                    {phase.title}
                  </p>
                </div>
                
                {phase.id < currentPhase && (
                  <div className="ml-auto w-5 h-5 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="mt-auto p-5 bg-indigo-950/20 border border-indigo-500/20 flex items-start gap-4">
             <SproutEIcon size="sm" isThinking={false} />
             <p className="text-xs leading-relaxed text-indigo-300 font-mono">
               <span className="text-indigo-500 font-black uppercase">Core Sync:</span> Review tactical targets before initiation.
             </p>
          </div>
        </div>

        {/* RIGHT: MAIN INTEL AREA (Col 4-12) */}
        <div className="col-span-9 bg-[#020617] relative overflow-hidden flex flex-col">
          {/* Subtle Background Elements */}
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhase}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 p-16 flex-1 grid grid-cols-12 gap-12"
            >
              {/* LEFT: INTEL (60%) */}
              <div className="col-span-7 flex flex-col h-full">
                {/* Phase Header */}
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-14 h-14 border border-white/10 bg-white/5 flex items-center justify-center text-4xl font-black italic text-white/5 select-none font-mono group-hover:bg-indigo-500/10 transition-colors">
                    0{currentPhase}
                  </div>
                  <div>
                    <div className="h-px w-12 bg-indigo-500/30 mb-2" />
                    <h3 className="text-5xl lg:text-7xl font-black tracking-tighter uppercase italic leading-none text-white whitespace-nowrap">
                      {currentContent.heading}
                    </h3>
                  </div>
                </div>

                {/* Phase Body */}
                <div className="flex-1">
                  <p className="text-xl lg:text-2xl text-slate-400 leading-relaxed mb-10 font-medium">
                    {currentContent.body}
                  </p>
                  
                  {currentContent.tactical && renderTacticalTable(currentContent.tactical)}

                  {currentContent.task && (
                    <div className="mt-10 p-8 bg-indigo-500/5 border border-indigo-500/20 relative group">
                      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <Terminal className="w-20 h-20 text-indigo-500" />
                      </div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-2 h-2 bg-indigo-500" />
                        <span className="text-sm font-black text-indigo-400 uppercase tracking-widest">Protocol Specification</span>
                      </div>
                      <p className="font-mono text-lg lg:text-xl text-white leading-relaxed whitespace-pre-line">
                        {currentContent.task}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT: PREVIEW (40%) */}
              <div className="col-span-5 flex flex-col items-center justify-center">
                <div className="w-full relative group">
                   {/* Decorative border for the preview area */}
                   <div className="absolute -inset-4 border border-white/5 rounded-3xl pointer-events-none" />
                   <div className="absolute -top-4 -left-4 w-8 h-8 border-t border-l border-indigo-500/40 rounded-tl-xl" />
                   <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b border-r border-indigo-500/40 rounded-br-xl" />
                   
                   <GridPreview levelId={mission.id} />
                </div>
                
                <div className="mt-8 flex items-center gap-4 opacity-20">
                   <div className="h-px w-16 bg-white" />
                   <Cpu className="w-8 h-8 text-white" />
                   <div className="h-px w-16 bg-white" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ============================================
          3. NAVIGATION FOOTER
         ============================================ */}
      <div className="h-24 border-t border-white/10 px-10 flex items-center justify-between bg-black/60 shrink-0 relative z-20">
        <button 
          onClick={prevPhase}
          disabled={currentPhase === 1}
          className="flex items-center gap-3 px-8 py-4 border border-white/10 text-slate-400 font-bold uppercase tracking-widest hover:text-white hover:bg-white/5 transition-all disabled:opacity-30 disabled:pointer-events-none rounded-sm text-xs"
        >
          <ChevronLeft className="w-5 h-5" /> Previous Intel
        </button>

        <div className="flex items-center gap-3">
          <div className="flex gap-1.5 mr-6">
            {[1,2,3,4].map(i => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${currentPhase === i ? 'w-8 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'w-2 bg-slate-800'}`} />
            ))}
          </div>

          {currentPhase < 4 ? (
            <button 
              onClick={nextPhase}
              className="flex items-center gap-3 px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black transition-all shadow-xl shadow-indigo-500/20 rounded-sm uppercase tracking-widest text-xs"
            >
              Analyze Step 0{currentPhase + 1} <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button 
              onClick={onStart}
              className="flex items-center gap-4 px-12 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black transition-all shadow-xl shadow-emerald-500/20 rounded-sm group animate-pulse uppercase tracking-widest text-sm"
            >
              <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" /> 
              INITIATE SIMULATION
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================
// SUB-COMPONENTS
// ============================================

function StatItem({ label, value, icon: Icon, color }: { label: string; value: string; icon: any; color: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-sm border border-white/5 bg-white/5 flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <div>
        <p className="text-xs text-slate-500 font-black tracking-widest uppercase mb-0.5">{label}</p>
        <p className="text-lg font-black tracking-tight text-white uppercase">{value}</p>
      </div>
    </div>
  );
}
