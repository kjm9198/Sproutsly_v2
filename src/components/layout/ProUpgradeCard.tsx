"use client";

import { motion } from "framer-motion";
import { Zap, Crown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface ProUpgradeCardProps {
  hasPro: boolean;
  onHoverChange?: (isHovered: boolean) => void;
}

export default function ProUpgradeCard({ hasPro, onHoverChange }: ProUpgradeCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleHoverChange = (hovered: boolean) => {
    setIsHovered(hovered);
    onHoverChange?.(hovered);
  };

  if (hasPro) {
    // Pro User: OVERCLOCKED Status
    return (
      <div className="px-3 pb-3">
        <div className="relative px-4 py-3 bg-white/5 border border-emerald-500/30 rounded-lg overflow-hidden">
          {/* Aurora Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-purple-500/10 animate-pulse" />
          
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown size={14} className="text-emerald-400 animate-pulse" />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
                  Neural Core
                </p>
              </div>
              <Zap size={12} className="text-emerald-500" />
            </div>
            
            <p className="text-sm font-black uppercase tracking-widest text-white">
              OVERCLOCKED
            </p>
            
            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              Full System Access
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Free User: STANDARD Status with Upgrade CTA
  return (
    <div className="px-3 pb-3">
      <Link href="/subscribe" className="block">
        <motion.div
          onHoverStart={() => handleHoverChange(true)}
          onHoverEnd={() => handleHoverChange(false)}
          className="relative px-4 py-3 bg-white/5 border border-purple-500/20 rounded-lg overflow-hidden group cursor-pointer transition-all hover:border-purple-500/40"
        >
          {/* Breathing Purple Glow */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-purple-500/10"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Corner Accent Glow */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-2xl" />

          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-400">
                Neural Core
              </p>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Zap size={12} className="text-purple-500" />
              </motion.div>
            </div>

            <p className="text-sm font-black uppercase tracking-widest text-slate-300">
              STANDARD
            </p>

            <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-purple-400 group-hover:text-purple-300 transition-colors border-b border-purple-500/30 group-hover:border-purple-400/60">
              [ ASCEND TO PRO ]
            </span>

            <p className="text-[8px] font-bold uppercase tracking-wider text-slate-500 pt-1">
              Unlock Advanced Algorithms
            </p>
          </div>

          {/* Hover State: Subtle Scale */}
          {isHovered && (
            <motion.div
              className="absolute inset-0 border-2 border-purple-500/40 rounded-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </motion.div>
      </Link>
    </div>
  );
}
