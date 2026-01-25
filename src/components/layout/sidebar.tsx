"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUI } from "@/context/UIContext";
import { LayoutDashboard, Target, Settings, Pin, PinOff, LogOut, Gamepad2, ShieldAlert, Terminal, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { useI18n } from "@/providers/i18n-provider";

// Group Component for Hierarchy
const SidebarGroup = ({ label, children }: { label?: string; children: React.ReactNode }) => (
  <div className="space-y-4 pt-10 first:pt-6 flex flex-col gap-3">
    {label && (
      <p className="px-6 text-base font-black uppercase tracking-[0.3em] text-slate-500 mb-4">
        {label}
      </p>
    )}
    <div>{children}</div>
  </div>
);

type SidebarIcon = React.ComponentType<{ size?: number; className?: string }>;

// Individual Link Component
const SidebarLink = ({ icon: Icon, label, href, active, sm = false }: { icon: SidebarIcon; label: string; href: string; active: boolean; sm?: boolean }) => {
  return (
    <Link 
      href={href} 
      className={`
        relative flex items-center gap-5 px-5 ${sm ? "py-2.5" : "py-4"} mx-3 rounded-xl transition-all group
        ${active ? 'bg-purple-500/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}
      `}
    >
      {/* Active Glow Bar (Left Edge) */}
      {active && (
          <motion.div 
            layoutId="activeNav" 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-10 w-1.5 bg-purple-500 rounded-r-full shadow-[0_0_15px_#a855f7]" 
          />
      )}
      
      {active && (
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
      )}

      <Icon size={24} className={`transition-all ${active ? 'text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'group-hover:scale-110'}`} />
      
      <span className={`text-base font-bold uppercase tracking-widest transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
        {label}
      </span>
    </Link>
  );
};

export default function Sidebar() {
  const [isHovered, setIsHovered] = useState(false);
  const { isPinned, setIsPinned, isSidebarCollapsed } = useUI();
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  const { t } = useI18n();
  const pathname = usePathname();
  
  // Fetch real game stats for sector progress
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 });

  // Calculate real sector progress (same as dashboard)
  const completedLevels = gameStats?.stats?.completedLevels ?? 0;
  const totalLevels = 30;
  const sectorProgress = totalLevels > 0 ? Math.min(Math.round((completedLevels / totalLevels) * 100), 100) : 0;

  const isAdmin = user?.role === "admin";

  const logicProgress = sectorProgress;
  const syntaxProgress = Math.min(100, gameStats?.stats?.avgScore ?? 0);
  const loopsProgress = completedLevels > 0
    ? Math.min(100, Math.round(((gameStats?.stats?.optimalLevels ?? 0) / completedLevels) * 100))
    : 0;
  const neuralSync = Math.min(100, gameStats?.stats?.avgScore ?? 0);

  const userRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const globalRank = userRank >= 0 ? `#${userRank + 1}` : "#-";

  // The sidebar is "active" (visible) if it's either hovered OR pinned
  const isVisible = isHovered || isPinned;

  return (
    <>
      {/* 1. Invisible Trigger Zone (Left edge 20px) to show sidebar on hover if not pinned */}
      {!isPinned && (
        <div 
          onMouseEnter={() => setIsHovered(true)}
          className="fixed left-0 top-0 bottom-0 w-5 z-50"
        />
      )}

      {/* 2. Main Sidebar - Flex Logic */}
      <motion.aside
        initial={false}
        animate={{ 
          width: isPinned ? (isSidebarCollapsed ? 80 : 280) : 0,
          opacity: isPinned ? 1 : 0,
          scale: isPinned ? 1 : 0.98,
        }}
        onMouseLeave={() => setIsHovered(false)}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`relative flex flex-col border border-white/5 shadow-2xl overflow-hidden shrink-0 h-full rounded-2xl transition-colors duration-500
          ${isPinned ? "bg-slate-900/40 backdrop-blur-md" : "bg-slate-950/20 backdrop-blur-2xl"}`}
      >
        {/* Brand & Pin Toggle */}
        <div className="flex items-center justify-between h-14 px-6 border-b border-white/5 shrink-0">
           <h2 className="text-xl font-black italic tracking-tighter text-white">SPROUTSLY</h2>
          
           <button 
                onClick={() => setIsPinned(!isPinned)}
                className={`p-3 rounded-xl border transition-all ${isPinned ? "bg-purple-600/20 border-purple-500/50 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)]" : "border-white/10 text-slate-500 hover:text-white hover:bg-white/5"}`}
            >
                {isPinned ? <Pin size={20} className="fill-current" /> : <PinOff size={20} />}
            </button>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 flex flex-col">
            
            {/* Operation Hubs */}
            <SidebarGroup label={t.sidebar.operations}>
                <SidebarLink active={pathname === "/dashboard"} icon={LayoutDashboard} label={t.sidebar.commandCenter} href="/dashboard" />
                <SidebarLink active={pathname === "/missions"} icon={Target} label={t.sidebar.missionHub} href="/missions" />
                <SidebarLink active={pathname === "/game-hub"} icon={Gamepad2} label={t.sidebar.gameHub} href="/game-hub" />
              <SidebarLink active={pathname === "/playground"} icon={Terminal} label={t.sidebar.playground} href="/playground" sm />
            </SidebarGroup>

            <div className="px-3 space-y-3">
              <SidebarGroup>
                <SidebarLink active={pathname === "/settings"} icon={Settings} label={t.sidebar.settings} href="/settings" sm />
                {isAdmin && (
                  <>
                    <SidebarLink active={pathname === "/admin"} icon={ShieldAlert} label={t.sidebar.adminConsole} href="/admin" sm />
                    <button
                      onClick={() => {
                        const allLevelIds = [
                          'u1-m01', 'u1-m02', 'u1-m03', 'u1-m04', 'u1-m05',
                          'u1-m06', 'u1-m07', 'u1-m08', 'u1-m09', 'u1-m10'
                        ];
                        // Also include old IDs just in case
                        const legacyIds = ['a-3', 'a-4'];
                        const progress: Record<string, any> = {};
                        [...allLevelIds, ...legacyIds].forEach(id => {
                          progress[id] = {
                            stars: 3,
                            completed: true,
                            xpAwarded: 100,
                            completedAt: new Date().toISOString()
                          };
                        });
                        localStorage.setItem("sproutly-game-progress", JSON.stringify(progress));
                        window.location.reload();
                      }}
                      className="w-full flex items-center gap-5 px-5 py-4 mx-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all text-left group"
                    >
                      <Zap size={24} className="text-amber-400 group-hover:scale-110 transition-transform" />
                      <span className="text-base font-bold uppercase tracking-widest">Unlock Missions</span>
                    </button>
                  </>
                )}
              </SidebarGroup>
            </div>
        </div>

        {/* Profile/Logout Section */}
        <div className="border-t border-white/5 bg-black/20 shrink-0 pb-8">
           {/* Mini Progress HUD */}
           {user && (
               <div className="px-6 pt-4 pb-2">
                   <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-1 text-slate-500">
                      <span>{t.sidebar.sectorProgress}</span>
                      <span className="text-purple-400">{sectorProgress}%</span>
                   </div>
                   <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${sectorProgress}%` }} />
                   </div>
               </div>
           )}

             <div className="px-4 pt-2 space-y-4">
               {/* Live Diagnostics (Neural Sync) */}
               <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 space-y-4 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />

                 <div className="flex justify-between items-end">
                   <p className="text-sm font-bold uppercase tracking-widest text-indigo-400">Neural Sync</p>
                   <p className="text-lg font-black text-white">{neuralSync}%</p>
                 </div>

                 <div className="space-y-2">
                   <SkillBar label="LOGIC" progress={logicProgress} color="bg-emerald-500" />
                   <SkillBar label="SYNTAX" progress={syntaxProgress} color="bg-indigo-500" />
                   <SkillBar label="LOOPS" progress={loopsProgress} color="bg-amber-500" />
                 </div>

                 <div className="pt-2 border-t border-white/5 flex gap-4">
                   <div className="text-center">
                     <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Streak</p>
                     <p className="text-base font-bold text-orange-400">{user?.progress?.currentStreak ?? 0}D</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Rank</p>
                     <p className="text-base font-bold text-blue-400">{globalRank}</p>
                   </div>
                 </div>
               </div>

               {/* Profile Link */}
               <Link
                 href="/profile"
                 className="w-full pt-4 border-t border-white/10 flex items-center justify-between hover:bg-white/5 transition-colors p-3 rounded-xl"
               >
                 <div className="flex items-center gap-4">
                   {user?.avatar ? (
                     <img src={user.avatar} alt="User Avatar" className="h-10 w-10 rounded-full border border-white/10" />
                   ) : (
                     <div className="h-10 w-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-sm text-white font-bold">
                       {user?.displayName?.[0] || "U"}
                     </div>
                   )}
                   <div>
                     <p className="text-base font-bold uppercase tracking-widest text-white">{user?.displayName || "User"}</p>
                     <p className="text-sm font-bold uppercase tracking-widest text-emerald-500 italic">View Cadet File</p>
                   </div>
                 </div>
               </Link>

               {/* Disconnect */}
               <button 
                 onClick={() => signOut()}
                 className="flex items-center gap-4 w-full rounded-xl transition-all hover:bg-red-500/10 hover:text-red-400 group p-3"
               >
                 <div className="h-10 w-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-sm text-white font-bold">
                   <LogOut size={16} />
                 </div>
               
                 <div className="flex-1 text-left overflow-hidden">
                   <div className="text-sm font-bold uppercase tracking-widest text-white truncate">{t.sidebar.disconnect.toUpperCase()}</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Session End</div>
                 </div>
               </button>
             </div>
        </div>
      </motion.aside>

      {/* 3. Backdrop (Optional): Darkens screen slightly when sidebar is expanded but NOT pinned */}
      <AnimatePresence>
        {isVisible && !isPinned && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </>
  );
}

const SkillBar = ({ label, progress, color }: { label: string; progress: number; color: string }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-xs font-black uppercase tracking-[0.2em] text-slate-400">
      <span>{label}</span>
      <span>{progress}%</span>
    </div>
    <div className="h-2.5 w-full bg-white/5 overflow-hidden">
      <div className={`h-full ${color} transition-all duration-1000 shadow-[0_0_8px_currentColor]`} style={{ width: `${progress}%` }} />
    </div>
  </div>
);
