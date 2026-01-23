"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUI } from "@/context/UIContext";
import { 
  LayoutDashboard, 
  Target, 
  Settings, 
  Pin, 
  PinOff, 
  LogOut, 
  Gamepad2, 
  ShieldAlert, 
  Terminal, 
  Zap,
  ChevronLeft,
  ChevronRight,
  Menu
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { useI18n } from "@/providers/i18n-provider";

// Group Component for Hierarchy
const SidebarGroup = ({ label, children, isCollapsed = false }: { label?: string; children: React.ReactNode; isCollapsed?: boolean }) => (
  <div className={`space-y-4 ${isCollapsed ? 'pt-4' : 'pt-10'} first:pt-6 flex flex-col gap-3`}>
    {label && !isCollapsed && (
      <p className="px-6 text-base font-black uppercase tracking-[0.3em] text-slate-500 mb-4">
        {label}
      </p>
    )}
    <div>{children}</div>
  </div>
);

type SidebarIcon = React.ComponentType<{ size?: number; className?: string }>;

// Individual Link Component
const SidebarLink = ({ 
  icon: Icon, 
  label, 
  href, 
  active, 
  sm = false, 
  isCollapsed = false 
}: { 
  icon: SidebarIcon; 
  label: string; 
  href: string; 
  active: boolean; 
  sm?: boolean; 
  isCollapsed?: boolean;
}) => {
  return (
    <Link 
      href={href} 
      title={isCollapsed ? label : ""}
      className={`
        relative flex items-center ${isCollapsed ? "justify-center px-0" : "gap-5 px-5"} ${sm ? "py-2.5" : "py-4"} mx-3 rounded-xl transition-all group
        ${active ? 'bg-purple-500/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}
      `}
    >
      {/* Active Glow Bar (Left Edge) */}
      {active && (
          <motion.div 
            layoutId="activeNav" 
            className={`absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1.5 bg-purple-500 rounded-r-full shadow-[0_0_15px_#a855f7] ${isCollapsed ? "left-[-12px]" : ""}`} 
          />
      )}
      
      {active && !isCollapsed && (
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
      )}

      <Icon size={isCollapsed ? 20 : 24} className={`transition-all ${active ? 'text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'group-hover:scale-110'}`} />
      
      {!isCollapsed && (
        <span className={`text-base font-bold uppercase tracking-widest transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
          {label}
        </span>
      )}

      {isCollapsed && (
        <div className="absolute left-full ml-4 px-3 py-1 bg-slate-900 border border-white/10 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 rounded-md uppercase tracking-widest shadow-2xl">
          {label}
        </div>
      )}
    </Link>
  );
};

export default function Sidebar() {
  const [isHovered, setIsHovered] = useState(false);
  const { isPinned, setIsPinned, isSidebarCollapsed, setIsSidebarCollapsed } = useUI();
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
  
  // Fully expanded if visible AND (not collapsed OR hovered)
  const isExpanded = isVisible && (!isSidebarCollapsed || isHovered || !isPinned);

  return (
    <>
      {/* 1. Invisible Trigger Zone (Left edge 20px) to show sidebar on hover if not pinned */}
      {!isPinned && (
        <div 
          onMouseEnter={() => setIsHovered(true)}
          className="fixed left-0 top-0 bottom-0 w-5 z-50"
        />
      )}

      {/* 2. Main Sidebar - Off-Canvas Logic */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ 
          x: isVisible ? 0 : -280,
          width: isExpanded ? 280 : 80
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed left-0 top-0 bottom-0 z-50 flex flex-col border-r border-white/5 shadow-2xl overflow-hidden
          ${isPinned ? "bg-slate-950" : "bg-slate-950/80 backdrop-blur-2xl"}`}
      >
        {/* Brand & Pin Toggle */}
        <div className={`flex items-center ${isExpanded ? "justify-between" : "justify-center"} h-20 px-4 border-b border-white/5 shrink-0`}>
           {isExpanded ? (
             <h2 className="text-xl font-black italic tracking-tighter text-white">SPROUTSLY</h2>
           ) : (
             <div className="w-8 h-8 bg-indigo-500 rounded-sm flex items-center justify-center">
                <span className="text-white font-black text-xs">S</span>
             </div>
           )}
          
           <div className={`flex items-center ${isExpanded ? "gap-1" : "hidden"}`}>
               {isPinned && (
                 <button 
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                    className={`p-1.5 rounded-md border transition-colors ${isSidebarCollapsed ? "bg-indigo-600/20 border-indigo-500/50 text-indigo-400" : "border-white/10 text-slate-500 hover:text-white"}`}
                 >
                    {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                 </button>
               )}
               <button 
                  onClick={() => setIsPinned(!isPinned)}
                  title={isPinned ? "Unpin Sidebar" : "Pin Sidebar"}
                  className={`p-1.5 rounded-md border transition-colors ${isPinned ? "bg-purple-600/20 border-purple-500/50 text-purple-400" : "border-white/10 text-slate-500 hover:text-white"}`}
                >
                    {isPinned ? <Pin size={14} /> : <PinOff size={14} />}
                </button>
            </div>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto py-6 px-0 space-y-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 flex flex-col">
            
            {/* Operation Hubs */}
            <SidebarGroup label={t.sidebar.operations} isCollapsed={!isExpanded}>
                <SidebarLink active={pathname === "/dashboard"} icon={LayoutDashboard} label={t.sidebar.commandCenter} href="/dashboard" isCollapsed={!isExpanded} />
                <SidebarLink active={pathname === "/missions"} icon={Target} label={t.sidebar.missionHub} href="/missions" isCollapsed={!isExpanded} />
                <SidebarLink active={pathname === "/game-hub"} icon={Gamepad2} label={t.sidebar.gameHub} href="/game-hub" isCollapsed={!isExpanded} />
                <SidebarLink active={pathname === "/playground"} icon={Terminal} label={t.sidebar.playground} href="/playground" sm isCollapsed={!isExpanded} />
            </SidebarGroup>

            <div className="px-0 space-y-3">
              <SidebarGroup isCollapsed={!isExpanded}>
                <SidebarLink active={pathname === "/settings"} icon={Settings} label={t.sidebar.settings} href="/settings" sm isCollapsed={!isExpanded} />
                {isAdmin && (
                  <>
                    <SidebarLink active={pathname === "/admin"} icon={ShieldAlert} label={t.sidebar.adminConsole} href="/admin" sm isCollapsed={!isExpanded} />
                    <button
                      onClick={() => {
                        // ... existing unlock logic ...
                        const allLevelIds = ['u1-m01', 'u1-m02', 'u1-m03', 'u1-m04', 'u1-m05', 'u1-m06', 'u1-m07', 'u1-m08', 'u1-m09', 'u1-m10'];
                        const legacyIds = ['a-3', 'a-4'];
                        const progress: Record<string, any> = {};
                        [...allLevelIds, ...legacyIds].forEach(id => { progress[id] = { stars: 3, completed: true, xpAwarded: 100, completedAt: new Date().toISOString() }; });
                        localStorage.setItem("sproutly-game-progress", JSON.stringify(progress));
                        window.location.reload();
                      }}
                      title="Unlock All Missions"
                      className={`w-full flex items-center ${isExpanded ? "gap-4 px-4" : "justify-center px-0"} py-1.5 mx-0 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all text-left`}
                    >
                      <Zap size={isExpanded ? 18 : 20} className="text-amber-400" />
                      {isExpanded && <span className="text-xs font-bold uppercase tracking-widest">Unlock Missions</span>}
                    </button>
                  </>
                )}
              </SidebarGroup>
            </div>
        </div>

        {/* Profile/Logout Section */}
        <div className="border-t border-white/5 bg-black/20 shrink-0 pb-8">
           {/* Mini Progress HUD */}
           {user && isExpanded && (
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

             <div className={`px-2 pt-2 ${isExpanded ? "space-y-4" : "space-y-2 flex flex-col items-center"}`}>
               {/* Live Diagnostics (Neural Sync) */}
               {isExpanded && (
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
               )}

               {/* Profile Link */}
               <Link
                 href="/profile"
                 title={!isExpanded ? "View Profile" : ""}
                 className={`w-full pt-4 ${isExpanded ? "border-t border-white/10" : ""} flex items-center ${isExpanded ? "justify-between" : "justify-center"} hover:bg-white/5 transition-colors p-3 rounded-xl`}
               >
                 <div className="flex items-center gap-4">
                   {user?.avatar ? (
                     <img src={user.avatar} alt="User Avatar" className="h-10 w-10 rounded-full border border-white/10" />
                   ) : (
                     <div className={`h-10 w-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-sm text-white font-bold`}>
                       {user?.displayName?.[0] || "U"}
                     </div>
                   )}
                   {isExpanded && (
                     <div>
                       <p className="text-base font-bold uppercase tracking-widest text-white">{user?.displayName || "User"}</p>
                       <p className="text-sm font-bold uppercase tracking-widest text-emerald-500 italic">View Cadet File</p>
                     </div>
                   )}
                 </div>
               </Link>

               {/* Disconnect */}
               <button 
                 onClick={() => signOut()}
                 title={!isExpanded ? "Disconnect" : ""}
                 className={`flex items-center ${isExpanded ? "gap-4 w-full" : "justify-center w-12 h-12"} rounded-xl transition-all hover:bg-red-500/10 hover:text-red-400 group p-3`}
               >
                 <div className="h-10 w-10 min-w-[40px] rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-sm text-white font-bold">
                   <LogOut size={16} />
                 </div>
               
                 {isExpanded && (
                   <div className="flex-1 text-left overflow-hidden">
                     <div className="text-sm font-bold uppercase tracking-widest text-white truncate">{t.sidebar.disconnect.toUpperCase()}</div>
                     <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Session End</div>
                   </div>
                 )}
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
