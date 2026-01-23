"use client";

import { useCurrentUser, useProgress } from '@/hooks/use-current-user';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { Target, Gamepad2, Zap, Clock, Star, TrendingUp, Play, ChevronRight, Flame, Activity, Shield, Brain, type LucideIcon } from "lucide-react";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';

// --- Stat Pill Component ---
const StatPill = ({ icon: Icon, label, value, color = "purple" }: { icon: LucideIcon; label: string; value: string | number; color?: string }) => {
  const colors: Record<string, string> = {
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    yellow: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  };
  return (
    <div className={`flex items-center gap-3 px-6 py-3 rounded-full border ${colors[color]}`}>
      <Icon size={20} />
      <span className="text-base font-mono uppercase tracking-wide">{label}:</span>
      <span className="text-lg font-black text-white">{value}</span>
    </div>
  );
};

// --- Hub Teaser Card Component ---
const HubTeaser = ({ 
  title, 
  subtitle,
  icon: Icon, 
  stats, 
  ctaLabel,
  href,
  color = "purple",
  liveIndicator
}: { 
  title: string;
  subtitle: string;
  icon: LucideIcon;
  stats: { label: string; value: string }[];
  ctaLabel: string;
  href: string;
  color?: "purple" | "emerald" | "orange";
  liveIndicator?: string;
}) => {
  const colorSchemes = {
    purple: {
      glow: "from-purple-500/10",
      border: "hover:border-purple-500/30",
      icon: "text-purple-400",
      button: "hover:bg-purple-600 hover:border-purple-500",
      pulse: "bg-purple-500",
      accent: "via-purple-500",
    },
    emerald: {
      glow: "from-emerald-500/10",
      border: "hover:border-emerald-500/30",
      icon: "text-emerald-400",
      button: "hover:bg-emerald-600 hover:border-emerald-500",
      pulse: "bg-emerald-500",
      accent: "via-emerald-500",
    },
    orange: {
      glow: "from-orange-500/10",
      border: "hover:border-orange-500/30",
      icon: "text-orange-400",
      button: "hover:bg-orange-600 hover:border-orange-500",
      pulse: "bg-orange-500",
      accent: "via-orange-500",
    },
  };
  const scheme = colorSchemes[color];

  return (
    <Link href={href} className="block h-full group">
      <div className={`relative h-full flex flex-col items-center justify-between p-8 lg:p-10 border border-white/5 ${scheme.border} transition-all rounded-[2.5rem] bg-slate-900/40 backdrop-blur-sm overflow-hidden`}>
        
        {/* Background Glow Effect */}
        <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${scheme.glow} to-transparent blur-[80px] group-hover:scale-150 transition-all duration-700`} />
        
        {/* Header */}
        <div className="text-center z-10 w-full">
          <div className="flex items-center justify-center gap-2 mb-2">
            {liveIndicator && (
              <span className={`w-2.5 h-2.5 rounded-full ${scheme.pulse} animate-pulse shadow-lg`} />
            )}
            <p className="text-base font-mono text-slate-500 tracking-[0.3em] uppercase">{subtitle}</p>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black italic text-white uppercase tracking-tight">{title}</h2>
          <div className={`h-[2px] w-16 bg-gradient-to-r from-transparent ${scheme.accent} to-transparent mx-auto mt-3`} />
        </div>

        {/* Center Icon & Stats */}
        <div className="flex flex-col items-center gap-6 z-10 py-8 lg:py-12">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 3 }}
            className={`p-6 lg:p-8 rounded-3xl bg-white/5 border border-white/10 group-hover:border-${color}-500/30 transition-all shadow-2xl`}
          >
            <Icon size={64} className={`${scheme.icon} drop-shadow-lg`} />
          </motion.div>
          
          {/* Live Stats Feed */}
          <div className="flex flex-col items-center gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2 text-center"
              >
                <span className={`text-base font-mono ${scheme.icon} uppercase tracking-widest`}>{s.label}:</span>
                <span className="text-lg font-black text-white">{s.value}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <button className={`w-full py-5 bg-white/5 border border-white/10 rounded-2xl text-base font-black tracking-[0.2em] uppercase ${scheme.button} group-hover:text-white transition-all z-10 flex items-center justify-center gap-3`}>
          <Play size={18} fill="currentColor" />
          {ctaLabel}
        </button>
      </div>
    </Link>
  );
};

// --- Mini Activity Card ---
const ActivityCard = ({ icon: Icon, title, value, trend, color }: { icon: LucideIcon; title: string; value: string; trend?: string; color: string }) => (
  <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 flex items-center gap-4 hover:border-white/10 transition-all group">
    <div className={`p-4 rounded-xl bg-${color}-500/10 border border-${color}-500/20 group-hover:scale-110 transition-transform`}>
      <Icon size={32} className={`text-${color}-400`} />
    </div>
    <div className="flex-1">
      <p className="text-base font-mono text-slate-500 uppercase tracking-widest">{title}</p>
      <p className="text-3xl font-black text-white">{value}</p>
    </div>
    {trend && (
      <div className="flex items-center gap-1 text-emerald-400 text-base font-bold">
        <TrendingUp size={18} />
        {trend}
      </div>
    )}
  </div>
);

export default function CommandDashboard() {
  const { user, isLoading } = useCurrentUser();
  const progress = useProgress();
  const { t } = useI18n();
  
  // Fetch real game stats from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 });
  
  // Calculate real stats
  const currentXP = progress?.totalXP || 0;
  const streak = progress?.currentStreak || 0;
  const completedLevels = gameStats?.stats?.completedLevels || 0;
  const totalStars = gameStats?.stats?.totalStars || 0;
  
  // Calculate rank
  const userRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const globalRank = userRank >= 0 ? `#${userRank + 1}` : "#-";
  
  // Calculate sector progress based on completed levels
  const sectorAlphaProgress = Math.min(100, Math.round((completedLevels / 10) * 100));
  const sectorBetaProgress = completedLevels > 10 ? Math.min(100, Math.round(((completedLevels - 10) / 10) * 100)) : 0;
  const sectorGammaProgress = completedLevels > 20 ? Math.min(100, Math.round(((completedLevels - 20) / 10) * 100)) : 0;
  const sectorDeltaProgress = completedLevels > 30 ? Math.min(100, Math.round(((completedLevels - 30) / 7) * 100)) : 0;
  const overallProgress = Math.round((completedLevels / 37) * 100);

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-950">
        <div className="flex items-center gap-3 text-slate-400">
          <Activity className="animate-pulse" size={24} />
          <span className="text-base font-mono">{t.commandCenter.loading}</span>
        </div>
      </div>
    );
  }

  // Determine sector statuses
  const getSectorStatus = (progress: number, prevProgress: number) => {
    if (progress > 0) return prevProgress >= 100 ? t.commandCenter.active : t.commandCenter.inProgress;
    return t.commandCenter.locked;
  };

  const sectors = [
    { name: t.commandCenter.sectorAlpha, progress: sectorAlphaProgress, status: sectorAlphaProgress > 0 ? t.commandCenter.active : t.commandCenter.locked },
    { name: t.commandCenter.sectorBeta, progress: sectorBetaProgress, status: getSectorStatus(sectorBetaProgress, sectorAlphaProgress) },
    { name: t.commandCenter.sectorGamma, progress: sectorGammaProgress, status: getSectorStatus(sectorGammaProgress, sectorBetaProgress) },
    { name: t.commandCenter.sectorDelta, progress: sectorDeltaProgress, status: getSectorStatus(sectorDeltaProgress, sectorGammaProgress) },
  ];

  return (
    <div className="min-h-screen w-full p-6 lg:p-10 flex flex-col gap-8 bg-slate-950">
      
      {/* 1. System Header */}
      <header className="flex flex-col items-center pt-4 pb-2">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
          <span className="text-sm font-mono text-emerald-400 tracking-[0.3em] uppercase">{t.commandCenter.systemsOnline}</span>
        </div>
        <h1 className="text-4xl lg:text-7xl font-black italic tracking-tighter text-white uppercase leading-tight text-center">
          {t.commandCenter.title.split(' ')[0]} <span className="text-purple-500">{t.commandCenter.title.split(' ').slice(1).join(' ')}</span>
        </h1>
        
        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <StatPill icon={Zap} label={t.commandCenter.xp} value={currentXP} color="purple" />
          <StatPill icon={Flame} label={t.commandCenter.streak} value={`${streak}d`} color="orange" />
          <StatPill icon={Star} label={t.commandCenter.stars} value={totalStars} color="yellow" />
          <StatPill icon={Shield} label={t.commandCenter.rank} value={globalRank} color="emerald" />
        </div>
      </header>

      {/* 2. Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        
        {/* Left Column: Neural Summary (4 cols) */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          
          {/* Neural Health Overview */}
          <div className="bg-slate-900/40 border border-white/5 rounded-[2rem] p-6 lg:p-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm font-mono text-purple-400 tracking-[0.3em] uppercase mb-1">{t.commandCenter.neuralSync}</p>
                <h3 className="text-2xl font-black italic text-white uppercase">{t.commandCenter.statusReport}</h3>
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-purple-400">{overallProgress}%</p>
                <p className="text-sm font-mono text-slate-500 uppercase">{t.commandCenter.overall}</p>
              </div>
            </div>
            
            {/* Sector Progress Bars */}
            <div className="space-y-6">
              {sectors.map((sector, i) => (
                <div key={sector.name} className="group">
                  <div className="flex justify-between text-sm font-bold uppercase mb-2 tracking-widest">
                    <span className={sector.status === t.commandCenter.active ? 'text-white' : sector.status === t.commandCenter.inProgress ? 'text-slate-300' : 'text-slate-600'}>
                      {sector.name}
                    </span>
                    <span className={sector.status === t.commandCenter.active ? 'text-purple-400' : sector.status === t.commandCenter.inProgress ? 'text-blue-400' : 'text-slate-700'}>
                      {sector.progress}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${sector.progress}%` }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className={`h-full rounded-full ${
                        sector.status === t.commandCenter.active 
                          ? 'bg-purple-500 shadow-[0_0_10px_#a855f7]' 
                          : sector.status === t.commandCenter.inProgress
                            ? 'bg-blue-500 shadow-[0_0_10px_#3b82f6]'
                            : 'bg-slate-700'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <ActivityCard icon={Brain} title={t.commandCenter.lessons} value={`${completedLevels}`} color="purple" />
            <ActivityCard icon={Clock} title={t.commandCenter.time} value="2.5h" trend="+15%" color="blue" />
          </div>
        </div>

        {/* Right Section: Hub Teasers (8 cols) */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          
          {/* Hub Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
            <HubTeaser
              title={t.commandCenter.gameHub}
              subtitle={t.commandCenter.simulationActive}
              icon={Gamepad2}
              stats={[
                { label: t.commandCenter.levelsCleared, value: `${completedLevels}/37` },
                { label: t.commandCenter.bestTime, value: "2:45" },
                { label: t.commandCenter.highScore, value: `${currentXP} XP` },
              ]}
              ctaLabel={t.commandCenter.enterSimulation}
              href="/game-hub"
              color="emerald"
              liveIndicator="live"
            />
            <HubTeaser
              title={t.commandCenter.missionHub}
              subtitle={t.commandCenter.protocolPending}
              icon={Target}
              stats={[
                { label: t.commandCenter.activeMission, value: `Node 1-${Math.min(completedLevels + 1, 10)}` },
                { label: t.commandCenter.xpReward, value: "+150 XP" },
                { label: t.commandCenter.difficulty, value: "Medium" },
              ]}
              ctaLabel={t.commandCenter.accessProtocols}
              href="/missions"
              color="orange"
              liveIndicator="live"
            />
          </div>

          {/* Next Objective Banner */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-purple-900/30 via-slate-900/50 to-slate-900/30 border border-purple-500/20 rounded-[2rem] p-6 lg:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <svg width="100%" height="100%">
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
            
            <div className="z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <p className="text-xs font-mono text-orange-400 tracking-[0.3em] uppercase">{t.commandCenter.priorityTask}</p>
              </div>
              <h4 className="text-xl lg:text-3xl font-black italic text-white uppercase leading-relaxed">{t.commandCenter.nextObjective}</h4>
              <p className="text-base font-mono text-slate-400 mt-1">{t.commandCenter.sectorBeta} Logic Nodes</p>
              <div className="flex items-center gap-4 mt-4">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">+200 XP</span>
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{t.commandCenter.estTime} 15 min</span>
              </div>
            </div>
            
            <Link 
              href="/missions"
              className="z-10 px-8 lg:px-12 py-5 bg-purple-600 rounded-2xl font-black text-white text-sm uppercase tracking-[0.25em] shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:bg-purple-500 hover:scale-105 transition-all flex items-center gap-3 shrink-0"
            >
              {t.commandCenter.initialize} <ChevronRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
