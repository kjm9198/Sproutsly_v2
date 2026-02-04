"use client";

import React, { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import anime from "animejs";
import { useSidebar } from "@/providers/sidebar-provider";

export default function MobileHeader() {
  const { isCollapsed, toggle } = useSidebar();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buttonRef.current || !iconRef.current) return;

    // Animate the button on toggle
    anime({
      targets: iconRef.current,
      rotate: isCollapsed ? 0 : 90,
      duration: 300,
      easing: "easeInOutQuad",
    });
  }, [isCollapsed]);

  const handleToggle = () => {
    toggle();
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-16 bg-[#020617] border-b border-slate-800/50 z-40 flex items-center justify-between px-4 lg:hidden">
      {/* SPROUTSLY Logo - Match Desktop Style */}
      <span className="font-black text-white text-base tracking-widest">SPROUTSLY</span>

      {/* Menu Toggle Button */}
      <button
        ref={buttonRef}
        onClick={handleToggle}
        className="p-2 hover:bg-white/5 rounded-lg transition-colors"
        aria-label="Toggle sidebar"
      >
        <div ref={iconRef} className="flex items-center justify-center">
          {isCollapsed ? (
            <Menu size={24} className="text-purple-400" />
          ) : (
            <X size={24} className="text-purple-400" />
          )}
        </div>
      </button>
    </div>
  );
}
