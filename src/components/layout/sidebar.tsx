"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useUI } from "@/context/UIContext";
import { LayoutDashboard, Target, Settings, Pin, PinOff, LogOut, Gamepad2, ShieldAlert, Terminal, Zap, Keyboard, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { useI18n } from "@/providers/i18n-provider";
import ProUpgradeCard from "./ProUpgradeCard";
import { ProAvatar } from "@/components/ui/ProBadge";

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

      <Icon size={24} className={`shrink-0 transition-all ${active ? 'text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'group-hover:scale-110'}`} />
      
      <span className={`text-base font-bold uppercase tracking-widest transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'} truncate`}>
        {label}
      </span>
    </Link>
  );
};

export default function Sidebar() {
  const [isHovered, setIsHovered] = useState(false);
  const [isProCardHovered, setIsProCardHovered] = useState(false);
  const { isPinned, setIsPinned } = useUI();
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  const { t, locale, setLocale } = useI18n();
  const pathname = usePathname();
  
  // Fetch real sidebar stats using dedicated query
  const sidebarStats = useQuery(api.functions.getSidebarStats);

  const isAdmin = user?.role === "admin";

  // Use sidebar stats if available, otherwise fallback to 0
  const logicProgress = sidebarStats?.logic ?? 0;
  const syntaxProgress = sidebarStats?.syntax ?? 0;
  const loopsProgress = sidebarStats?.speed ?? 0;
  const neuralSync = sidebarStats?.neuralSync ?? 0;
  const globalRank = sidebarStats?.rank ?? "#-";
  const currentStreak = sidebarStats?.streak ?? 0;

  // Sector progress (for top bar) - use syntax progress as it represents game hub
  const sectorProgress = syntaxProgress;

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
          width: isVisible ? 280 : 0,
          opacity: isVisible ? 1 : 0,
          x: isVisible ? 0 : -20
        }}
        onMouseLeave={() => setIsHovered(false)}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed inset-y-0 left-0 flex flex-col border-none bg-slate-950/95 backdrop-blur-3xl shadow-2xl overflow-hidden shrink-0 transition-all duration-500 z-[100]"
      >
        {/* Brand & Pin Toggle */}
        <div className="flex items-center justify-between h-16 px-6 border-none shrink-0">
           <h2 className="text-xl font-black italic tracking-[0.1em] text-white">SPROUTSLY</h2>
          
           <button 
                onClick={() => setIsPinned(!isPinned)}
                className={`p-2.5 rounded-full transition-all ${isPinned ? "text-purple-400 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.2)]" : "text-slate-500 hover:text-white hover:bg-white/5"}`}
            >
                {isPinned ? <Pin size={18} className="fill-current" /> : <PinOff size={18} />}
            </button>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
            
            {/* Operation Hubs */}
            <SidebarGroup label={t.sidebar.operations}>
                <SidebarLink active={pathname === "/dashboard"} icon={LayoutDashboard} label={t.sidebar.commandCenter} href="/dashboard" />
                <SidebarLink active={pathname === "/missions"} icon={Target} label={t.sidebar.missionHub} href="/missions" />
                <SidebarLink active={pathname === "/game-hub"} icon={Gamepad2} label={t.sidebar.gameHub} href="/game-hub" />
              <SidebarLink active={pathname === "/playground"} icon={Terminal} label={t.sidebar.playground} href="/playground" sm />
              <SidebarLink active={pathname === "/typewriter"} icon={Keyboard} label={t.sidebar.typewriter} href="/typewriter" sm />
            </SidebarGroup>

            {/* System Tools */}
            <div className="px-3 pt-4 border-t border-white/5">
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
                      className="w-full flex items-center gap-5 px-5 py-2.5 mx-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all text-left group"
                    >
                      <Zap size={20} className="text-amber-400 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-bold uppercase tracking-widest">Unlock Missions</span>
                    </button>
                  </>
                )}
              </SidebarGroup>
            </div>

            {/* Upgrade CTA Card */}
            <div className="px-4 pt-4">
              <Link href="/subscribe">
                <div className="relative p-4 rounded-lg bg-gradient-to-br from-purple-900/40 via-indigo-900/30 to-slate-900/40 border border-purple-500/30 hover:border-purple-500/50 transition-all group overflow-hidden">
                  {/* Animated gradient border effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                      <Sparkles size={20} className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.15em] text-white">PRO ACCESS</p>
                      <p className="text-[10px] font-mono text-purple-400/80">UNLOCK FULL LINK</p>
                    </div>
                  </div>
                  
                  <div className="mt-3 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full animate-pulse" />
                  </div>
                </div>
              </Link>
            </div>
        </div>

        {/* Profile/Logout Section - FIXED TO BOTTOM */}
        <div className="border-t border-white/5 bg-black/20 shrink-0 flex flex-col">
           {/* Mini Progress HUD - Compact */}
           {user && (
               <div className="px-4 pt-3 pb-2">
                   <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-1 text-slate-500">
                      <span>OVERALL PROGRESS</span>
                      <span className="text-purple-400">{sectorProgress}%</span>
                   </div>
                   <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${sectorProgress}%` }} />
                   </div>
               </div>
           )}

             <div className="px-3 pt-1 pb-3 space-y-3">
               {/* Live Diagnostics (Neural Sync) */}
               <div className="p-3 bg-indigo-500/5 border border-indigo-500/20 space-y-2 relative overflow-hidden group">
                 <div className="flex justify-between items-center">
                   <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Neural Sync</p>
                   <p className="text-sm font-black text-white">{neuralSync}%</p>
                 </div>

                 <div className="space-y-1.5">
                   <SkillBarCompact label="MISSIONS" progress={logicProgress} color="bg-emerald-500" forceColor={isProCardHovered ? "bg-purple-500" : undefined} />
                   <SkillBarCompact label="GAME HUB" progress={syntaxProgress} color="bg-indigo-500" forceColor={isProCardHovered ? "bg-purple-500" : undefined} />
                   <SkillBarCompact label="TYPEWRITER" progress={loopsProgress} color="bg-amber-500" forceColor={isProCardHovered ? "bg-purple-500" : undefined} />
                 </div>

                 <div className="pt-2 border-t border-white/5 flex gap-4">
                   <div className="text-center">
                     <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Streak</p>
                     <p className="text-sm font-bold text-orange-400">{currentStreak}D</p>
                   </div>
                   <div className="text-center">
                     <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Rank</p>
                     <p className="text-sm font-bold text-blue-400">{globalRank}</p>
                   </div>
                 </div>
               </div>
             </div>

             {/* Pro Upgrade Card */}
             <ProUpgradeCard 
               hasPro={user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true}
               onHoverChange={setIsProCardHovered}
             />

             <div className="px-3 space-y-3 pb-3">
               {/* Profile Link - Compact */}
               <Link
                 href="/profile"
                 className="w-full flex items-center justify-between hover:bg-white/5 transition-colors p-2 rounded-lg"
               >
                 <div className="flex items-center gap-3">
                   <ProAvatar
                     src={user?.avatar}
                     alt="User Avatar"
                     fallbackText={user?.displayName?.[0] || "U"}
                     size="sm"
                     hasPro={user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true}
                     showBadge={true}
                     badgeVariant="zap"
                   />
                   <div>
                     <p className="text-sm font-bold uppercase tracking-widest text-white truncate max-w-[120px]">{user?.displayName || "User"}</p>
                     <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">View Cadet File</p>
                   </div>
                 </div>
               </Link>

               {/* Disconnect - Compact */}
               <button 
                 onClick={() => signOut()}
                 className="flex items-center gap-3 w-full rounded-lg transition-all hover:bg-red-500/10 hover:text-red-400 group p-2 mb-0"
               >
                 <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-sm text-white font-bold shrink-0">
                   <LogOut size={14} />
                 </div>
               
                 <div className="flex-1 text-left overflow-hidden">
                   <div className="text-xs font-bold uppercase tracking-widest text-white truncate">{t.sidebar.disconnect.toUpperCase()}</div>
                   <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Session End</div>
                 </div>
               </button>
             </div>
        </div>
      </motion.aside>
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

const SkillBarCompact = ({ label, progress, color, forceColor }: { label: string; progress: number; color: string; forceColor?: string }) => {
  // Dynamic color based on progress
  const getProgressColor = () => {
    if (forceColor) return forceColor; // Override color when Pro card is hovered
    if (progress < 30) return "bg-slate-600"; // Dim when low
    if (progress < 80) return color; // Use provided color
    return `${color} animate-pulse shadow-[0_0_10px_currentColor]`; // Pulse when high
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 w-[60px]">{label}</span>
      <div className="flex-1 h-1.5 bg-white/5 overflow-hidden rounded-full">
        <div className={`h-full ${getProgressColor()} transition-all duration-1000`} style={{ width: `${progress}%` }} />
      </div>
      <span className="text-[9px] font-bold text-slate-400 w-8 text-right">{progress}%</span>
    </div>
  );
};
