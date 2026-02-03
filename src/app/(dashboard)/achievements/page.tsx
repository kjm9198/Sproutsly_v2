"use client";
import { motion } from "framer-motion";
import { 
  Trophy, Star, Zap, Target, Shield, Flame, Code, Cpu, ChevronLeft, 
  Keyboard, Terminal, Bug, Clock, Award, Lock, Sparkles, Crown, Rocket
} from "lucide-react";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useCurrentUser, useProgress } from "@/hooks/use-current-user";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const CATEGORIES = ["All", "Reflex", "Architect", "Social", "Secret"];

// ============================================
// ACHIEVEMENT DEFINITIONS (Neural Chips)
// ============================================

interface Achievement {
  id: string;
  title: string;
  category: "Reflex" | "Architect" | "Social" | "Secret";
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  icon: React.ReactNode;
  description: string;
  requirement: string;
  checkUnlocked: (stats: any) => boolean;
}

const ALL_ACHIEVEMENTS: Achievement[] = [
  // REFLEX PROTOCOLS (Typewriter)
  { 
    id: "neural-link", 
    title: "Neural Link", 
    category: "Reflex", 
    rarity: "Common", 
    icon: <Zap />, 
    description: "Establish your first neural connection",
    requirement: "Complete 1 typing test",
    checkUnlocked: (s) => s.typingStats?.totalTests > 0
  },
  { 
    id: "overclocked", 
    title: "Overclocked", 
    category: "Reflex", 
    rarity: "Epic", 
    icon: <Zap />, 
    description: "Push your neural interface beyond limits",
    requirement: "Reach 100 WPM",
    checkUnlocked: (s) => s.typingStats?.bestWpm >= 100
  },
  { 
    id: "speed-demon", 
    title: "Speed Demon", 
    category: "Reflex", 
    rarity: "Legendary", 
    icon: <Flame />, 
    description: "Achieve transcendent typing speed",
    requirement: "Reach 120 WPM",
    checkUnlocked: (s) => s.typingStats?.bestWpm >= 120
  },
  { 
    id: "perfect-sync", 
    title: "Perfect Sync", 
    category: "Reflex", 
    rarity: "Epic", 
    icon: <Target />, 
    description: "Achieve perfect neural synchronization",
    requirement: "100% accuracy in a test",
    checkUnlocked: (s) => s.typingStats?.bestAccuracy === 100
  },
  { 
    id: "precision-operator", 
    title: "Precision Operator", 
    category: "Reflex", 
    rarity: "Rare", 
    icon: <Target />, 
    description: "Maintain high accuracy across sessions",
    requirement: "95% average accuracy",
    checkUnlocked: (s) => s.typingStats?.averageAccuracy >= 95
  },
  { 
    id: "marathon-runner", 
    title: "Marathon Runner", 
    category: "Reflex", 
    rarity: "Rare", 
    icon: <Clock />, 
    description: "Demonstrate endurance under pressure",
    requirement: "Complete 50 typing tests",
    checkUnlocked: (s) => s.typingStats?.totalTests >= 50
  },
  { 
    id: "glitch-matrix", 
    title: "Glitch in the Matrix", 
    category: "Secret", 
    rarity: "Legendary", 
    icon: <Sparkles />, 
    description: "Sometimes chaos reveals truth",
    requirement: "Complete a test with < 50% accuracy",
    checkUnlocked: (s) => s.typingStats?.totalTests > 0 && s.typingStats?.averageAccuracy < 50
  },

  // ARCHITECT PROTOCOLS (Playground/Game)
  { 
    id: "hello-world", 
    title: "Hello World", 
    category: "Architect", 
    rarity: "Common", 
    icon: <Terminal />, 
    description: "Initialize your first program",
    requirement: "Complete 1 level",
    checkUnlocked: (s) => s.gameStats?.stats?.completedLevels > 0
  },
  { 
    id: "bug-hunter", 
    title: "Bug Hunter", 
    category: "Architect", 
    rarity: "Rare", 
    icon: <Bug />, 
    description: "Track and eliminate code anomalies",
    requirement: "Earn 10 stars",
    checkUnlocked: (s) => s.gameStats?.stats?.totalStars >= 10
  },
  { 
    id: "binary-architect", 
    title: "Binary Architect", 
    category: "Architect", 
    rarity: "Epic", 
    icon: <Cpu />, 
    description: "Design systems with precision",
    requirement: "Complete 10 levels",
    checkUnlocked: (s) => s.gameStats?.stats?.completedLevels >= 10
  },
  { 
    id: "code-warrior", 
    title: "Code Warrior", 
    category: "Architect", 
    rarity: "Rare", 
    icon: <Code />, 
    description: "Battle through algorithmic challenges",
    requirement: "Complete 25 levels",
    checkUnlocked: (s) => s.gameStats?.stats?.completedLevels >= 25
  },
  { 
    id: "star-collector", 
    title: "Star Collector", 
    category: "Architect", 
    rarity: "Common", 
    icon: <Star />, 
    description: "Gather the light of achievement",
    requirement: "Earn 25 stars",
    checkUnlocked: (s) => s.gameStats?.stats?.totalStars >= 25
  },
  { 
    id: "star-master", 
    title: "Star Master", 
    category: "Architect", 
    rarity: "Epic", 
    icon: <Star />, 
    description: "Command a constellation of stars",
    requirement: "Earn 50 stars",
    checkUnlocked: (s) => s.gameStats?.stats?.totalStars >= 50
  },
  { 
    id: "optimal-path", 
    title: "Optimal Path", 
    category: "Architect", 
    rarity: "Rare", 
    icon: <Rocket />, 
    description: "Find the most efficient solution",
    requirement: "Complete 5 optimal solutions",
    checkUnlocked: (s) => s.gameStats?.stats?.optimalLevels >= 5
  },
  { 
    id: "perfectionist", 
    title: "Perfectionist", 
    category: "Architect", 
    rarity: "Legendary", 
    icon: <Crown />, 
    description: "Achieve flawless execution",
    requirement: "10 perfect level completions",
    checkUnlocked: (s) => s.gameStats?.stats?.perfectLevels >= 10
  },

  // SOCIAL PROTOCOLS
  { 
    id: "first-blood", 
    title: "First Blood", 
    category: "Social", 
    rarity: "Common", 
    icon: <Trophy />, 
    description: "Enter the competitive arena",
    requirement: "Appear on leaderboard",
    checkUnlocked: (s) => s.totalXP > 0
  },
  { 
    id: "rising-star", 
    title: "Rising Star", 
    category: "Social", 
    rarity: "Rare", 
    icon: <Award />, 
    description: "Climb the ranks of excellence",
    requirement: "Reach top 10 on leaderboard",
    checkUnlocked: (s) => s.rank && s.rank <= 10
  },

  // SECRET ACHIEVEMENTS
  { 
    id: "night-owl", 
    title: "Night Owl", 
    category: "Secret", 
    rarity: "Rare", 
    icon: <Shield />, 
    description: "The code flows better at midnight",
    requirement: "???",
    checkUnlocked: () => false // Hidden logic
  },
];

// Rarity colors
const RARITY_COLORS = {
  Common: "text-slate-400 border-slate-500/30 bg-slate-500/10",
  Rare: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  Epic: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  Legendary: "text-amber-400 border-amber-500/30 bg-amber-500/10",
};

const RARITY_GLOW = {
  Common: "",
  Rare: "shadow-[0_0_15px_rgba(59,130,246,0.2)]",
  Epic: "shadow-[0_0_20px_rgba(168,85,247,0.3)]",
  Legendary: "shadow-[0_0_25px_rgba(251,191,36,0.4)]",
};

export default function AchievementArchive() {
  const { user } = useCurrentUser();
  const progress = useProgress();
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const typingStats = useQuery(api.typewriter.getTypingStats);
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 100 });

  // Calculate rank
  const userRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const rank = userRank >= 0 ? userRank + 1 : undefined;

  // Stats object for checking unlocks
  const stats = {
    gameStats,
    typingStats,
    totalXP: progress?.totalXP || 0,
    rank,
  };

  // Count unlocked
  const unlockedCount = ALL_ACHIEVEMENTS.filter(a => a.checkUnlocked(stats)).length;
  const totalAchievements = ALL_ACHIEVEMENTS.length + 4; // +4 for hidden

  return (
    <main className="min-h-screen bg-slate-950 p-4 lg:p-8 custom-scrollbar overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation / Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6 border-b border-white/5 pb-6">
          <div>
            <Link href="/profile" className="inline-flex items-center gap-2 text-slate-500 hover:text-purple-400 mb-4 transition-colors text-sm">
              <ChevronLeft size={16} /> Back to Dossier
            </Link>
            <h1 className="text-4xl lg:text-6xl font-black italic tracking-tighter text-white uppercase leading-none">
              Protocol <span className="text-purple-500">Archive</span>
            </h1>
            <p className="text-slate-500 font-mono tracking-widest mt-4 uppercase text-[11px]">
              NEURAL CHIPS COLLECTED: {unlockedCount} / {totalAchievements}
            </p>
            {/* Progress bar */}
            <div className="mt-3 h-1.5 w-64 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / totalAchievements) * 100}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
              />
            </div>
          </div>
          
          {/* Category Filter HUD */}
          <div className="flex gap-1 bg-slate-900/60 p-1 border border-white/5 overflow-x-auto max-w-full">
            {CATEGORIES.map(cat => (
              <button 
                key={cat} 
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors ${
                  cat === 'All' 
                    ? 'bg-purple-500 text-white' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Achievement Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {ALL_ACHIEVEMENTS.map((ach, index) => {
            const unlocked = ach.checkUnlocked(stats);
            const rarityColor = RARITY_COLORS[ach.rarity];
            const rarityGlow = unlocked ? RARITY_GLOW[ach.rarity] : "";
            
            return (
              <TooltipProvider key={ach.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.03 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className={`
                        relative group aspect-square flex flex-col items-center justify-center p-4
                        border transition-all duration-300 cursor-pointer overflow-hidden
                        ${unlocked 
                          ? `bg-slate-900/60 ${rarityColor} ${rarityGlow}` 
                          : "bg-slate-900/20 border-white/5 grayscale opacity-60 hover:opacity-80"}
                      `}
                    >
                      {/* Rarity Indicator */}
                      <div className={`absolute top-3 right-3 w-2 h-2 rounded-none ${
                        ach.rarity === 'Legendary' ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' : 
                        ach.rarity === 'Epic' ? 'bg-purple-400 shadow-[0_0_8px_#a855f7]' : 
                        ach.rarity === 'Rare' ? 'bg-blue-400 shadow-[0_0_8px_#3b82f6]' : 
                        'bg-slate-500'
                      }`} />

                      {/* Category Tag */}
                      <div className="absolute top-3 left-3">
                        <span className={`text-[8px] font-mono uppercase tracking-wider ${
                          unlocked ? 'text-slate-500' : 'text-slate-700'
                        }`}>
                          {ach.category === "Secret" ? "???" : ach.category}
                        </span>
                      </div>

                      {/* Icon */}
                      <div className={`
                        mb-3 p-3 border rounded-lg transition-all
                        ${unlocked 
                          ? `${rarityColor} group-hover:scale-110` 
                          : 'bg-slate-800/50 border-white/5 text-slate-600'}
                        [&>svg]:w-7 [&>svg]:h-7
                      `}>
                        {ach.icon}
                      </div>

                      {/* Title */}
                      <h3 className={`text-[11px] font-black uppercase tracking-tight text-center leading-tight ${
                        unlocked ? 'text-white' : 'text-slate-500'
                      }`}>
                        {ach.category === "Secret" && !unlocked ? "???" : ach.title}
                      </h3>

                      {/* Lock Overlay */}
                      {!unlocked && (
                        <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                          <div className="flex items-center gap-1 px-2 py-1 bg-slate-800/80 border border-white/5 rounded-sm">
                            <Lock size={10} className="text-slate-600" />
                            <span className="text-[8px] font-mono text-slate-600 uppercase">LOCKED</span>
                          </div>
                        </div>
                      )}

                      {/* Shine effect for unlocked */}
                      {unlocked && (
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      )}
                    </motion.div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="bg-slate-900 border-white/10 text-white max-w-[200px]">
                    <div className="text-center p-1">
                      <p className="font-bold text-sm mb-1">{ach.category === "Secret" && !unlocked ? "???" : ach.title}</p>
                      <p className="text-[10px] text-slate-400 mb-2">{ach.category === "Secret" && !unlocked ? "Hidden achievement" : ach.description}</p>
                      <div className={`text-[9px] font-mono uppercase ${unlocked ? 'text-emerald-400' : 'text-orange-400'}`}>
                        {unlocked ? '✓ UNLOCKED' : `🔒 ${ach.requirement}`}
                      </div>
                      <div className={`mt-1 text-[8px] font-bold uppercase ${RARITY_COLORS[ach.rarity].split(' ')[0]}`}>
                        {ach.rarity}
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            );
          })}
          
          {/* Placeholder for Hidden/Undiscovered Achievements */}
          {Array.from({ length: 4 }).map((_, i) => (
            <div 
              key={`hidden-${i}`} 
              className="aspect-square border border-dashed border-white/5 bg-slate-950/20 flex flex-col items-center justify-center opacity-30"
            >
              <Shield size={24} className="text-slate-800 mb-2" />
              <span className="text-[9px] font-mono text-slate-700 uppercase">UNDISCOVERED</span>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-center gap-6">
          <span className="text-[10px] font-mono text-slate-600 uppercase">RARITY:</span>
          {Object.entries(RARITY_COLORS).map(([rarity, color]) => (
            <div key={rarity} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-none border ${color}`} />
              <span className={`text-[10px] font-mono uppercase ${color.split(' ')[0]}`}>{rarity}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
