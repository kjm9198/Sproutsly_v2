"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// Removed AppShell to fix double render
import { useCurrentUser, useProgress } from "@/hooks/use-current-user";
import { Trophy, Star, Target, Zap, Gem, Sparkles, Crown, Rocket, CheckCircle, Flame, Shield } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useI18n } from "@/providers/i18n-provider";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { useRef } from "react";
import { SkillMastery } from "@/components/profile/skill-mastery";
import RegionalStandings from "@/components/profile/regional-standings";
import AchievementCard from "@/components/profile/achievement-card";
import AchievementPreview from "@/components/profile/achievement-preview";

// Achievement icon types
type AchievementIconType = 'star' | 'trophy' | 'target' | 'rocket' | 'flame' | 'crown' | 'zap' | 'gem' | 'sparkles' | 'shield';

// Achievement definitions
const ACHIEVEMENT_DISPLAY: Record<string, { iconType: AchievementIconType; name: string }> = {
  "first-star": { iconType: "star", name: "First Star" },
  "10-stars": { iconType: "star", name: "Star Collector" },
  "25-stars": { iconType: "star", name: "Star Master" },
  "50-stars": { iconType: "sparkles", name: "Star Legend" },
  "100-stars": { iconType: "trophy", name: "Star Champion" },
  "first-level": { iconType: "target", name: "First Steps" },
  "5-levels": { iconType: "rocket", name: "Getting Started" },
  "10-levels": { iconType: "flame", name: "On a Roll" },
  "25-levels": { iconType: "crown", name: "Level Master" },
  "first-optimal": { iconType: "zap", name: "Efficiency Expert" },
  "5-optimal": { iconType: "gem", name: "Optimization Pro" },
  "first-perfect": { iconType: "sparkles", name: "Perfect Score" },
};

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
  };
  const IconComponent = iconMap[type] || Star;
  return <IconComponent className={className} />;
}

// Magnetic hover effect hook
function useMagneticHover() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.1);
    y.set((e.clientY - centerY) * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, springX, springY, handleMouseMove, handleMouseLeave };
}

export default function ProfilePage() {
  const { user, isLoading } = useCurrentUser();
  const progress = useProgress();
  const { t } = useI18n();
  
  // Fetch real game stats from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 }); // Get all for ranking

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
  // "Pattern Recognition" - Based on star efficiency (errors reduce stars, success raises it)
  // Formula: Ratio of Average Stars per Level (Max 3)
  const starEfficiency = userStats.completedLessons > 0 
    ? (userStats.totalStars / (userStats.completedLessons * 3)) 
    : 0;

  // "Logic & Accuracy" - Weighted mix of completion and perfect scores
  const accuracyScore = userStats.completedLessons > 0
    ? (userStats.perfectLevels / userStats.completedLessons)
    : 0;
    
  // "Code Efficiency" - Based on optimal solutions ratio
  const efficiencyScore = userStats.completedLessons > 0
    ? (userStats.optimalLevels / userStats.completedLessons)
    : 0;

  // Skill Matrix Data
  const skills = [
    { 
      name: "Logic & Problem Solving", 
      mastery: Math.min(5, Math.ceil((userStats.completedLessons / 20) * 5)), // Progress based
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.3) 
    },
    { 
      name: "Code Efficiency", 
      mastery: Math.round(efficiencyScore * 5 * 10) / 10, // 0-5 based on ratio
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.2) 
    },
    { 
      name: "Pattern Recognition", 
      mastery: Math.round(starEfficiency * 5 * 10) / 10, // 0-5 based on star ratio
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.25) 
    },
    { 
      name: "Debugging Skills", 
      mastery: Math.min(5, Math.floor((progress?.totalXP || 0) / 200)), // XP based
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.15) 
    },
    { 
      name: "Code Accuracy", 
      mastery: Math.round(accuracyScore * 5 * 10) / 10, 
      xpEarned: Math.floor((progress?.totalXP || 0) * 0.1) 
    },
  ];

  // Data for radial chart
  const xpProgress = (userStats.totalXP % 1000) / 10;
  const chartData = [
    { name: 'XP', value: xpProgress, fill: 'url(#gradient1)' }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500 mx-auto mb-3"></div>
          <p className="text-slate-400 text-base">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="h-screen w-full p-4 lg:p-8 overflow-hidden flex flex-col">
      <div className="max-w-[1800px] mx-auto w-full h-full flex flex-col gap-4">
        
        {/* Header: Compact */}
        <div className="flex justify-between items-end border-b border-white/5 pb-4 shrink-0">
           <div>
             <h1 className="text-4xl lg:text-5xl font-black italic text-white tracking-tighter">{userStats.displayName}</h1>
             <div className="flex items-center gap-3 mt-1">
                 <p className="text-purple-500 font-mono tracking-[0.2em] text-sm uppercase">Senior Developer • Level {userStats.currentLevel}</p>
                 <Badge variant="outline" className="text-xs border-purple-500/30 text-purple-400 bg-purple-500/10">BETA</Badge>
             </div>
           </div>
           <div className="text-right">
             <div className="text-sm font-bold text-slate-500 uppercase">Global Rank</div>
             <div className="text-3xl lg:text-4xl font-black text-yellow-500">#{globalRank || '-'}</div>
           </div>
        </div>

        {/* Main Content Area: Fills remaining height */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6">

             {/* Left Side (8 cols) - Flex Column */}
             <div className="col-span-1 md:col-span-12 lg:col-span-8 flex flex-col gap-4 h-full min-h-0">
                  
                  {/* Top: Achievements (Moved Higher) */}
                  <div className="h-[160px] shrink-0">
                     <AchievementPreview 
                        badges={userStats.badges} 
                        achievementDisplay={ACHIEVEMENT_DISPLAY} 
                     />
                  </div>

                  {/* Bottom: Skill Matrix (Smaller, Fills Remaining) */}
                  <div className="flex-1 min-h-0 bg-slate-900/20 border border-white/5 rounded-3xl p-4 lg:p-6 backdrop-blur-sm relative flex flex-col text-center">
                     <div className="flex flex-col items-center mb-8">
                        <h2 className="text-2xl font-black italic text-white uppercase tracking-tighter">
                          Neural Skill Matrix
                        </h2>
                        <div className="h-1 w-20 bg-purple-500/50 blur-[1px] mt-2 rounded-full" />
                     </div>
                     <div className="flex-1 min-h-0 relative">
                        {/* Wrapper for absolute positioning of chart if needed, or just flex-1 */}
                        <SkillMastery skills={skills} />
                     </div>
                  </div>
             </div>

             {/* Right Side (4 cols) - Full Height */}
             <div className="col-span-1 md:col-span-12 lg:col-span-4 h-full min-h-0 flex flex-col">
                 <div className="h-full">
                     <RegionalStandings 
                        rank={globalRank}
                        totalUsers={totalUsers}
                        currentUserId={user?._id}
                        leaderboard={leaderboard}
                     />
                 </div>
             </div>

        </div>
      </div>
    </main>
  );
}

// Glassmorphism Card Component (Updated)
function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={`backdrop-blur-md bg-slate-900/40 border border-white/5 rounded-2xl p-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}

// Removed old MagneticBadge, helper components replaced
