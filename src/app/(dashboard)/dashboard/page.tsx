"use client";

import { useCurrentUser, useProgress } from '@/hooks/use-current-user';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { 
  Target, Gamepad2, Zap, Star, Flame, Keyboard, Terminal, Award, 
  Shield, TrendingUp, Play, Code, ChevronRight
} from "lucide-react";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';
import { Skeleton } from '@/components/ui/skeleton';
import { DashboardShell } from '@/components/layout/dashboard-shell';
import { HubCard, DailyChallenge, QuickStatBar } from '@/components/dashboard/hub-card';
import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';

// ============================================
// SKELETON LOADER
// ============================================

const DashboardSkeleton = () => (
  <DashboardShell maxWidth="full" padding="none">
    <div className="flex flex-col h-full w-full p-4 lg:p-6">
      <div className="flex flex-col items-center py-4">
        <Skeleton className="h-4 w-48 mb-4 bg-slate-800" />
        <Skeleton className="h-10 w-80 mb-4 bg-slate-800" />
        <div className="flex gap-3">
          <Skeleton className="h-8 w-28 bg-slate-800" />
          <Skeleton className="h-8 w-28 bg-slate-800" />
          <Skeleton className="h-8 w-28 bg-slate-800" />
        </div>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 min-h-0">
        <Skeleton className="h-full min-h-[250px] w-full bg-slate-800/50 rounded-sm" />
        <Skeleton className="h-full min-h-[250px] w-full bg-slate-800/50 rounded-sm" />
        <Skeleton className="h-full min-h-[250px] w-full bg-slate-800/50 rounded-sm" />
        <Skeleton className="h-full min-h-[250px] w-full bg-slate-800/50 rounded-sm" />
      </div>
      <Skeleton className="h-20 w-full mt-4 bg-slate-800/50 rounded-sm" />
    </div>
  </DashboardShell>
);

// ============================================
// MINI SPARKLINE FOR TYPEWRITER
// ============================================

const MiniSparkline = ({ data }: { data: number[] }) => {
  if (!data || data.length === 0) return null;
  
  const maxWpm = Math.max(...data, 1);
  const minWpm = Math.min(...data);
  const range = maxWpm - minWpm || 1;
  
  const points = data.map((wpm, i) => {
    const x = (i / (data.length - 1 || 1)) * 100;
    const y = 100 - ((wpm - minWpm) / range) * 80 - 10;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg viewBox="0 0 100 100" className="w-full h-12 opacity-50" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sparkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,100 ${points} 100,100`} fill="url(#sparkGradient)" />
      <polyline points={points} fill="none" stroke="rgb(168, 85, 247)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

// ============================================
// DAILY LEVEL ROTATION (Based on date)
// ============================================

const getDailyLevel = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  const levels = [
    { id: "alpha-1", name: "Level A-1: First Steps" },
    { id: "alpha-2", name: "Level A-2: Variables" },
    { id: "alpha-3", name: "Level A-3: Loops" },
    { id: "alpha-4", name: "Level A-4: Conditions" },
    { id: "alpha-5", name: "Level A-5: Functions" },
    { id: "alpha-6", name: "Level A-6: Lists" },
    { id: "alpha-7", name: "Level A-7: Strings" },
  ];
  return levels[dayOfYear % levels.length];
};

// ============================================
// MAIN DASHBOARD
// ============================================

export default function CommandDashboard() {
  const { user, isLoading: userLoading } = useCurrentUser();
  const progress = useProgress();
  const { t } = useI18n();
  
  // Anime.js refs and state
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const challengeRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [animationReady, setAnimationReady] = useState(false);
  
  // Fetch real data from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 });
  const typingStats = useQuery(api.typewriter.getTypingStats);
  const typingHistory = useQuery(api.typewriter.getTypingHistory, { limit: 10 });
  
  // Calculate stats
  const currentXP = progress?.totalXP || 0;
  const streak = progress?.currentStreak || 0;
  const completedLevels = gameStats?.stats?.completedLevels || 0;
  const totalStars = gameStats?.stats?.totalStars || 0;
  const totalMissions = 0; // TODO: Connect to missions system
  
  // Calculate rank
  const userRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const globalRank = userRank >= 0 ? `#${userRank + 1}` : "#-";
  
  // WPM data for sparkline
  const wpmData = typingHistory?.map(r => r.wpm).reverse() || [];
  const avgWpm = wpmData.length > 0 ? Math.round(wpmData.reduce((a, b) => a + b, 0) / wpmData.length) : 0;
  
  // Daily challenge
  const dailyLevel = getDailyLevel();
  const dailyPlaysRemaining = 3; // TODO: Track in database
  const isSubscribed = user?.subscription?.status === "active";

  // Anime.js stagger animation on mount
  useEffect(() => {
    if (userLoading || !gridRef.current) return;
    
    // Small delay to ensure DOM is ready
    const timeout = setTimeout(() => {
      setAnimationReady(true);
      
      // Stagger animation for hub cards - fly in from edges
      const cards = gridRef.current?.querySelectorAll('.hub-card');
      if (cards && cards.length > 0) {
        anime({
          targets: cards,
          translateY: [60, 0],
          translateX: (_el: Element, i: number) => [i % 2 === 0 ? -40 : 40, 0],
          opacity: [0, 1],
          scale: [0.95, 1],
          duration: 800,
          delay: anime.stagger(120, { start: 200 }),
          easing: 'easeOutExpo',
        });
      }
      
      // Header fade in
      if (headerRef.current) {
        anime({
          targets: headerRef.current,
          opacity: [0, 1],
          translateY: [-30, 0],
          duration: 600,
          easing: 'easeOutQuad',
        });
      }
      
      // Challenge banner slide up
      if (challengeRef.current) {
        anime({
          targets: challengeRef.current,
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 700,
          delay: 600,
          easing: 'easeOutExpo',
        });
      }
      
      // Footer fade in
      if (footerRef.current) {
        anime({
          targets: footerRef.current,
          opacity: [0, 1],
          duration: 500,
          delay: 800,
          easing: 'easeOutQuad',
        });
      }
    }, 50);
    
    return () => clearTimeout(timeout);
  }, [userLoading]);

  // Loading state
  if (userLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <DashboardShell maxWidth="full" padding="none" scrollable={false} className="min-h-screen">
      {/* Enhanced radar grid background */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(168,85,247,0.5) 2px, rgba(168,85,247,0.5) 4px)' }} />
      
      <div className="relative z-10 flex flex-col min-h-screen w-full px-10 py-3">
        {/* 1. Compact Header */}
        <header 
          ref={headerRef}
          className="flex flex-col items-center py-2 shrink-0 mb-3"
          style={{ opacity: animationReady ? 1 : 0 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-none bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
            <span className="text-[10px] font-mono text-emerald-400 tracking-[0.3em] uppercase">
              {t.commandCenter.systemsOnline}
            </span>
          </div>
          <h1 className="text-xl lg:text-2xl xl:text-3xl font-black italic tracking-tighter text-white uppercase leading-tight text-center mb-2">
            {t.commandCenter.title.split(' ')[0]}{' '}
            <span className="text-purple-500">{t.commandCenter.title.split(' ').slice(1).join(' ')}</span>
          </h1>
          
          {/* Quick Stats Bar */}
          <QuickStatBar
            stats={[
              { icon: Zap, label: "XP", value: currentXP, color: "purple" },
              { icon: Flame, label: "STREAK", value: `${streak}d`, color: "orange" },
              { icon: Star, label: "NODES", value: totalStars, color: "emerald" },
              { icon: Shield, label: "RANK", value: globalRank, color: "emerald" },
            ]}
          />
        </header>

        {/* 2. Dynamic Bento Box Grid - Hero Mission Hub */}
        <div 
          ref={gridRef}
          className="flex-1 grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-6 auto-rows-min"
        >
          
          {/* Mission Hub - HERO CARD (2x2 span) */}
          <div className="hub-card dashboard-card 2xl:col-span-2 2xl:row-span-2 min-h-[500px]" style={{ opacity: animationReady ? 1 : 0 }}>
            <HubCard
              title="MISSION HUB"
              subtitle="Training Protocols"
              href="/missions"
              icon={Target}
              accentColor="orange"
              delay={0}
              progress={{
                current: totalMissions,
                max: 30,
                label: "MISSIONS COMPLETE",
              }}
              stats={[
                { label: "ACTIVE", value: "SECTOR α" },
                { label: "XP REWARD", value: "+200" },
                { label: "EST TIME", value: "15m" },
              ]}
              ctaLabel="ACCESS MISSIONS"
              badge={completedLevels < 10 ? "PRIORITY" : undefined}
            />
          </div>

          {/* Game Hub */}
          <div className="hub-card dashboard-card min-h-[240px]" style={{ opacity: animationReady ? 1 : 0 }}>
            <HubCard
              title="GAME HUB"
              subtitle="Code Playground"
              href="/game-hub"
              icon={Gamepad2}
              accentColor="emerald"
              delay={0}
              progress={{
                current: completedLevels,
                max: 37,
                label: "LEVELS CLEARED",
              }}
              stats={[
                { label: "STARS", value: totalStars },
                { label: "PERFECT", value: gameStats?.stats?.perfectLevels || 0 },
                { label: "ATTEMPTS", value: gameStats?.stats?.totalAttempts || 0 },
              ]}
              ctaLabel="ENTER SECTOR"
            />
          </div>

          {/* Typewriter */}
          <div className="hub-card dashboard-card min-h-[240px]" style={{ opacity: animationReady ? 1 : 0 }}>
            <HubCard
              title="TYPEWRITER"
              subtitle="Typing Training"
              href="/typewriter"
              icon={Keyboard}
              accentColor="purple"
              delay={0}
              stats={[
                { label: "AVG WPM", value: avgWpm || typingStats?.averageWpm || 0 },
                { label: "BEST", value: typingStats?.bestWpm || 0 },
                { label: "SESSIONS", value: typingStats?.totalTests || 0 },
              ]}
              ctaLabel="START SESSION"
            >
              {/* Mini sparkline */}
              <div className="mt-2">
                <MiniSparkline data={wpmData} />
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>LAST 10 SESSIONS</span>
                  <span className="flex items-center gap-1">
                    {wpmData.length > 1 && (
                      <>
                        <TrendingUp size={10} className={wpmData[wpmData.length - 1] >= wpmData[0] ? "text-emerald-400" : "text-red-400 rotate-180"} />
                        <span className={wpmData[wpmData.length - 1] >= wpmData[0] ? "text-emerald-400" : "text-red-400"}>
                          {wpmData[wpmData.length - 1] >= wpmData[0] ? "+" : ""}{wpmData[wpmData.length - 1] - wpmData[0]} WPM
                        </span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </HubCard>
          </div>

          {/* Playground */}
          <div className="hub-card dashboard-card min-h-[240px]" style={{ opacity: animationReady ? 1 : 0 }}>
            <HubCard
              title="PLAYGROUND"
              subtitle="Code Experiments"
              href="/playground"
              icon={Terminal}
              accentColor="blue"
              delay={0}
              ctaLabel="OPEN TERMINAL"
            >
              <div className="space-y-3 mt-2">
                <div className="flex items-center gap-3 p-3 bg-slate-800/50 border border-white/5 rounded-sm">
                  <Code size={16} className="text-blue-400" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white">Sandbox Mode</p>
                    <p className="text-[10px] font-mono text-slate-500">Write & test Python code</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-800/50 border border-white/5 rounded-sm">
                  <Play size={16} className="text-emerald-400" />
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white">Instant Execution</p>
                    <p className="text-[10px] font-mono text-slate-500">Real Python environment</p>
                  </div>
                </div>
              </div>
            </HubCard>
          </div>

          {/* Daily Challenge - Single Card */}
          <div className="hub-card dashboard-card min-h-[240px]" ref={challengeRef} style={{ opacity: animationReady ? 1 : 0 }}>
            <Link href={dailyLevel.id ? `/game-hub/${dailyLevel.id}` : "/game-hub"} className="block h-full group">
              <div className="relative h-full flex flex-col overflow-hidden rounded-sm border border-purple-500/30 bg-gradient-to-br from-purple-950/40 via-slate-900/60 to-slate-900/40 backdrop-blur-xl transition-all duration-300 hover:border-purple-500/50">
                <div className="absolute top-0 right-0 w-40 h-40 blur-[80px] rounded-full bg-purple-500/10 transition-all duration-500 group-hover:bg-purple-500/20" />
                <div className="relative z-10 h-full flex flex-col justify-between p-4 lg:p-5">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-sm bg-purple-500/20 border border-purple-500/40">
                        <Zap size={20} className="text-purple-400 fill-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white uppercase tracking-tight">DAILY CHALLENGE</h3>
                        <p className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">Today's Mission</p>
                      </div>
                    </div>
                    <p className="text-base font-bold text-white mb-2">{dailyLevel.name}</p>
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-sm ${i < dailyPlaysRemaining ? 'bg-purple-500 shadow-[0_0_8px_#a855f7]' : 'bg-slate-700'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-slate-400">{dailyPlaysRemaining} plays remaining</p>
                  </div>
                  <div className="shrink-0 mt-auto pt-3">
                    <div className="action-button flex items-center justify-center gap-2 py-2.5 rounded-sm font-bold text-xs uppercase tracking-widest text-white bg-purple-600 hover:bg-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all">
                      PLAY NOW
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Global Telemetry - Full Width Bottom */}
          <div className="hub-card dashboard-card 2xl:col-span-4" style={{ opacity: animationReady ? 1 : 0 }}>
            <div className="h-full relative overflow-hidden rounded-sm border border-emerald-500/20 bg-gradient-to-br from-emerald-950/40 via-slate-900/60 to-slate-900/40 backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-40 h-40 blur-[80px] rounded-full bg-emerald-500/10" />
              <div className="relative z-10 h-full flex flex-col p-4 lg:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 rounded-sm bg-emerald-500/10 border border-emerald-500/30">
                    <TrendingUp size={20} className="text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white uppercase tracking-tight">GLOBAL TELEMETRY</h3>
                    <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">Network Status</p>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-3 flex-1">
                  <div className="text-center p-3 bg-slate-800/50 border border-white/5 rounded-sm">
                    <p className="text-2xl font-black text-emerald-400">{streak}</p>
                    <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">Active Streak</p>
                  </div>
                  <div className="text-center p-3 bg-slate-800/50 border border-white/5 rounded-sm">
                    <p className="text-2xl font-black text-white">{totalStars}</p>
                    <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">Total Stars</p>
                  </div>
                  <div className="text-center p-3 bg-slate-800/50 border border-white/5 rounded-sm">
                    <p className="text-2xl font-black text-purple-400">{globalRank}</p>
                    <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">Global Rank</p>
                  </div>
                  <div className="text-center p-3 bg-slate-800/50 border border-white/5 rounded-sm">
                    <p className="text-2xl font-black text-orange-400">{currentXP}</p>
                    <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">Total XP</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
