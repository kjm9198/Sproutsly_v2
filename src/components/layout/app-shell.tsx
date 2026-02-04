'use client';

import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SproutBot } from "@/components/missions/interactive/sprout-bot";
import { usePathname } from "next/navigation";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
  /** Whether to show the sidebar (default: true) */
  showSidebar?: boolean;
  /** Custom background class (default: bg-slate-950) */
  bgClass?: string;
}

/**
 * AppShell - Global layout wrapper that handles sidebar + content layout
 * Ensures content is never overlapped by the sidebar on any page
 */
export function AppShell({ 
  children, 
  className = "",
  showSidebar = true,
  bgClass = "bg-slate-950"
}: AppShellProps) {
  const pathname = usePathname();
  
  // Show SproutBot ONLY on hub pages for now
  const showBot = pathname === '/missions' || pathname === '/game-hub';

  const missionId = pathname === '/missions'
    ? 'missions-hub'
    : pathname === '/game-hub'
      ? 'game-hub'
      : undefined;

  const context = pathname === '/missions'
    ? 'User is on the Mission Hub. Explain how to pick a track and start a mission.'
    : pathname === '/game-hub'
      ? 'User is on the Game Hub. Explain how to pick a sector and start a level.'
      : undefined;

  return (
    <div className={`flex min-h-screen w-full ${bgClass} overflow-hidden`}>
      {/* Sidebar removed to use global GhostSidebar */}
      
      {/* Main Content Area - Full width */}
      <div 
        className={`fixed inset-0 overflow-hidden w-full h-full`}
      >
         <div className="h-full w-full">
             {children}
         </div>
      </div>
      
      {/* Mobile Navigation */}
      {showSidebar && <MobileNav />}
      
      {showBot && (
        <SproutBot 
          missionId={missionId || "general"}
          context={context}
        />
      )}
    </div>
  );
}
