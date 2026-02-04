"use client";

import { motion } from "framer-motion";
import { Lock, Zap } from "lucide-react";
import { useState } from "react";

interface LockedOverlayProps {
  missionTitle: string;
  onUpgradeClick?: () => void;
}

export default function LockedOverlay({ missionTitle, onUpgradeClick }: LockedOverlayProps) {
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    setShowModal(true);
  };

  const handleUpgrade = () => {
    setShowModal(false);
    if (onUpgradeClick) {
      onUpgradeClick();
    } else {
      // Default: navigate to subscribe page
      window.location.href = "/subscribe";
    }
  };

  return (
    <>
      {/* Locked Overlay - Glassmorphism with Purple Pro Glow */}
      <div
        onClick={handleClick}
        className="absolute inset-0 backdrop-blur-sm bg-slate-950/80 border-2 border-purple-500/30 rounded-lg flex items-center justify-center cursor-pointer group hover:border-purple-500/50 transition-all z-10"
      >
        {/* Purple Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-purple-500/10 animate-pulse" />
        
        {/* Lock Icon with Glow */}
        <motion.div
          className="relative z-10 flex flex-col items-center gap-3"
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative">
            {/* Pulsing Glow Ring */}
            <motion.div
              className="absolute inset-0 rounded-full bg-purple-500/30 blur-xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            {/* Lock Icon */}
            <div className="relative w-16 h-16 rounded-full bg-purple-500/20 border-2 border-purple-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)]">
              <Lock size={32} className="text-purple-400" />
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-purple-400">
              PRO ACCESS REQUIRED
            </p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-1">
              Click to Unlock
            </p>
          </div>
        </motion.div>

        {/* Corner Pro Badge */}
        <div className="absolute top-3 right-3 px-2 py-1 bg-purple-500/20 border border-purple-500/40 rounded text-[9px] font-black uppercase tracking-wider text-purple-400 flex items-center gap-1">
          <Zap size={10} />
          PRO
        </div>
      </div>

      {/* Access Denied Modal */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="relative max-w-md w-full bg-slate-900 border-2 border-red-500/30 rounded-xl p-6 shadow-[0_0_50px_rgba(239,68,68,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Red Alert Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-purple-500/10 rounded-xl animate-pulse" />

            {/* Content */}
            <div className="relative z-10 space-y-4">
              {/* Alert Header */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.4)]">
                  <Lock size={24} className="text-red-400" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-red-400">
                    ACCESS DENIED
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Security Protocol Active
                  </p>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2 pt-2 border-t border-white/5">
                <p className="text-sm font-bold text-white">
                  Neural link insufficient.
                </p>
                <p className="text-xs text-slate-400">
                  <span className="font-bold text-purple-400">{missionTitle}</span> requires Pro Access to unlock advanced algorithms and challenges.
                </p>
              </div>

              {/* Upgrade CTA */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm font-bold uppercase tracking-wider text-slate-300 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpgrade}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-sm font-bold uppercase tracking-wider text-white transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center justify-center gap-2"
                >
                  <Zap size={14} />
                  UPGRADE
                </button>
              </div>

              {/* Pro Features Teaser */}
              <div className="pt-4 border-t border-white/5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Pro Includes:
                </p>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Zap size={10} className="text-purple-400" />
                    <span>Advanced Algorithms</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Zap size={10} className="text-purple-400" />
                    <span>Expert Challenges</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Zap size={10} className="text-purple-400" />
                    <span>AI Mentorship</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Zap size={10} className="text-purple-400" />
                    <span>Certificate Path</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
