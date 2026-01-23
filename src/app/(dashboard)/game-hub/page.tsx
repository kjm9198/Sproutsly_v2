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

const LEVELS_PER_SECTOR = 20;

export default function GameHubPage() {
  const { user } = useCurrentUser();
  const gameProgression = useQuery(api.functions.getGameProgression) || [];
  const router = useRouter();
  const [selectedSector, setSelectedSector] = useState(0);

  // Helper to check if a specific level is completed
  const isCompleted = (levelId: string) => {
    return gameProgression.some(p => p.gameId === "basic-movement" && p.levelId === levelId && p.completed);
  };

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
      // Sector A (0) is free. Sector B (1) levels 1-10 are free.
      const isFreeLevel = selectedSector === 0 || (selectedSector === 1 && levelNum <= 10);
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
              prevId = `${prevSector.key}-20`;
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
  }, [selectedSector, user, gameProgression]);

  const handleSelectLevel = (levelId: string) => {
    router.push(`/game-hub/${levelId}`);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden relative bg-[#020617]">
      {/* Blueprint Grid Background */}
      <motion.div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-0"
        animate={{
          backgroundPositionX: `${-selectedSector * 50}px`,
          backgroundPositionY: `${-selectedSector * 30}px`
        }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{
          backgroundImage: 'linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col pt-6 px-6 w-full overflow-hidden z-10">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-2 max-w-[1400px] mx-auto w-full shrink-0">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/30 rounded-sm flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                   <h1 className="text-3xl font-black tracking-tight text-white uppercase leading-none">GAME HUB</h1>
                   <p className="text-slate-500 font-mono text-[10px] tracking-widest hidden md:block mt-2">
                      SECTOR: {SECTORS[selectedSector].name} // {SECTORS[selectedSector].title}
                   </p>
                </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6">
                <div className="hidden lg:flex flex-col items-end">
                   <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Global Rank</span>
                   <span className="text-lg text-white font-black italic">TOP 4%</span>
                </div>
                <div className="h-8 w-px bg-white/10 hidden lg:block" />
                <div className="flex items-center gap-3">
                   <Zap className="w-5 h-5 text-amber-400" />
                   <span className="text-xl font-black text-white">{user?.progress?.totalXP || 0} <span className="text-xs text-slate-500 font-normal ml-1">XP</span></span>
                </div>
            </div>
        </div>

        {/* Level Grid Section - Centered */}
        <div className="flex-1 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div 
                    key={selectedSector}
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.02, y: -10 }}
                    className="grid grid-cols-5 gap-3 lg:gap-5 w-fit mx-auto p-4"
                >
                    {levels.map((level, idx) => (
                        <motion.button
                            key={level.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: (idx % 10) * 0.02 }}
                            onClick={() => !level.isLocked && handleSelectLevel(level.id)}
                            className={`
                                w-[130px] h-[150px] lg:w-[150px] lg:h-[180px] rounded-sm bg-slate-900/60 border border-white/10 
                                flex flex-col items-center justify-center group relative
                                transition-all duration-300 backdrop-blur-md shrink-0
                                ${level.isLocked 
                                    ? 'opacity-30 grayscale cursor-not-allowed' 
                                    : 'hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] hover:-translate-y-1 cursor-pointer'
                                }
                            `}
                        >
                            {/* Node Header */}
                            <div className="absolute top-0 inset-x-0 h-8 border-b border-white/5 bg-white/5 flex items-center justify-center">
                                <span className="text-[10px] text-slate-400 font-mono font-bold tracking-[0.2em]">
                                  NODE {selectedSector+1}-{level.level}
                                </span>
                            </div>

                            {/* Center Icon */}
                            <div className="flex-1 flex items-center justify-center relative w-full group-hover:scale-110 transition-transform duration-500">
                                <div className={`absolute inset-0 bg-radial-gradient from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                {level.isPremium ? (
                                    <div className="flex flex-col items-center gap-1">
                                        <Crown className="w-5 h-5 lg:w-7 lg:h-7 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                                        <span className="text-[9px] font-bold text-amber-500 uppercase tracking-tighter">Premium</span>
                                    </div>
                                ) : level.isLocked ? (
                                    <Lock className="w-5 h-5 lg:w-7 lg:h-7 text-slate-600" />
                                ) : (
                                    <Target className="w-8 h-8 lg:w-10 lg:h-10 text-indigo-400 drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                )}
                            </div>

                            {/* Status Dots */}
                            {!level.isLocked && (
                                <div className="absolute top-2 right-2 w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                            )}
                            {isCompleted(level.id) && (
                                <div className="absolute top-2 left-2 flex gap-0.5">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.8)]" />
                                </div>
                            )}
                        </motion.button>
                    ))}
                </motion.div>
            </AnimatePresence>
        </div>
      </main>

      {/* Sector Selector Footer */}
      <footer className="h-24 border-t border-white/5 flex items-center justify-center gap-4 lg:gap-8 z-40 bg-black/60 backdrop-blur-2xl px-6 shadow-[0_-20px_40px_rgba(0,0,0,0.5)] overflow-x-auto no-scrollbar shrink-0">
          {SECTORS.map((sector) => (

                            {/* Status Dots */}
                            {!level.isLocked && (
                                <div className="absolute top-2 right-2 w-1 h-1 lg:w-1.5 lg:h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                            )}
                            {isCompleted(level.id) && (
                                <div className="absolute top-2 left-2 flex gap-0.5">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.8)]" />
                                </div>
                            )}
                        </motion.button>
                    ))}
                </motion.div>
            </AnimatePresence>
        </section>
      </main>

      {/* Sector Selector Footer */}
      <footer className="fixed bottom-0 left-0 right-0 h-24 border-t border-white/5 flex items-center justify-center gap-4 lg:gap-8 z-40 bg-black/60 backdrop-blur-2xl px-6 shadow-[0_-20px_40px_rgba(0,0,0,0.5)] overflow-x-auto no-scrollbar">
          {SECTORS.map((sector) => (
             <button
                key={sector.id}
                onClick={() => setSelectedSector(sector.id)}
                className={`
                    flex items-center gap-3 lg:gap-4 px-4 lg:px-6 py-3 rounded-sm border transition-all shrink-0
                    ${selectedSector === sector.id
                        ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
                        : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/5'
                    }
                `}
             >
                <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full ${selectedSector === sector.id ? 'bg-indigo-400 animate-pulse' : 'bg-slate-700'}`} />
                <div className="flex flex-col items-start leading-none">
                   <span className="text-[10px] lg:text-xs opacity-40 tracking-widest font-bold uppercase">Sector</span>
                   <span className="text-sm lg:text-base font-black tracking-wider uppercase">{sector.name}</span>
                </div>
             </button>
          ))}
      </footer>
    </div>
  );
}
