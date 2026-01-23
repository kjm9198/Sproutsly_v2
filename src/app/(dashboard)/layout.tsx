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
    <div className="flex min-h-screen w-full bg-slate-950">
      <Sidebar />
      <main
        className="flex-1 w-full transition-all duration-300 ease-in-out relative"
        style={{ paddingLeft: sidebarWidth }}
      >
        {children}
        {showBot && (
          <SproutBot missionId={missionId || 'general'} context={context} />
        )}
      </main>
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
