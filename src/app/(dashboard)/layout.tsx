"use client";

import { UIProvider, useUI } from "@/context/UIContext";
import Sidebar from "@/components/layout/sidebar";
import { usePathname } from "next/navigation";
import { SproutBot } from "@/components/missions/interactive/sprout-bot";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { isPinned } = useUI();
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

  const isLesson = pathname.includes('/lesson/');

  return (
    <div className={`min-h-screen w-full bg-[#020617] ${isLesson ? "" : "p-2 lg:p-4"} overflow-hidden flex flex-col transition-all duration-500`}>
      <div 
        className={`flex-1 w-full max-w-[1920px] mx-auto flex relative h-full transition-all duration-300`}
        style={{ paddingLeft: isPinned ? "280px" : "0px" }}
      >
        <Sidebar />
        <main
          className={`flex-1 w-full transition-all duration-300 ease-in-out relative flex flex-col h-full overflow-hidden ${isLesson ? "" : "bg-slate-950/20 rounded-2xl border border-white/5 shadow-2xl"}`}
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
