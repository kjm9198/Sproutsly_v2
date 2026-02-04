"use client";

import { motion } from "framer-motion";
import { Crown, Zap } from "lucide-react";
import Image from "next/image";

interface ProBadgeProps {
  variant?: "crown" | "zap" | "minimal";
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

/**
 * ProBadge Component
 * Displays a Pro status indicator with different variants:
 * - crown: Gold crown icon with glow (for premium display)
 * - zap: Purple lightning icon (for energy/power theme)
 * - minimal: Small "PRO" text badge (for compact spaces)
 */
export default function ProBadge({ variant = "zap", size = "md", animated = true }: ProBadgeProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const iconSize = {
    sm: 10,
    md: 12,
    lg: 16,
  };

  if (variant === "minimal") {
    return (
      <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-purple-500/20 border border-purple-500/40 rounded text-[8px] font-black uppercase tracking-wider text-purple-400">
        <Zap size={8} />
        PRO
      </div>
    );
  }

  if (variant === "crown") {
    return (
      <motion.div
        className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/40 flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,0.3)]`}
        animate={animated ? {
          scale: [1, 1.1, 1],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Crown size={iconSize[size]} className="text-amber-400" />
      </motion.div>
    );
  }

  // Default: zap variant
  return (
    <motion.div
      className={`${sizeClasses[size]} rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)]`}
      animate={animated ? {
        scale: [1, 1.1, 1],
      } : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Zap size={iconSize[size]} className="text-purple-400" />
    </motion.div>
  );
}

interface ProAvatarProps {
  src?: string;
  alt?: string;
  fallbackText?: string;
  size?: "sm" | "md" | "lg";
  hasPro: boolean;
  showBadge?: boolean;
  badgeVariant?: "crown" | "zap" | "minimal";
}

/**
 * ProAvatar Component
 * Avatar with Pro status indicator:
 * - Shows glowing purple border for Pro users
 * - Displays Pro badge (optional)
 * - Animated pulsing effect
 */
export function ProAvatar({
  src,
  alt = "User Avatar",
  fallbackText = "U",
  size = "md",
  hasPro,
  showBadge = true,
  badgeVariant = "zap",
}: ProAvatarProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const badgeSizes = {
    sm: "sm" as const,
    md: "sm" as const,
    lg: "md" as const,
  };

  return (
    <div className="relative inline-block">
      {/* Avatar with Pro Glow */}
      <motion.div
        className={`${sizeClasses[size]} rounded-full relative`}
        animate={hasPro ? {
          boxShadow: [
            "0 0 15px rgba(168,85,247,0.3)",
            "0 0 25px rgba(168,85,247,0.5)",
            "0 0 15px rgba(168,85,247,0.3)",
          ],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            width={size === "sm" ? 32 : size === "md" ? 40 : 48}
            height={size === "sm" ? 32 : size === "md" ? 40 : 48}
            className={`${sizeClasses[size]} rounded-full ${
              hasPro
                ? "border-2 border-purple-500/60"
                : "border border-white/10"
            } shrink-0 object-cover`}
          />
        ) : (
          <div
            className={`${sizeClasses[size]} rounded-full ${
              hasPro
                ? "bg-purple-900/30 border-2 border-purple-500/60"
                : "bg-slate-800 border border-white/10"
            } flex items-center justify-center ${textSizeClasses[size]} ${
              hasPro ? "text-purple-300" : "text-white"
            } font-bold shrink-0`}
          >
            {fallbackText}
          </div>
        )}
      </motion.div>

      {/* Pro Badge (Bottom Right Corner) */}
      {hasPro && showBadge && (
        <div className="absolute -bottom-1 -right-1 z-10">
          <ProBadge variant={badgeVariant} size={badgeSizes[size]} />
        </div>
      )}
    </div>
  );
}
