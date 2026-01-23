"use client";
import React, { createContext, useContext, useState } from "react";

const UIContext = createContext({
  isPinned: false,
  setIsPinned: (val: boolean) => {},
  isSidebarCollapsed: false,
  setIsSidebarCollapsed: (val: boolean) => {},
});

export const UIProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPinned, setIsPinned] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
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
  }, []);

  const setPinned = (val: boolean) => {
    setIsPinned(val);
    localStorage.setItem("sidebar-pinned", String(val));
  };

  const setCollapsed = (val: boolean) => {
    setIsSidebarCollapsed(val);
    localStorage.setItem("sidebar-collapsed", String(val));
  };

  return (
    <UIContext.Provider value={{ 
      isPinned, 
      setIsPinned: setPinned,
      isSidebarCollapsed,
      setIsSidebarCollapsed: setCollapsed
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
