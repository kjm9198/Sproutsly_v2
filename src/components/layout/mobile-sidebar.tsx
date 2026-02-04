"use client";

import React, { useEffect, useRef } from "react";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { useSidebar } from "@/providers/sidebar-provider";
import { useI18n } from "@/providers/i18n-provider";
import ProUpgradeCard from "./ProUpgradeCard";
import { ProAvatar } from "@/components/ui/ProBadge";
import { NAV_ITEMS, ADMIN_ITEMS } from "./sidebar-items";

const SidebarLink = ({ icon: Icon, label, href, active }: { icon: React.ComponentType<{ size?: number; className?: string }>; label: string; href: string; active: boolean }) => {
  return (
    <Link 
      href={href} 
      className={`
        relative flex items-center gap-4 px-4 py-3 mx-2 rounded-lg transition-all
        ${active ? 'bg-purple-500/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}
      `}
    >
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1.5 bg-purple-500 rounded-r-full shadow-[0_0_15px_#a855f7]" />
      )}
      <Icon size={20} className={`shrink-0 ${active ? 'text-purple-400' : ''}`} />
      <span className="text-sm font-bold uppercase tracking-widest">{label}</span>
    </Link>
  );
};

export default function MobileSidebar() {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const prevPathRef = useRef<string>("");
  const { isCollapsed, toggle } = useSidebar();
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  const { t } = useI18n();
  const pathname = usePathname();

  const sidebarStats = useQuery(api.functions.getSidebarStats);
  
  const isAdmin = user?.role === "admin";
  const isModerator = user?.role === "moderator";
  const hasModPowers = isAdmin || isModerator;

  const globalRank = sidebarStats?.rank ?? "#-";
  const currentStreak = sidebarStats?.streak ?? 0;

  // No animation effect needed - using CSS transitions instead

  const handleBackdropClick = () => {
    if (!isCollapsed) {
      toggle();
    }
  };

  // Close sidebar only when pathname actually changes (user navigated)
  useEffect(() => {
    if (prevPathRef.current && prevPathRef.current !== pathname && !isCollapsed) {
      toggle();
    }
    prevPathRef.current = pathname;
  }, [pathname, isCollapsed, toggle]);

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        ref={backdropRef}
        onClick={handleBackdropClick}
        className="fixed inset-0 bg-black/50 z-30 lg:hidden pointer-events-none"
        style={{
          pointerEvents: isCollapsed ? "none" : "auto",
          opacity: isCollapsed ? 0 : 1,
          transition: "opacity 350ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      />

      {/* Mobile Sidebar Overlay */}
      <div
        ref={sidebarRef}
        className="fixed left-0 top-16 bottom-0 w-72 bg-[#020617] border-r border-slate-800/50 z-50 overflow-y-auto lg:hidden flex flex-col"
        style={{
          transform: isCollapsed ? "translateX(-100%)" : "translateX(0%)",
          transition: "transform 350ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        {/* User Profile Section */}
        <div className="p-4 border-b border-slate-800/50">
          {user ? (
            <div className="flex items-center gap-3">
              <ProAvatar
                src={user?.avatar}
                alt="User Avatar"
                fallbackText={user?.displayName?.[0] || "U"}
                size="sm"
                hasPro={user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true}
                showBadge={true}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{user.displayName}</p>
                <p className="text-xs text-slate-400 truncate">{user.email}</p>
              </div>
            </div>
          ) : (
            <div className="h-10 bg-slate-800 rounded-lg animate-pulse" />
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <SidebarLink
              key={item.id}
              icon={item.icon}
              label={t.sidebar[item.labelKey as keyof typeof t.sidebar]}
              href={item.href}
              active={pathname === item.href}
            />
          ))}

          {/* Admin Section */}
          {hasModPowers && (
            <>
              <div className="my-4 px-4 py-2 border-t border-b border-slate-800/50">
                <p className="text-xs font-black text-slate-500 uppercase tracking-wider">Admin</p>
              </div>
              {ADMIN_ITEMS.filter(item => item.adminOnly).map((item) => (
                <SidebarLink
                  key={item.id}
                  icon={item.icon}
                  label={isAdmin ? t.sidebar[item.labelKey as keyof typeof t.sidebar] : "MODERATOR"}
                  href={item.href}
                  active={pathname === item.href}
                />
              ))}
            </>
          )}

          {/* Settings */}
          <div className="mt-auto pt-4 border-t border-slate-800/50">
            {ADMIN_ITEMS.filter(item => !item.adminOnly).map((item) => (
              <SidebarLink
                key={item.id}
                icon={item.icon}
                label={t.sidebar[item.labelKey as keyof typeof t.sidebar]}
                href={item.href}
                active={pathname === item.href}
              />
            ))}
          </div>
        </nav>

        {/* Stats Section */}
        <div className="p-4 border-t border-slate-800/50 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white/5 p-3 rounded-lg">
              <p className="text-slate-400">Rank</p>
              <p className="text-lg font-black text-purple-400">{globalRank}</p>
            </div>
            <div className="bg-white/5 p-3 rounded-lg">
              <p className="text-slate-400">Streak</p>
              <p className="text-lg font-black text-orange-400">{currentStreak}</p>
            </div>
          </div>
          <ProUpgradeCard hasPro={user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true} />
        </div>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-800/50">
          <button
            onClick={() => signOut()}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
          >
            <LogOut size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}
