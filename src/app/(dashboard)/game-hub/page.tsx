"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { 
  Lock, 
  Trophy, 
  Zap, 
  Target, 
  Rocket,
  Terminal,
  Cpu,
  Shield,
  Flame,
  Star,
  Crown
} from "lucide-react";
import { useCurrentUser } from "@/hooks/use-current-user";

// ============================================
// TYPES & DATA
// ============================================

const SECTORS = [
  { id: 0, key: "a", name: "ALPHA", title: "Single Commands", color: "indigo", icon: Rocket },
  { id: 1, key: "b", name: "BETA", title: "Loops & Patterns", color: "purple", icon: Terminal },
  { id: 2, key: "c", name: "GAMMA", title: "Conditionals", color: "emerald", icon: Cpu },
  { id: 3, key: "d", name: "DELTA", title: "Functions", color: "amber", icon: Shield },
  { id: 4, key: "e", name: "EPSILON", title: "Data Structures", color: "rose", icon: Flame },
  { id: 5, key: "f", name: "ZETA", title: "Algorithms", color: "violet", icon: Star },
];

const LEVELS_PER_SECTOR = 10;

const useGameProgression = () => useQuery(api.functions.getGameProgression) || [];

export default function GameHubPage() {
  const { user } = useCurrentUser();
  const router = useRouter();
  const [selectedSector, setSelectedSector] = useState(0);

  // Get game progression data
  const gameProgression = useGameProgression();

  // Helper to check if a specific level is completed
  const isCompleted = useMemo(() => {
    return (levelId: string) => {
      return gameProgression.some(p => p.gameId === "basic-movement" && p.levelId === levelId && p.completed);
    };
  }, [gameProgression]);

  // Helper to get nodes collected for a level (stars -> nodes conversion)
  const getNodesCollected = useMemo(() => {
    return (levelId: string): number => {
      const prog = gameProgression.find(p => p.gameId === "basic-movement" && p.levelId === levelId);
      return prog?.stars ?? 0;
    };
  }, [gameProgression]);

  // Generate levels for the selected sector
  const levels = useMemo(() => {
    const sector = SECTORS[selectedSector];
    const isAdmin = user?.role === "admin";
    const isPremium = user?.subscription?.status === "active";

    return Array.from({ length: LEVELS_PER_SECTOR }).map((_, i) => {
      const levelNum = i + 1;
      const id = `${sector.key}-${levelNum}`;
      
      // 1. Admin Override
      if (isAdmin) {
          return { id, level: levelNum, isLocked: false, isPremium: false };
      }

      // 2. Premium Check
      // Sectors 0 (Alpha) and 1 (Beta) are free now (10 levels each)
      const isFreeLevel = selectedSector <= 1;
      const premiumLock = !isFreeLevel && !isPremium;

      // 3. Progression Check (Sequential)
      let progressionLock = false;
      if (selectedSector === 0 && levelNum === 1) {
          progressionLock = false; // First level is always open
      } else {
          // Check previous level
          let prevId = "";
          if (levelNum > 1) {
              prevId = `${sector.key}-${levelNum - 1}`;
          } else if (selectedSector > 0) {
              const prevSector = SECTORS[selectedSector - 1];
              // Previous sector's last level (now 10 instead of 20)
              prevId = `${prevSector.key}-${LEVELS_PER_SECTOR}`;
          }
          
          if (prevId && !isCompleted(prevId)) {
              progressionLock = true;
          }
      }

      return { 
        id, 
        level: levelNum, 
        isLocked: progressionLock || premiumLock,
        isPremium: premiumLock
      };
    });
  }, [selectedSector, user, isCompleted]);

  const handleSelectLevel = (levelId: string) => {
    router.push(`/game-hub/${levelId}`);
  };

  // Calculate stats
  const completedCount = levels.filter(l => isCompleted(l.id)).length;
  const totalCount = LEVELS_PER_SECTOR;
  const totalNodes = gameProgression.reduce((sum, p) => sum + (p.stars || 0), 0);

  return (
    // VIEWPORT-FIT: h-full to fit within layout container, overflow-hidden to prevent scroll
    <div className="h-full w-full flex flex-col overflow-hidden relative">
      {/* Blueprint Grid Background */}
      <motion.div 
        className="absolute inset-0 pointer-events-none opacity-[0.02] z-0"
        animate={{
          backgroundPositionX: `${-selectedSector * 50}px`,
          backgroundPositionY: `${-selectedSector * 30}px`
        }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{
          backgroundImage: 'linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col max-w-[1600px] mx-auto w-full relative min-h-0 pb-20 lg:pb-24">
        
        {/* Top Header Bar */}
        <div className="z-50 bg-[#020617]/95 backdrop-blur-sm border-b border-white/5 rounded-lg p-2 lg:p-3 mb-2 lg:mb-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 lg:gap-0">
            {/* Left Side: Title */}
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 lg:items-center">
              <h1 className="text-2xl lg:text-3xl font-black tracking-tighter text-white uppercase">
                GAME HUB
              </h1>
              <div className="hidden lg:block h-8 w-px bg-white/10" />
              
              <span className="hidden lg:inline-block text-slate-500 font-mono text-sm tracking-widest">
                SECTOR: {SECTORS[selectedSector].name}
              </span>
            </div>

            {/* Right Side: Stats */}
            <div className="flex items-center gap-6 lg:gap-10">
              <div className="flex items-center gap-2 lg:gap-3 text-sm lg:text-base">
                <Trophy className="w-4 h-4 lg:w-5 lg:h-5 text-indigo-400" />
                <span className="text-slate-400 font-mono font-bold">{completedCount}/{totalCount}</span>
              </div>
              <div className="flex items-center gap-2 lg:gap-3 text-sm lg:text-base">
                <Zap className="w-4 h-4 lg:w-5 lg:h-5 text-purple-400" />
                <span className="text-slate-400 font-mono font-bold">{user?.progress?.totalXP || 0} XP</span>
              </div>
              <div className="flex items-center gap-2 lg:gap-3 text-sm lg:text-base">
                <div className="w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                <span className="text-slate-400 font-mono font-bold">{totalNodes} <span className="text-[10px] text-slate-500">NODES</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Level Grid - Centered in remaining space */}
        <section className="flex-1 flex items-center justify-center relative z-10 w-full min-h-0">
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedSector}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              // Enforce 5x2 matrix to prevent wrapping and ensure all 10 levels are visible without scrolling
              className="w-full grid grid-cols-5 gap-3 md:gap-4 lg:gap-6 max-w-[1200px] mx-auto items-center justify-items-center"
            >
              {levels.map((level) => {
                const levelTitle = `Level ${selectedSector + 1}-${level.level}`;
                
                return (
                  <button
                    key={level.id}
                    onClick={() => !level.isLocked && handleSelectLevel(level.id)}
                    disabled={level.isLocked}
                    className={`
                      w-full h-28 sm:h-36 md:h-40 lg:h-44 xl:h-48 rounded-lg bg-slate-900/80 border border-white/10 
                      flex flex-col items-center justify-center group cursor-pointer relative
                      transition-all duration-300 overflow-hidden backdrop-blur-md
                      ${
                        level.isLocked
                          ? 'opacity-40 cursor-not-allowed grayscale'
                          : 'hover:border-indigo-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.3)] hover:-translate-y-1'
                      }
                    `}
                  >
                    {/* Node Header - Stage Number */}
                    <div className="absolute top-0 inset-x-0 h-8 border-b border-white/5 bg-white/5 flex items-center justify-center">
                      <span className="text-[10px] lg:text-xs text-slate-400 font-mono font-bold tracking-widest uppercase">
                        {levelTitle}
                      </span>
                    </div>

                    {/* Center Icon */}
                    <div className="flex-1 flex flex-col items-center justify-center pt-4 lg:pt-6 relative w-full group-hover:scale-110 transition-transform duration-500">
                      <div className="absolute inset-0 bg-radial-gradient from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {level.isPremium ? (
                        <Crown className="w-6 h-6 lg:w-8 lg:h-8 text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.6)] relative z-10" />
                      ) : level.isLocked ? (
                        <Lock className="w-5 h-5 lg:w-7 lg:h-7 text-slate-600 relative z-10" />
                      ) : (
                        <Target className="w-6 h-6 lg:w-8 lg:h-8 text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.6)] relative z-10" />
                      )}
                      
                      <div className="mt-2 lg:mt-3 px-4 text-center relative z-10">
                        <span className="text-[8px] lg:text-[10px] font-black text-white/80 uppercase italic tracking-tighter leading-none group-hover:text-white transition-colors">
                          {SECTORS[selectedSector].title}
                        </span>
                      </div>
                    </div>

                    {/* Nodes Secured indicator (Bottom) */}
                    {isCompleted(level.id) && (
                      <div className="absolute bottom-2 left-0 right-0 flex flex-col items-center gap-0.5">
                        <div className="flex justify-center gap-1">
                          {[1, 2, 3].map((i) => (
                            <div 
                              key={i} 
                              className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full ${
                                i <= getNodesCollected(level.id)
                                  ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]'
                                  : 'bg-slate-600/50'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[6px] lg:text-[7px] font-mono text-emerald-400/80 uppercase tracking-wider">NODES SECURED</span>
                      </div>
                    )}
                    
                    {/* Lock overlay */}
                    {level.isLocked && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                        <Lock className="w-6 h-6 text-slate-500" />
                      </div>
                    )}
                    
                    {/* Active Indicator (Top Right Corner) */}
                    {!level.isLocked && (
                      <div className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full ${
                        isCompleted(level.id)
                          ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                          : 'bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.8)]'
                      }`} />
                    )}
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* SECTOR TOGGLE - Footer positioned absolutely within content area */}
        <footer className="absolute bottom-0 left-0 right-0 h-20 lg:h-24 border-t border-white/5 flex items-center justify-center gap-6 lg:gap-12 z-40 bg-slate-900/90 backdrop-blur-xl px-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          {SECTORS.map((sector) => (
            <button
              key={sector.id}
              onClick={() => setSelectedSector(sector.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all shrink-0 ${
                selectedSector === sector.id
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full ${
                selectedSector === sector.id ? 'bg-indigo-400 animate-pulse' : 'bg-slate-600'
              }`} />
              <div className="flex flex-col items-start leading-none">
                <span className="text-xs lg:text-sm opacity-50 tracking-widest font-mono uppercase">Sector</span>
                <span className="text-sm lg:text-base font-black tracking-wider uppercase">{sector.name}</span>
              </div>
            </button>
          ))}
        </footer>
      </div>
    </div>
  );
}
