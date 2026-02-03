"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useCurrentUser, useProgress } from "@/hooks/use-current-user";
import { Trophy, Star, Target, Zap, Gem, Sparkles, Crown, Rocket, Flame, Shield, ChevronRight, Keyboard, Terminal, Award, Lock, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/providers/i18n-provider";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { SkillMastery } from "@/components/profile/skill-mastery";
import { AgentFrame } from "@/components/profile/agent-frame";
import { TypewriterTelemetry } from "@/components/profile/typewriter-telemetry";
import { PlaygroundConstruct } from "@/components/profile/playground-construct";

// ============================================
// ACHIEVEMENT CHIP DEFINITIONS
// ============================================

type AchievementIconType = 'star' | 'trophy' | 'target' | 'rocket' | 'flame' | 'crown' | 'zap' | 'gem' | 'sparkles' | 'shield' | 'keyboard' | 'terminal';

interface AchievementDef {
  id: string;
  name: string;
  description: string;
  iconType: AchievementIconType;
  category: "reflex" | "architect" | "general";
  requirement: string;
}

const ACHIEVEMENT_CHIPS: AchievementDef[] = [
  // Reflex Protocols (Typewriter)
  { id: "neural-link", name: "Neural Link", description: "Complete your first typing test", iconType: "zap", category: "reflex", requirement: "First Test" },
  { id: "overclocked", name: "Overclocked", description: "Reach 100 WPM in any mode", iconType: "zap", category: "reflex", requirement: "100 WPM" },
  { id: "perfect-sync", name: "Perfect Sync", description: "Complete a test with 100% accuracy", iconType: "target", category: "reflex", requirement: "100% Accuracy" },
  { id: "marathon", name: "Marathon Runner", description: "Type for 30 minutes in a single session", iconType: "flame", category: "reflex", requirement: "30min Session" },
  // Architect Protocols (Playground)
  { id: "hello-world", name: "Hello World", description: "Run your first code snippet", iconType: "terminal", category: "architect", requirement: "First Run" },
  { id: "bug-hunter", name: "Bug Hunter", description: "Fix a syntax error and re-run successfully", iconType: "shield", category: "architect", requirement: "Fix Error" },
  { id: "first-node", name: "First Node", description: "Secure your first node", iconType: "sparkles", category: "general", requirement: "1 Node" },
  { id: "10-nodes", name: "Node Collector", description: "Secure 10 nodes", iconType: "sparkles", category: "general", requirement: "10 Nodes" },
];

// Helper component to render achievement icons
function AchievementIcon({ type, className }: { type: AchievementIconType; className?: string }) {
  const iconMap = {
    star: Star,
    trophy: Trophy,
    target: Target,
    rocket: Rocket,
    flame: Flame,
    crown: Crown,
    zap: Zap,
    gem: Gem,
    sparkles: Sparkles,
    shield: Shield,
    keyboard: Keyboard,
    terminal: Terminal,
  };
  const IconComponent = iconMap[type] || Star;
  return <IconComponent className={className} />;
}

// ============================================
// ACHIEVEMENT CHIP COMPONENT
// ============================================

function AchievementChip({ achievement, unlocked }: { achievement: AchievementDef; unlocked: boolean }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className={`
              relative w-14 h-14 flex items-center justify-center
              border rounded-lg cursor-pointer transition-all
              ${unlocked 
                ? 'bg-gradient-to-br from-purple-900/30 to-slate-900/50 border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                : 'bg-slate-900/30 border-white/5 grayscale opacity-50'}
            `}
          >
            <AchievementIcon 
              type={achievement.iconType} 
              className={`w-6 h-6 ${unlocked ? 'text-purple-400' : 'text-slate-600'}`} 
            />
            {!unlocked && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 rounded-lg">
                <Lock size={12} className="text-slate-600" />
              </div>
            )}
            {/* Glow effect for unlocked */}
            {unlocked && (
              <div className="absolute inset-0 rounded-lg bg-purple-500/10 animate-pulse pointer-events-none" />
            )}
          </motion.div>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="bg-slate-900 border-white/10 text-white">
          <div className="text-center">
            <p className="font-bold text-sm">{achievement.name}</p>
            <p className="text-[10px] text-slate-400">{unlocked ? achievement.description : `🔒 ${achievement.requirement}`}</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export default function ProfilePage() {
  const { user, isLoading } = useCurrentUser();
  const progress = useProgress();
  const { t } = useI18n();
  
  // Fetch real game stats from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 });
  const typingStats = useQuery(api.typewriter.getTypingStats);
  const typingHistory = useQuery(api.typewriter.getTypingHistory, { limit: 100 });

  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  
  // Calculate global rank
  const userRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const globalRank = userRank >= 0 ? userRank + 1 : undefined;
  const totalUsers = leaderboard?.length ?? 1;
  
  const userStats = user && progress ? {
    username: user.username || 'student',
    displayName: user.displayName || user.username || 'Student',
    totalXP: progress.totalXP,
    currentLevel: calculateLevel(progress.totalXP),
    completedLessons: gameStats?.stats?.completedLevels || 0,
    totalStars: gameStats?.stats?.totalStars || 0,
    optimalLevels: gameStats?.stats?.optimalLevels || 0,
    perfectLevels: gameStats?.stats?.perfectLevels || 0,
    badges: gameStats?.achievements?.map(a => a.achievementId) || [],
  } : {
    username: "student",
    displayName: "Student",
    totalXP: 0,
    currentLevel: 1,
    completedLessons: 0,
    totalStars: 0,
    optimalLevels: 0,
    perfectLevels: 0,
    badges: [],
  };

  // Calculate skill mastery based on real performance metrics
  const starEfficiency = userStats.completedLessons > 0 
    ? (userStats.totalStars / (userStats.completedLessons * 3)) 
    : 0;

  const accuracyScore = userStats.completedLessons > 0
    ? (userStats.perfectLevels / userStats.completedLessons)
    : 0;
    
  const efficiencyScore = userStats.completedLessons > 0
    ? (userStats.optimalLevels / userStats.completedLessons)
    : 0;

  // Skill Matrix Data
  const skills = [
    { 
      name: "Logic", 
      mastery: Math.min(5, Math.ceil((userStats.completedLessons / 20) * 5)),
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.3) 
    },
    { 
      name: "Code", 
      mastery: Math.round(efficiencyScore * 5 * 10) / 10,
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.2) 
    },
    { 
      name: "Pattern", 
      mastery: Math.round(starEfficiency * 5 * 10) / 10,
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.25) 
    },
    { 
      name: "Debugging", 
      mastery: Math.min(5, Math.floor((progress?.totalXP || 0) / 200)),
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.15) 
    },
  ];

  // Determine unlocked achievements
  const unlockedAchievements = new Set(userStats.badges);
  // Add typing-based achievements
  if (typingStats?.totalTests && typingStats.totalTests > 0) unlockedAchievements.add("neural-link");
  if (typingStats?.bestWpm && typingStats.bestWpm >= 100) unlockedAchievements.add("overclocked");
  if (typingStats?.bestAccuracy === 100) unlockedAchievements.add("perfect-sync");
  if (userStats.completedLessons > 0) unlockedAchievements.add("hello-world");
  if (userStats.totalStars > 0) unlockedAchievements.add("first-star");
  if (userStats.totalStars >= 10) unlockedAchievements.add("10-stars");

  // Rank title based on level
  const getRankTitle = (level: number) => {
    if (level >= 15) return "ELITE ARCHITECT";
    if (level >= 10) return "SPECIALIST";
    if (level >= 5) return "OPERATOR";
    return "CADET";
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500 mx-auto mb-3"></div>
          <p className="text-slate-400 text-base">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen w-full p-4 lg:p-8 overflow-y-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6">
        
        {/* ============================================ */}
        {/* HEADER: Avatar Frame + Identity + Rank */}
        {/* ============================================ */}
        <header className="flex flex-col md:flex-row items-center gap-6 border-b border-white/5 pb-6">
          {/* Left: Avatar with Dynamic Frame */}
          <AgentFrame 
            level={userStats.currentLevel} 
            username={userStats.username}
            size="lg"
          />

          {/* Center: Identity */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl lg:text-5xl font-black italic text-white tracking-tighter">{userStats.displayName}</h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-2">
              <p className="text-purple-400 font-mono tracking-[0.15em] text-sm uppercase">
                {getRankTitle(userStats.currentLevel)} • LEVEL {userStats.currentLevel}
              </p>
              <Badge variant="outline" className="text-[10px] border-purple-500/30 text-purple-400 bg-purple-500/10">
                v2.0
              </Badge>
            </div>
            {/* XP Progress Bar */}
            <div className="mt-4 max-w-md mx-auto md:mx-0">
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1">
                <span>XP: {userStats.totalXP}</span>
                <span>NEXT: {(userStats.currentLevel) * 1000}</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(userStats.totalXP % 1000) / 10}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-to-r from-purple-600 to-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                />
              </div>
            </div>
          </div>

          {/* Right: Global Rank */}
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-2 mb-1">
              <Users size={14} className="text-yellow-500" />
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">GLOBAL RANK</span>
            </div>
            <div className="text-4xl lg:text-5xl font-black text-yellow-500">#{globalRank || '-'}</div>
            <p className="text-[10px] font-mono text-slate-600">OF {totalUsers.toLocaleString()} AGENTS</p>
          </div>
        </header>

        {/* ============================================ */}
        {/* MAIN BENTO GRID */}
        {/* ============================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Row 1: Stats Widgets (Full Width on Mobile, 3 cols each on Desktop) */}
          
          {/* Skill Matrix (Radar Chart) - 4 cols */}
          <div className="lg:col-span-4 bg-slate-900/40 border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-none bg-orange-500" />
              <span className="text-[10px] font-mono text-orange-400 tracking-[0.2em] uppercase">NEURAL MATRIX</span>
            </div>
            <div className="h-[220px]">
              <SkillMastery skills={skills} />
            </div>
          </div>

          {/* Typewriter Telemetry - 4 cols */}
          <div className="lg:col-span-4">
            <TypewriterTelemetry 
              bestWpm={typingStats?.bestWpm || 0}
              averageWpm={typingStats?.averageWpm || 0}
              averageAccuracy={typingStats?.averageAccuracy || 0}
              totalTests={typingStats?.totalTests || 0}
              totalCharsTyped={typingStats?.totalCharsTyped || 0}
              recentHistory={typingHistory || []}
            />
          </div>

          {/* Playground Construct - 4 cols */}
          <div className="lg:col-span-4">
            <PlaygroundConstruct 
              linesCompiled={userStats.completedLessons * 25}
              experimentsCount={userStats.completedLessons}
              bugsSquashed={Math.floor(userStats.totalStars * 0.5)}
              algorithmsCleared={userStats.completedLessons}
            />
          </div>

        </div>

        {/* ============================================ */}
        {/* ACHIEVEMENTS RIBBON */}
        {/* ============================================ */}
        <div className="bg-slate-900/40 border border-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award size={18} className="text-yellow-400" />
              <span className="text-[10px] font-mono text-yellow-400 tracking-[0.2em] uppercase">PROTOCOL TROPHIES</span>
            </div>
            <Link 
              href="/achievements" 
              className="flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-purple-400 uppercase tracking-widest transition-colors"
            >
              FULL ARCHIVE <ChevronRight size={14} />
            </Link>
          </div>

          {/* Achievement Chips Grid */}
          <div className="flex flex-wrap gap-3">
            {ACHIEVEMENT_CHIPS.slice(0, 8).map((achievement) => (
              <AchievementChip 
                key={achievement.id}
                achievement={achievement}
                unlocked={unlockedAchievements.has(achievement.id)}
              />
            ))}
            
            {/* Placeholder for more */}
            <Link 
              href="/achievements"
              className="w-14 h-14 flex items-center justify-center border border-dashed border-white/10 rounded-lg text-slate-600 hover:text-purple-400 hover:border-purple-500/30 transition-colors"
            >
              <span className="text-lg font-bold">+{Math.max(0, 12 - ACHIEVEMENT_CHIPS.length)}</span>
            </Link>
          </div>

          {/* Progress Summary */}
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500">
              COLLECTION: {unlockedAchievements.size}/{ACHIEVEMENT_CHIPS.length + 12}
            </span>
            <div className="flex items-center gap-2">
              <div className="h-1 w-32 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(unlockedAchievements.size / (ACHIEVEMENT_CHIPS.length + 12)) * 100}%` }}
                  className="h-full bg-yellow-500"
                />
              </div>
              <span className="text-[10px] font-bold text-yellow-400">
                {Math.round((unlockedAchievements.size / (ACHIEVEMENT_CHIPS.length + 12)) * 100)}%
              </span>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
