"use client";
import React, { createContext, useContext, useState } from "react";

const UIContext = createContext({
  isPinned: false,
  setIsPinned: (val: boolean) => {},
  isSidebarCollapsed: false,
  setIsSidebarCollapsed: (val: boolean) => {},
  neonVFX: true,
  setNeonVFX: (val: boolean) => {},
  scanlineEffect: false,
  setScanlineEffect: (val: boolean) => {},
  reducedMotion: false,
  setReducedMotion: (val: boolean) => {},
  focusMode: false,
  setFocusMode: (val: boolean) => {},
});

export const UIProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPinned, setIsPinned] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [neonVFX, setNeonVFXState] = useState(true);
  const [scanlineEffect, setScanlineEffectState] = useState(false);
  const [reducedMotion, setReducedMotionState] = useState(false);
  const [focusMode, setFocusModeState] = useState(false);
  
  // Persist pinned state
  React.useEffect(() => {
    const savedPin = localStorage.getItem("sidebar-pinned");
    if (savedPin !== null) {
      setIsPinned(savedPin === "true");
    }
    const savedCollapse = localStorage.getItem("sidebar-collapsed");
    if (savedCollapse !== null) {
      setIsSidebarCollapsed(savedCollapse === "true");
    }
    
    // Load UI preferences
    setNeonVFXState(localStorage.getItem('sproutly-neon-vfx') !== 'false');
    setScanlineEffectState(localStorage.getItem('sproutly-scanline') === 'true');
    setReducedMotionState(localStorage.getItem('sproutly-reduced-motion') === 'true');
    setFocusModeState(localStorage.getItem('sproutly-focus-mode') === 'true');
  }, []);

  const setPinned = (val: boolean) => {
    setIsPinned(val);
    localStorage.setItem("sidebar-pinned", String(val));
  };

  const setCollapsed = (val: boolean) => {
    setIsSidebarCollapsed(val);
    localStorage.setItem("sidebar-collapsed", String(val));
  };

  const setNeonVFX = (val: boolean) => {
    setNeonVFXState(val);
    localStorage.setItem('sproutly-neon-vfx', String(val));
  };

  const setScanlineEffect = (val: boolean) => {
    setScanlineEffectState(val);
    localStorage.setItem('sproutly-scanline', String(val));
  };

  const setReducedMotion = (val: boolean) => {
    setReducedMotionState(val);
    localStorage.setItem('sproutly-reduced-motion', String(val));
  };

  const setFocusMode = (val: boolean) => {
    setFocusModeState(val);
    localStorage.setItem('sproutly-focus-mode', String(val));
  };

  return (
    <UIContext.Provider value={{ 
      isPinned, 
      setIsPinned: setPinned,
      isSidebarCollapsed,
      setIsSidebarCollapsed: setCollapsed,
      neonVFX,
      setNeonVFX,
      scanlineEffect,
      setScanlineEffect,
      reducedMotion,
      setReducedMotion,
      focusMode,
      setFocusMode
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
