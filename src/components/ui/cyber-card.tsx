"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

// ============================================
// CYBER CARD COMPONENT (ENHANCED)
// Unified glassmorphism card with animated borders
// Design: Purple-centric, no cyan
// ============================================

const cyberCardVariants = cva(
  // Base styles
  "relative overflow-hidden backdrop-blur-xl transition-all duration-300",
  {
    variants: {
      variant: {
        // Default: subtle glass panel
        default: [
          "bg-slate-900/40",
          "border border-white/5",
          "hover:border-purple-500/20",
          "hover:bg-slate-900/60",
        ],
        // Elevated: more prominent, stronger shadow
        elevated: [
          "bg-slate-900/60",
          "border border-purple-500/10",
          "shadow-[0_0_30px_rgba(168,85,247,0.1)]",
          "hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]",
          "hover:border-purple-500/30",
        ],
        // Terminal: code/editor aesthetic with purple accents
        terminal: [
          "bg-slate-950/80",
          "border border-purple-500/20",
          "shadow-[0_0_20px_rgba(168,85,247,0.05)]",
          "hover:border-purple-500/40",
          "font-mono",
        ],
        // Minimal: almost transparent, just border
        minimal: [
          "bg-transparent",
          "border border-white/5",
          "hover:border-white/10",
          "hover:bg-white/[0.02]",
        ],
        // Danger: red accents for warnings/destructive actions
        danger: [
          "bg-red-950/20",
          "border border-red-500/20",
          "hover:border-red-500/40",
          "hover:bg-red-950/30",
        ],
        // Glow variants (legacy support)
        "glow-purple": [
          "bg-slate-900/50",
          "border border-purple-500/30",
          "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
        ],
        "glow-emerald": [
          "bg-slate-900/50",
          "border border-emerald-500/30",
          "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
        ],
        "glow-orange": [
          "bg-slate-900/50",
          "border border-orange-500/30",
          "shadow-[0_0_20px_rgba(249,115,22,0.15)]",
        ],
        // Gradient variants
        "gradient-purple": [
          "bg-gradient-to-br from-purple-900/30 via-slate-900/50 to-slate-900/30",
          "border border-purple-500/20",
        ],
        "gradient-emerald": [
          "bg-gradient-to-br from-emerald-900/30 via-slate-900/50 to-slate-900/30",
          "border border-emerald-500/20",
        ],
      },
      glow: {
        none: "",
        purple: "shadow-[0_0_20px_rgba(168,85,247,0.15)]",
        emerald: "shadow-[0_0_20px_rgba(16,185,129,0.15)]",
        amber: "shadow-[0_0_20px_rgba(245,158,11,0.15)]",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        DEFAULT: "p-6",
        lg: "p-8",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        DEFAULT: "rounded-sm",
        lg: "rounded-lg",
      },
      animated: {
        false: "",
        true: "", // Handled by motion wrapper
      },
    },
    defaultVariants: {
      variant: "default",
      glow: "none",
      padding: "DEFAULT",
      radius: "DEFAULT",
      animated: true,
    },
  }
);

// Animated border overlay component (purple only)
const AnimatedBorder = ({ 
  color = "purple", 
  enabled = true 
}: { 
  color?: "purple" | "emerald"; 
  enabled?: boolean;
}) => {
  if (!enabled) return null;

  const colorMap = {
    purple: "from-purple-500/0 via-purple-500/50 to-purple-500/0",
    emerald: "from-emerald-500/0 via-emerald-500/50 to-emerald-500/0",
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-inherit">
      {/* Top border */}
      <motion.div
        className={`absolute top-0 left-0 h-[1px] w-full bg-gradient-to-r ${colorMap[color]}`}
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      {/* Right border */}
      <motion.div
        className={`absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b ${colorMap[color]}`}
        initial={{ y: "-100%" }}
        animate={{ y: "100%" }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
          delay: 0.75,
        }}
      />
      {/* Bottom border */}
      <motion.div
        className={`absolute bottom-0 right-0 h-[1px] w-full bg-gradient-to-l ${colorMap[color]}`}
        initial={{ x: "100%" }}
        animate={{ x: "-100%" }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
          delay: 1.5,
        }}
      />
      {/* Left border */}
      <motion.div
        className={`absolute bottom-0 left-0 w-[1px] h-full bg-gradient-to-t ${colorMap[color]}`}
        initial={{ y: "100%" }}
        animate={{ y: "-100%" }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
          delay: 2.25,
        }}
      />
    </div>
  );
};

// Corner accents for cyber aesthetic (purple-centric)
const CornerAccents = ({ 
  color = "purple", 
  size = "sm" 
}: { 
  color?: "purple" | "emerald" | "amber"; 
  size?: "sm" | "md" | "lg";
}) => {
  const colorClasses = {
    purple: "bg-purple-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
  };

  const sizeClasses = {
    sm: "w-2 h-[2px]",
    md: "w-3 h-[2px]",
    lg: "w-4 h-[2px]",
  };

  const crossSize = {
    sm: "w-[2px] h-2",
    md: "w-[2px] h-3",
    lg: "w-[2px] h-4",
  };

  return (
    <>
      {/* Top-left */}
      <div className={`absolute top-0 left-0 ${sizeClasses[size]} ${colorClasses[color]}`} />
      <div className={`absolute top-0 left-0 ${crossSize[size]} ${colorClasses[color]}`} />
      {/* Top-right */}
      <div className={`absolute top-0 right-0 ${sizeClasses[size]} ${colorClasses[color]}`} />
      <div className={`absolute top-0 right-0 ${crossSize[size]} ${colorClasses[color]}`} />
      {/* Bottom-left */}
      <div className={`absolute bottom-0 left-0 ${sizeClasses[size]} ${colorClasses[color]}`} />
      <div className={`absolute bottom-0 left-0 ${crossSize[size]} ${colorClasses[color]}`} />
      {/* Bottom-right */}
      <div className={`absolute bottom-0 right-0 ${sizeClasses[size]} ${colorClasses[color]}`} />
      <div className={`absolute bottom-0 right-0 ${crossSize[size]} ${colorClasses[color]}`} />
    </>
  );
};

// Slot component for composition
const Slot = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ ...props }, ref) => <div ref={ref} {...props} />);
Slot.displayName = "Slot";

// Main Card Component
export interface CyberCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cyberCardVariants> {
  asChild?: boolean;
  hoverScale?: number;
  borderGlow?: "purple" | "emerald" | "amber" | "none";
  cornerAccents?: boolean;
  cornerColor?: "purple" | "emerald" | "amber";
  animatedBorder?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  // Legacy props support
  animate?: boolean;
  delay?: number;
  noPadding?: boolean;
  hover?: boolean;
}

const CyberCard = React.forwardRef<HTMLDivElement, CyberCardProps>(
  ({
    className,
    variant,
    glow,
    padding,
    radius,
    animated = true,
    asChild = false,
    hoverScale = 1.02,
    borderGlow = "none",
    cornerAccents = false,
    cornerColor = "purple",
    animatedBorder = false,
    header,
    footer,
    children,
    // Legacy props
    animate,
    delay = 0,
    noPadding = false,
    hover = false,
    ...props
  }, ref) => {
    const Comp = asChild ? Slot : "div";
    const shouldAnimate = animate ?? animated;

    // Handle legacy noPadding prop
    const effectivePadding = noPadding ? "none" : padding;

    // Framer Motion variants
    const cardVariants: Variants = {
      initial: { 
        opacity: 0, 
        y: 10,
        scale: 0.98,
      },
      animate: { 
        opacity: 1, 
        y: 0,
        scale: 1,
        transition: {
          duration: 0.4,
          delay,
          ease: [0.25, 0.1, 0.25, 1],
        },
      },
      hover: {
        scale: shouldAnimate && hover ? hoverScale : 1,
        transition: {
          duration: 0.3,
          ease: [0.25, 0.1, 0.25, 1],
        },
      },
      tap: {
        scale: shouldAnimate && hover ? 0.98 : 1,
      },
    };

    const hoverStyles = hover
      ? "hover:border-white/10 hover:bg-slate-900/60 transition-all cursor-pointer"
      : "";

    const content = (
      <>
        {/* Animated border overlay */}
        <AnimatedBorder 
          color={borderGlow !== "none" && borderGlow !== "amber" ? borderGlow : "purple"} 
          enabled={animatedBorder} 
        />
        
        {/* Corner accents */}
        {cornerAccents && (
          <CornerAccents 
            color={cornerColor} 
            size={radius === "lg" ? "md" : "sm"} 
          />
        )}

        {/* Header slot */}
        {header && (
          <div className="mb-4 pb-4 border-b border-white/5">
            {header}
          </div>
        )}

        {/* Main content */}
        <div className="relative z-10">
          {children}
        </div>

        {/* Footer slot */}
        {footer && (
          <div className="mt-4 pt-4 border-t border-white/5">
            {footer}
          </div>
        )}
      </>
    );

    // Wrap with motion if animated
    if (shouldAnimate) {
      return (
        <motion.div
          ref={ref}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          whileTap="tap"
          className={cn(
            cyberCardVariants({ variant, glow, padding: effectivePadding, radius }),
            hoverStyles,
            className
          )}
        >
          {content}
        </motion.div>
      );
    }

    return (
      <Comp
        ref={ref}
        className={cn(
          cyberCardVariants({ variant, glow, padding: effectivePadding, radius }),
          hoverStyles,
          className
        )}
      >
        {content}
      </Comp>
    );
  }
);

CyberCard.displayName = "CyberCard";

// ============================================
// STAT CARD - For dashboard metrics
// ============================================

interface StatCardProps extends Omit<CyberCardProps, "children"> {
  label: string;
  value: string | number;
  trend?: { value: number; positive: boolean };
  icon?: React.ReactNode;
  color?: "purple" | "emerald" | "amber";
}

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ label, value, trend, icon, color = "purple", className, ...props }, ref) => {
    const colorClasses = {
      purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    };

    return (
      <CyberCard
        ref={ref}
        variant="default"
        glow={color}
        className={className}
        {...props}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1">
              {label}
            </p>
            <p className="text-2xl font-black text-white">{value}</p>
            {trend && (
              <div className={`flex items-center gap-1 mt-1 text-xs ${trend.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                <span>{trend.positive ? '↑' : '↓'} {Math.abs(trend.value)}%</span>
              </div>
            )}
          </div>
          {icon && (
            <div className={`p-2 rounded-sm border ${colorClasses[color]}`}>
              {icon}
            </div>
          )}
        </div>
      </CyberCard>
    );
  }
);

StatCard.displayName = "StatCard";

// ============================================
// TERMINAL CARD - Code/CLI aesthetic
// ============================================

interface TerminalCardProps extends Omit<CyberCardProps, "children" | "variant"> {
  title?: string;
  command?: string;
  children: React.ReactNode;
}

const TerminalCard = React.forwardRef<HTMLDivElement, TerminalCardProps>(
  ({ title, command, children, className, ...props }, ref) => {
    return (
      <CyberCard
        ref={ref}
        variant="terminal"
        cornerAccents
        cornerColor="purple"
        className={className}
        {...props}
      >
        {(title || command) && (
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-purple-500/10">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            {title && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400">
                {title}
              </span>
            )}
            {command && (
              <code className="ml-auto text-[10px] font-mono text-slate-500">
                $ {command}
              </code>
            )}
          </div>
        )}
        {children}
      </CyberCard>
    );
  }
);

TerminalCard.displayName = "TerminalCard";

// ============================================
// SECTION LABEL COMPONENT
// ============================================

interface SectionLabelProps {
  title: string;
  icon?: ReactNode;
  color?: "purple" | "emerald" | "orange" | "yellow" | "red";
  statusDot?: boolean;
}

/**
 * SectionLabel - Unified section header for cards
 * Consistent styling: dot indicator + icon + uppercase tracking text
 */
export function SectionLabel({
  title,
  icon,
  color = "purple",
  statusDot = true,
}: SectionLabelProps) {
  const colorClasses: Record<string, string> = {
    purple: "text-purple-400 bg-purple-500",
    emerald: "text-emerald-400 bg-emerald-500",
    orange: "text-orange-400 bg-orange-500",
    yellow: "text-yellow-400 bg-yellow-500",
    red: "text-red-400 bg-red-500",
  };

  return (
    <div className="flex items-center gap-2">
      {statusDot && (
        <div
          className={cn(
            "w-2 h-2 rounded-none animate-pulse",
            colorClasses[color].split(" ")[1]
          )}
        />
      )}
      {icon && <span className={colorClasses[color].split(" ")[0]}>{icon}</span>}
      <h2
        className={cn(
          "text-[11px] font-black uppercase tracking-[0.2em]",
          colorClasses[color].split(" ")[0]
        )}
      >
        {title}
      </h2>
    </div>
  );
}

// ============================================
// STATUS INDICATOR COMPONENT
// ============================================

interface StatusIndicatorProps {
  label: string;
  value: string | number;
  color?: "purple" | "emerald" | "orange" | "yellow";
}

/**
 * StatusIndicator - Unified status badge/pill
 */
export function StatusIndicator({
  label,
  value,
  color = "purple",
}: StatusIndicatorProps) {
  const colorClasses: Record<string, string> = {
    purple: "bg-purple-400/10 border-purple-400/30 text-purple-400",
    emerald: "bg-emerald-400/10 border-emerald-400/30 text-emerald-400",
    orange: "bg-orange-400/10 border-orange-400/30 text-orange-400",
    yellow: "bg-yellow-400/10 border-yellow-400/30 text-yellow-400",
  };

  return (
    <div className={cn("px-4 py-2 rounded-sm border", colorClasses[color])}>
      <span className="text-[8px] font-mono uppercase tracking-widest opacity-60 block">
        {label}
      </span>
      <span className="text-[11px] font-black uppercase tracking-wider">
        {value}
      </span>
    </div>
  );
}

// ============================================
// CYBER INPUT COMPONENT
// ============================================

interface CyberInputProps {
  label: string;
  value: string;
  readOnly?: boolean;
  onChange?: (value: string) => void;
}

/**
 * CyberInput - Unified input field styling
 */
export function CyberInput({
  label,
  value,
  readOnly = false,
  onChange,
}: CyberInputProps) {
  return (
    <div className="space-y-1.5 flex-1">
      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block ml-1">
        {label}
      </label>
      <input
        type="text"
        value={value}
        readOnly={readOnly}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="w-full px-4 py-3 bg-slate-950/40 border border-white/5 rounded-lg text-slate-200 text-sm font-medium focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 focus:outline-none transition-all"
      />
    </div>
  );
}

// ============================================
// CYBER TOGGLE COMPONENT
// ============================================

interface CyberToggleProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  iconOn?: ReactNode;
  iconOff?: ReactNode;
}

/**
 * CyberToggle - Unified toggle switch styling
 */
export function CyberToggle({
  label,
  description,
  enabled,
  onToggle,
  iconOn,
  iconOff,
}: CyberToggleProps) {
  return (
    <div className="flex items-center justify-between p-5 hover:bg-white/[0.02] transition-colors group">
      <div className="flex items-center gap-4">
        {(iconOn || iconOff) && (
          <div
            className={cn(
              "p-2.5 rounded-lg border transition-all",
              enabled
                ? "bg-purple-500/10 border-purple-500/30 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.1)]"
                : "bg-slate-900 border-white/5 text-slate-500"
            )}
          >
            {enabled ? iconOn : iconOff || iconOn}
          </div>
        )}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-purple-400 transition-colors">
            {label}
          </h3>
          <p className="text-[10px] text-slate-500 font-medium leading-tight mt-1 uppercase tracking-tight">
            {description}
          </p>
        </div>
      </div>
      
      <button
        onClick={onToggle}
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-purple-500/20",
          enabled ? "bg-purple-600 shadow-[0_0_15px_rgba(168,85,247,0.4)]" : "bg-slate-800"
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out",
            enabled ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}

export { CyberCard, StatCard, TerminalCard, cyberCardVariants };
export default CyberCard;
