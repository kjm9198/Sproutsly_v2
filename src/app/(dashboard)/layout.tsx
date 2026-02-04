"use client";

import { UIProvider, useUI } from "@/context/UIContext";
import Sidebar from "@/components/layout/sidebar";
import { usePathname } from "next/navigation";
import { SproutBot } from "@/components/missions/interactive/sprout-bot";
import { BanGuard } from "@/components/BanGuard";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { isPinned, scanlineEffect } = useUI();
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
    // h-screen + overflow-hidden = VIEWPORT LOCK (禁止滚动)
    <div className={`h-screen w-full bg-[#020617] ${isLesson ? "" : "p-4 lg:p-6"} overflow-hidden flex flex-col relative`}>
      {/* Global Scanline Overlay */}
      {scanlineEffect && (
        <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] animate-pulse"
             style={{ 
               backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
               backgroundSize: '100% 2px, 3px 100%'
             }} 
        />
      )}
      
      <div 
        className={`flex-1 w-full max-w-[1920px] mx-auto flex relative min-h-0 transition-all duration-300`}
        style={{ 
          paddingLeft: isPinned ? "296px" : "24px",
          paddingRight: "24px" 
        }}
      >
        <Sidebar />
        <main
          className={`flex-1 w-full transition-all duration-300 ease-in-out relative flex flex-col min-h-0 overflow-hidden ${isLesson ? "" : "bg-transparent rounded-none border-none"}`}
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
      <BanGuard>
        <DashboardContent>{children}</DashboardContent>
      </BanGuard>
    </UIProvider>
  );
}
