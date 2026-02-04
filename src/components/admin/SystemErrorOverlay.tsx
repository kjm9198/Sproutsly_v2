"use client";

import { motion } from "framer-motion";
import { X, AlertTriangle, Wifi, WifiOff } from "lucide-react";
import { useState, useEffect } from "react";

interface SystemErrorOverlayProps {
  message: string;
  onClose: () => void;
}

export function SystemErrorOverlay({ message, onClose }: SystemErrorOverlayProps) {
  const [glitchOffset, setGlitchOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchOffset(Math.random() * 4 - 2);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const isConfigError = message?.includes("ADMIN_SECRET_KEY");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full bg-slate-900/90 backdrop-blur-xl border-2 border-red-500/30 rounded-lg p-6 shadow-[0_0_50px_rgba(239,68,68,0.3)]"
        style={{ transform: `translateX(${glitchOffset}px)` }}
      >
        {/* Glitch Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(239,68,68,0.03)_50%)] bg-[size:100%_4px] pointer-events-none opacity-50" />
        
        {/* Red Alert Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-red-500/5 rounded-lg animate-pulse" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-700 transition-colors"
        >
          <X size={16} className="text-slate-400" />
        </button>

        {/* Content */}
        <div className="relative z-10 space-y-4">
          {/* Alert Header */}
          <div className="flex items-center gap-3">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-12 h-12 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              <AlertTriangle size={24} className="text-red-400" />
            </motion.div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-red-400 flex items-center gap-2">
                <WifiOff size={12} />
                SYSTEM ERROR
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Connection Interference Detected
              </p>
            </div>
          </div>

          {/* Error Message */}
          <div className="space-y-2 pt-2 border-t border-white/5">
            <p className="text-sm font-bold text-white font-mono">
              {isConfigError 
                ? "Security Vault Misconfiguration"
                : "Operation Failed"}
            </p>
            <div className="p-3 bg-slate-950/50 border border-red-500/20 rounded text-xs text-slate-300 font-mono leading-relaxed">
              {message}
            </div>
          </div>

          {/* Technical Details */}
          {isConfigError && (
            <div className="p-3 bg-slate-950/50 border border-slate-800 rounded space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Resolution Steps:
              </p>
              <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
                <li>Set ADMIN_SECRET_KEY in Convex Dashboard</li>
                <li>Environment → Production</li>
                <li>Deploy changes and retry</li>
              </ul>
            </div>
          )}

          {/* Dismiss Button */}
          <button
            onClick={onClose}
            className="w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-red-600/80 to-red-500/80 hover:from-red-500 hover:to-red-400 text-sm font-bold uppercase tracking-wider text-white transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-center justify-center gap-2"
          >
            <Wifi size={14} />
            ACKNOWLEDGE ERROR
          </button>

          {/* Status Footer */}
          <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[9px] text-slate-600 uppercase tracking-wider font-mono">
            <span>ERROR_ID: {Date.now().toString(36).toUpperCase()}</span>
            <span>{new Date().toISOString().split('T')[0]}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
