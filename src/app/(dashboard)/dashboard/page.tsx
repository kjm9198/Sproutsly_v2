"use client";

import { useCurrentUser, useProgress } from '@/hooks/use-current-user';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { 
  Target, Gamepad2, Zap, Star, TrendingUp, Play, ChevronRight, 
  Flame, Activity, Shield, Brain, Keyboard, Terminal, Award, 
  CheckCircle2, RotateCcw, type LucideIcon 
} from "lucide-react";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';
import { Skeleton } from '@/components/ui/skeleton';

// ============================================
// SKELETON LOADERS
// ============================================

const DashboardSkeleton = () => (
  <div className="flex-1 w-full p-4 lg:p-8 max-w-7xl mx-auto">
    <div className="flex flex-col items-center pt-6 pb-8">
      <Skeleton className="h-4 w-48 mb-4 bg-slate-800" />
      <Skeleton className="h-12 w-96 mb-6 bg-slate-800" />
      <div className="flex gap-3">
        <Skeleton className="h-10 w-32 bg-slate-800" />
        <Skeleton className="h-10 w-32 bg-slate-800" />
        <Skeleton className="h-10 w-32 bg-slate-800" />
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 space-y-6">
        <Skeleton className="h-64 w-full bg-slate-800/50" />
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-40 w-full bg-slate-800/50" />
          <Skeleton className="h-40 w-full bg-slate-800/50" />
        </div>
      </div>
      <div className="lg:col-span-4 space-y-6">
        <Skeleton className="h-80 w-full bg-slate-800/50" />
        <Skeleton className="h-48 w-full bg-slate-800/50" />
      </div>
    </div>
  </div>
);

// ============================================
// MINI WPM SPARKLINE CHART
// ============================================

const WpmSparkline = ({ data, height = 60 }: { data: number[]; height?: number }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-slate-600 text-xs font-mono">
        NO DATA YET
      </div>
    );
  }

  const maxWpm = Math.max(...data, 1);
  const minWpm = Math.min(...data);
  const range = maxWpm - minWpm || 1;
  
  const points = data.map((wpm, i) => {
    const x = (i / (data.length - 1 || 1)) * 100;
    const y = 100 - ((wpm - minWpm) / range) * 80 - 10;
    return `${x},${y}`;
  }).join(' ');

  const avgWpm = Math.round(data.reduce((a, b) => a + b, 0) / data.length);
  const trend = data.length > 1 ? data[data.length - 1] - data[0] : 0;

  return (
    <div className="relative w-full" style={{ height }}>
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="wpmGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={`0,100 ${points} 100,100`} fill="url(#wpmGradient)" />
        <polyline points={points} fill="none" stroke="rgb(168, 85, 247)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {data.length > 0 && (
          <circle cx={100} cy={100 - ((data[data.length - 1] - minWpm) / range) * 80 - 10} r="3" fill="rgb(168, 85, 247)" className="animate-pulse" />
        )}
      </svg>
      <div className="absolute top-0 right-0 text-right">
        <div className="text-2xl font-black text-white">{avgWpm}</div>
        <div className="text-[10px] font-mono text-slate-500 uppercase">AVG WPM</div>
      </div>
      <div className="absolute bottom-0 right-0 flex items-center gap-1">
        {trend !== 0 && (
          <span className={`text-xs font-bold ${trend > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {trend > 0 ? '+' : ''}{trend}
          </span>
        )}
        <TrendingUp size={12} className={trend >= 0 ? 'text-emerald-400' : 'text-red-400 rotate-180'} />
      </div>
    </div>
  );
};

// ============================================
// ACCURACY GAUGE
// ============================================

const AccuracyGauge = ({ value }: { value: number }) => {
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  const isSecured = value >= 95;
  
  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="rgb(30, 41, 59)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r="40" fill="none"
          stroke={isSecured ? "rgb(52, 211, 153)" : "rgb(168, 85, 247)"}
          strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000"
          style={{ filter: isSecured ? 'drop-shadow(0 0 8px rgb(52, 211, 153))' : 'drop-shadow(0 0 8px rgb(168, 85, 247))' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-2xl font-black ${isSecured ? 'text-emerald-400' : 'text-white'}`}>{value}%</span>
        <span className={`text-[8px] font-mono uppercase tracking-widest ${isSecured ? 'text-emerald-400' : 'text-slate-500'}`}>
          {isSecured ? 'SECURED' : 'ACCURACY'}
        </span>
      </div>
    </div>
  );
};

// ============================================
// SECTOR PROGRESS BAR
// ============================================

const SectorProgressBar = ({ name, progress, status, color = "purple", delay = 0 }: { 
  name: string; progress: number; status: "active" | "in-progress" | "locked"; color?: "purple" | "blue" | "emerald" | "orange"; delay?: number;
}) => {
  const colors = {
    purple: { bar: "bg-purple-500", glow: "shadow-[0_0_10px_#a855f7]", text: "text-purple-400" },
    blue: { bar: "bg-blue-500", glow: "shadow-[0_0_10px_#3b82f6]", text: "text-blue-400" },
    emerald: { bar: "bg-emerald-500", glow: "shadow-[0_0_10px_#10b981]", text: "text-emerald-400" },
    orange: { bar: "bg-orange-500", glow: "shadow-[0_0_10px_#f97316]", text: "text-orange-400" },
  };
  const scheme = colors[color];
  const isActive = status === "active" || status === "in-progress";
  
  return (
    <div className="group">
      <div className="flex justify-between text-xs font-bold uppercase mb-1.5 tracking-widest">
        <span className={isActive ? 'text-white' : 'text-slate-600'}>{name}</span>
        <span className={isActive ? scheme.text : 'text-slate-700'}>{progress}%</span>
      </div>
      <div className="h-2 bg-slate-800/80 rounded-none overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, delay }}
          className={`h-full rounded-none ${isActive ? `${scheme.bar} ${scheme.glow}` : 'bg-slate-700'}`}
        />
      </div>
    </div>
  );
};

// ============================================
// RECENT ACTIVITY ITEM
// ============================================

const RecentActivityItem = ({ icon: Icon, title, subtitle, value, href, color = "purple" }: { 
  icon: LucideIcon; title: string; subtitle: string; value?: string; href?: string; color?: string;
}) => {
  const Content = () => (
    <div className="flex items-center gap-3 p-3 bg-slate-900/40 border border-white/5 hover:border-white/10 transition-all group cursor-pointer">
      <div className={`p-2 rounded-none bg-${color}-500/10 border border-${color}-500/20`}>
        <Icon size={16} className={`text-${color}-400`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-white truncate">{title}</p>
        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{subtitle}</p>
      </div>
      {value && <span className="text-xs font-bold text-slate-400">{value}</span>}
      <ChevronRight size={14} className="text-slate-600 group-hover:text-white transition-colors" />
    </div>
  );
  if (href) return <Link href={href}><Content /></Link>;
  return <Content />;
};

// ============================================
// STAT PILL
// ============================================

const StatPill = ({ icon: Icon, label, value, color = "purple" }: { icon: LucideIcon; label: string; value: string | number; color?: string }) => {
  const colors: Record<string, string> = {
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    yellow: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  };
  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-none border ${colors[color]}`}>
      <Icon size={16} />
      <span className="text-xs font-mono uppercase tracking-wide">{label}:</span>
      <span className="text-sm font-black text-white">{value}</span>
    </div>
  );
};

// ============================================
// SERVICE RECORD CARD (Profile)
// ============================================

const ServiceRecordCard = ({ user, progress, rank, typingStats, gameStats }: { 
  user: any; progress: any; rank: string; typingStats: any; gameStats: any;
}) => {
  const getRankTitle = (xp: number) => {
    if (xp >= 10000) return "NEURAL ARCHITECT";
    if (xp >= 5000) return "CODE COMMANDER";
    if (xp >= 2000) return "NEON OPERATOR";
    if (xp >= 500) return "SECTOR AGENT";
    return "CADET";
  };
  const getRankColor = (xp: number) => {
    if (xp >= 10000) return "text-yellow-400";
    if (xp >= 5000) return "text-purple-400";
    if (xp >= 2000) return "text-blue-400";
    if (xp >= 500) return "text-emerald-400";
    return "text-slate-400";
  };

  const totalXP = progress?.totalXP || 0;
  const rankTitle = getRankTitle(totalXP);
  const rankColor = getRankColor(totalXP);
  const thresholds = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500];
  const currentLevel = progress?.currentLevel || 1;
  const nextThreshold = thresholds[currentLevel] || 10000;
  const prevThreshold = thresholds[currentLevel - 1] || 0;
  const xpProgress = ((totalXP - prevThreshold) / (nextThreshold - prevThreshold)) * 100;
  const typingCount = typingStats?.totalTests || 0;
  const playgroundCount = gameStats?.stats?.completedLevels || 0;
  const topSpec = typingCount > playgroundCount ? "PYTHON TYPIST" : "CODE ENGINEER";

  return (
    <div className="bg-slate-900/60 border border-white/5 p-6 space-y-6">
      <div className="flex items-start gap-4">
        {user?.avatar ? (
          <img src={user.avatar} alt="Avatar" className="w-14 h-14 rounded-none border border-white/10" />
        ) : (
          <div className="w-14 h-14 rounded-none bg-slate-800 border border-white/10 flex items-center justify-center text-xl font-black text-white">
            {user?.displayName?.[0] || "U"}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-lg font-black text-white uppercase truncate">{user?.displayName || "Agent"}</p>
          <p className={`text-xs font-mono ${rankColor} uppercase tracking-widest`}>{rankTitle}</p>
          <p className="text-[10px] font-mono text-slate-600 uppercase mt-1">GLOBAL RANK: {rank}</p>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest mb-1">
          <span className="text-slate-500">LEVEL {currentLevel}</span>
          <span className="text-purple-400">{totalXP} / {nextThreshold} XP</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-none overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(xpProgress, 100)}%` }} className="h-full bg-purple-500 shadow-[0_0_10px_#a855f7]" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-slate-800/50 border border-white/5">
          <Flame size={18} className="mx-auto mb-1 text-orange-400" />
          <p className="text-lg font-black text-white">{progress?.currentStreak || 0}d</p>
          <p className="text-[9px] font-mono text-slate-500 uppercase">STREAK</p>
        </div>
        <div className="text-center p-3 bg-slate-800/50 border border-white/5">
          <Star size={18} className="mx-auto mb-1 text-emerald-400" />
          <p className="text-lg font-black text-white">{gameStats?.stats?.totalStars || 0}</p>
          <p className="text-[9px] font-mono text-slate-500 uppercase">NODES</p>
        </div>
        <div className="text-center p-3 bg-slate-800/50 border border-white/5">
          <Award size={18} className="mx-auto mb-1 text-emerald-400" />
          <p className="text-lg font-black text-white">{gameStats?.achievements?.length || 0}</p>
          <p className="text-[9px] font-mono text-slate-500 uppercase">MEDALS</p>
        </div>
      </div>

      <div className="pt-4 border-t border-white/5">
        <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest mb-2">SPECIALIZATION</p>
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-cyan-400" />
          <span className="text-sm font-bold text-cyan-400">{topSpec}</span>
        </div>
      </div>

      <Link href="/profile" className="block w-full py-3 text-center bg-white/5 border border-white/10 hover:bg-purple-500/10 hover:border-purple-500/30 transition-all text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-purple-400">
        VIEW SERVICE RECORD
      </Link>
    </div>
  );
};

// ============================================
// MAIN DASHBOARD
// ============================================

export default function CommandDashboard() {
  const { user, isLoading: userLoading } = useCurrentUser();
  const progress = useProgress();
  const { t } = useI18n();
  
  // Fetch real data from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 });
  const typingStats = useQuery(api.typewriter.getTypingStats);
  const typingHistory = useQuery(api.typewriter.getTypingHistory, { limit: 10 });
  const gameProgression = useQuery(api.functions.getGameProgression);
  
  // Calculate stats
  const currentXP = progress?.totalXP || 0;
  const streak = progress?.currentStreak || 0;
  const completedLevels = gameStats?.stats?.completedLevels || 0;
  const totalStars = gameStats?.stats?.totalStars || 0;
  
  // Calculate rank
  const userRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const globalRank = userRank >= 0 ? `#${userRank + 1}` : "#-";
  
  // Sector progress
  const sectorAlphaProgress = Math.min(100, Math.round((completedLevels / 10) * 100));
  const sectorBetaProgress = completedLevels > 10 ? Math.min(100, Math.round(((completedLevels - 10) / 10) * 100)) : 0;
  const sectorGammaProgress = completedLevels > 20 ? Math.min(100, Math.round(((completedLevels - 20) / 10) * 100)) : 0;

  // WPM data for sparkline (last 10 sessions)
  const wpmData = typingHistory?.map(r => r.wpm).reverse() || [];
  
  // Recent game levels
  const recentLevels = gameProgression?.slice(-3).reverse() || [];

  // Loading state
  if (userLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="flex-1 w-full p-4 lg:p-8 max-w-7xl mx-auto">
      
      {/* 1. System Header */}
      <header className="flex flex-col items-center pt-4 pb-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2.5 h-2.5 rounded-none bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
          <span className="text-xs font-mono text-emerald-400 tracking-[0.3em] uppercase">{t.commandCenter.systemsOnline}</span>
        </div>
        <h1 className="text-3xl lg:text-5xl font-black italic tracking-tighter text-white uppercase leading-tight text-center mb-4">
          {t.commandCenter.title.split(' ')[0]} <span className="text-purple-500">{t.commandCenter.title.split(' ').slice(1).join(' ')}</span>
        </h1>
        
        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center gap-2">
          <StatPill icon={Zap} label="XP" value={currentXP} color="purple" />
          <StatPill icon={Flame} label="STREAK" value={`${streak}d`} color="orange" />
          <StatPill icon={Star} label="NODES" value={totalStars} color="emerald" />
          <StatPill icon={Shield} label="RANK" value={globalRank} color="emerald" />
        </div>
      </header>

      {/* 2. Main Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ========== LEFT COLUMN (8 cols) ========== */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Row 1: Telemetry Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Widget A: Typewriter Telemetry */}
            <div className="bg-slate-900/60 border border-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Keyboard size={18} className="text-purple-400" />
                  <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">TYPEWRITER TELEMETRY</span>
                </div>
                <Link href="/typewriter" className="text-[10px] font-bold text-slate-500 hover:text-purple-400 uppercase tracking-widest transition-colors">
                  OPEN →
                </Link>
              </div>
              
              {/* WPM Sparkline */}
              <div className="h-20 mb-4">
                <WpmSparkline data={wpmData} height={80} />
              </div>
              
              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                <div className="text-center">
                  <p className="text-lg font-black text-white">{typingStats?.bestWpm || 0}</p>
                  <p className="text-[9px] font-mono text-slate-500 uppercase">PEAK WPM</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-black text-white">{typingStats?.totalTests || 0}</p>
                  <p className="text-[9px] font-mono text-slate-500 uppercase">SESSIONS</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-black text-white">{Math.round((typingStats?.totalCharsTyped || 0) / 1000)}k</p>
                  <p className="text-[9px] font-mono text-slate-500 uppercase">CHARS</p>
                </div>
              </div>
            </div>

            {/* Widget B: Accuracy Gauge */}
            <div className="bg-slate-900/60 border border-white/5 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Activity size={18} className="text-emerald-400" />
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">SYSTEM ACCURACY</span>
              </div>
              
              <div className="flex items-center justify-center gap-6">
                <AccuracyGauge value={typingStats?.averageAccuracy || 0} />
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] font-mono text-slate-500 uppercase">BEST</p>
                    <p className="text-xl font-black text-white">{typingStats?.bestAccuracy || 0}%</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-slate-500 uppercase">STATUS</p>
                    <p className={`text-sm font-bold uppercase ${(typingStats?.averageAccuracy || 0) >= 95 ? 'text-emerald-400' : 'text-purple-400'}`}>
                      {(typingStats?.averageAccuracy || 0) >= 95 ? '● OPTIMAL' : '○ TRAINING'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Sector Progress + Playground Activity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Widget C: Sector Progress */}
            <div className="bg-slate-900/60 border border-white/5 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Target size={18} className="text-orange-400" />
                  <span className="text-xs font-mono text-orange-400 uppercase tracking-widest">SECTOR STATUS</span>
                </div>
                <span className="text-sm font-black text-white">{completedLevels}/30</span>
              </div>
              
              <div className="space-y-4">
                <SectorProgressBar name="SECTOR ALPHA" progress={sectorAlphaProgress} status={sectorAlphaProgress > 0 ? "active" : "locked"} color="purple" delay={0} />
                <SectorProgressBar name="SECTOR BETA" progress={sectorBetaProgress} status={sectorBetaProgress > 0 ? "in-progress" : sectorAlphaProgress >= 100 ? "active" : "locked"} color="blue" delay={0.2} />
                <SectorProgressBar name="SECTOR GAMMA" progress={sectorGammaProgress} status={sectorGammaProgress > 0 ? "in-progress" : sectorBetaProgress >= 100 ? "active" : "locked"} color="emerald" delay={0.4} />
              </div>
              
              <Link href="/missions" className="mt-6 flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 hover:bg-orange-500/10 hover:border-orange-500/30 transition-all text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-orange-400">
                <Play size={12} fill="currentColor" /> ACCESS MISSIONS
              </Link>
            </div>

            {/* Widget D: Playground Activity */}
            <div className="bg-slate-900/60 border border-white/5 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Terminal size={18} className="text-cyan-400" />
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">RECENT OPS</span>
                </div>
                <Link href="/playground" className="text-[10px] font-bold text-slate-500 hover:text-cyan-400 uppercase tracking-widest transition-colors">
                  PLAYGROUND →
                </Link>
              </div>
              
              {/* Recent Levels */}
              <div className="space-y-2 mb-4">
                {recentLevels.length > 0 ? (
                  recentLevels.map((level: any, i: number) => (
                    <RecentActivityItem
                      key={level._id || i}
                      icon={level.completed ? CheckCircle2 : RotateCcw}
                      title={`Level ${level.levelId}`}
                      subtitle={level.completed ? `${level.bestStars} Nodes • ${level.xpEarned} XP` : 'IN PROGRESS'}
                      href="/game-hub"
                      color={level.completed ? "emerald" : "blue"}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-600">
                    <Gamepad2 size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-xs font-mono uppercase">NO ACTIVITY YET</p>
                    <p className="text-[10px] text-slate-700 mt-1">Start a mission to begin</p>
                  </div>
                )}
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                <div className="text-center py-2 bg-slate-800/50">
                  <p className="text-lg font-black text-white">{gameStats?.stats?.totalAttempts || 0}</p>
                  <p className="text-[9px] font-mono text-slate-500 uppercase">ATTEMPTS</p>
                </div>
                <div className="text-center py-2 bg-slate-800/50">
                  <p className="text-lg font-black text-white">{gameStats?.stats?.perfectLevels || 0}</p>
                  <p className="text-[9px] font-mono text-slate-500 uppercase">PERFECT</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Quick Access Hubs */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/game-hub" className="group">
              <div className="relative bg-gradient-to-br from-emerald-900/30 via-slate-900/50 to-slate-900/30 border border-emerald-500/20 hover:border-emerald-500/40 p-6 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px] group-hover:scale-150 transition-all" />
                <div className="relative z-10 flex items-center gap-4">
                  <Gamepad2 size={32} className="text-emerald-400" />
                  <div>
                    <p className="text-lg font-black text-white uppercase">{t.commandCenter.gameHub}</p>
                    <p className="text-xs font-mono text-emerald-400">{completedLevels}/37 CLEARED</p>
                  </div>
                  <ChevronRight size={20} className="ml-auto text-emerald-400/50 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
            <Link href="/typewriter" className="group">
              <div className="relative bg-gradient-to-br from-purple-900/30 via-slate-900/50 to-slate-900/30 border border-purple-500/20 hover:border-purple-500/40 p-6 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[60px] group-hover:scale-150 transition-all" />
                <div className="relative z-10 flex items-center gap-4">
                  <Keyboard size={32} className="text-purple-400" />
                  <div>
                    <p className="text-lg font-black text-white uppercase">TYPEWRITER</p>
                    <p className="text-xs font-mono text-purple-400">{typingStats?.averageWpm || 0} AVG WPM</p>
                  </div>
                  <ChevronRight size={20} className="ml-auto text-purple-400/50 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* ========== RIGHT COLUMN (4 cols) ========== */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Service Record (Profile Card) */}
          <ServiceRecordCard user={user} progress={progress} rank={globalRank} typingStats={typingStats} gameStats={gameStats} />

          {/* Next Objective */}
          <div className="bg-gradient-to-br from-orange-900/20 via-slate-900/40 to-slate-900/20 border border-orange-500/20 p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-none bg-orange-500 animate-pulse" />
              <p className="text-[10px] font-mono text-orange-400 tracking-[0.2em] uppercase">PRIORITY OBJECTIVE</p>
            </div>
            <h4 className="text-xl font-black text-white uppercase mb-2">{t.commandCenter.nextObjective}</h4>
            <p className="text-xs font-mono text-slate-500 mb-4">
              {completedLevels < 10 ? "Complete SECTOR ALPHA training" : completedLevels < 20 ? "Advance to SECTOR BETA protocols" : "Master SECTOR GAMMA algorithms"}
            </p>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-mono text-purple-400">+200 XP</span>
              <span className="text-xs font-mono text-slate-600">EST: 15 min</span>
            </div>
            <Link href="/missions" className="block w-full py-3 text-center bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)]">
              INITIALIZE →
            </Link>
          </div>

          {/* Achievements Preview */}
          <div className="bg-slate-900/60 border border-white/5 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award size={18} className="text-yellow-400" />
                <span className="text-xs font-mono text-yellow-400 uppercase tracking-widest">MEDALS</span>
              </div>
              <span className="text-sm font-black text-white">{gameStats?.achievements?.length || 0}/{gameStats?.allAchievements?.length || 0}</span>
            </div>
            
            {/* Achievement Pills */}
            <div className="flex flex-wrap gap-2">
              {(gameStats?.achievements || []).slice(0, 4).map((a: any, i: number) => (
                <div key={i} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                  ◉ {a.achievementId?.replace(/-/g, ' ') || 'MEDAL'}
                </div>
              ))}
              {(!gameStats?.achievements || gameStats.achievements.length === 0) && (
                <p className="text-xs font-mono text-slate-600 py-2">No medals earned yet</p>
              )}
            </div>
            
            <Link href="/profile" className="mt-4 block text-center text-[10px] font-bold text-slate-500 hover:text-yellow-400 uppercase tracking-widest transition-colors">
              VIEW ALL MEDALS →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
