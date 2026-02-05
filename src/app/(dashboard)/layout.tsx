"use client";

import { UIProvider, useUI } from "@/context/UIContext";
import { SidebarProvider } from "@/providers/sidebar-provider";
import Sidebar from "@/components/layout/sidebar";
import MobileHeader from "@/components/layout/mobile-header";
import MobileSidebar from "@/components/layout/mobile-sidebar";
import { usePathname } from "next/navigation";
import { SproutBot } from "@/components/missions/interactive/sprout-bot";
import { BanGuard } from "@/components/BanGuard";
import { useEffect, useState } from "react";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { isPinned, scanlineEffect } = useUI();
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  // Track viewport size for responsive padding
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial value
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    // suppressHydrationWarning prevents React from logging mismatches caused by
    // browser extensions or client-only attribute injections that differ from
    // the SSR HTML. We still strive to minimize mismatches by keeping client
    // logic in client components.
    <div suppressHydrationWarning={true} className={`h-screen w-full bg-[#020617] overflow-hidden flex flex-col relative`}>
      {/* Mobile Header - Hidden on desktop */}
      <MobileHeader />
      
      {/* Mobile Sidebar - Hidden on desktop, overlays content */}
      <MobileSidebar />
      
      {/* Global Scanline Overlay */}
      {scanlineEffect && (
        <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] animate-pulse"
             style={{ 
               backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
               backgroundSize: '100% 2px, 3px 100%'
             }} 
        />
      )}
      
      {/* Content Container - Different layout for mobile vs desktop */}
      <div 
        className={`flex-1 flex relative min-h-0 transition-all duration-300 w-full ${!isLesson ? "md:p-4 lg:p-6" : ""}`}
        style={{ 
          // Keep content full-width so inner pages can center themselves relative to the
          // viewport. Sidebar is fixed and overlays the left edge; we avoid shifting the
          // entire content area which made centered grids appear off-center.
          paddingLeft: "16px",
          paddingRight: "16px",
          paddingTop: "0",
        }}
      >
        {/* Desktop Sidebar - Hidden on mobile */}
        <div className="hidden md:block">
          <Sidebar />
        </div>
        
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
      <SidebarProvider>
        <BanGuard>
          <DashboardContent>{children}</DashboardContent>
        </BanGuard>
      </SidebarProvider>
    </UIProvider>
  );
}
