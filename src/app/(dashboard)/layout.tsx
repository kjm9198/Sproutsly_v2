"use client";

import { UIProvider, useUI } from "@/context/UIContext";
import Sidebar from "@/components/layout/sidebar";
import { usePathname } from "next/navigation";
import { SproutBot } from "@/components/missions/interactive/sprout-bot";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { isPinned, isSidebarCollapsed } = useUI();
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

  const sidebarWidth = isPinned 
    ? (isSidebarCollapsed ? "80px" : "280px") 
    : "0px";

  return (
    <div className="min-h-screen w-full bg-[#020617] p-4 lg:p-8 overflow-hidden flex flex-col">
      <div className={`flex-1 w-full max-w-[1920px] mx-auto flex ${isPinned ? 'gap-6' : 'gap-0'} relative h-full transition-all duration-300`}>
        <Sidebar />
        <main
          className="flex-1 w-full transition-all duration-300 ease-in-out relative flex flex-col h-full bg-slate-900/20 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden"
        >
          {children}
          {showBot && (
            <SproutBot missionId={missionId || 'general'} context={context} />
          )}
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UIProvider>
      <DashboardContent>{children}</DashboardContent>
    </UIProvider>
  );
}
