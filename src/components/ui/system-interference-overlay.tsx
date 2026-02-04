'use client';

/**
 * System Interference Overlay
 * Cyberpunk-style error overlay for rate limits and access denied states
 * Uses Anime.js for glitch effects
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import anime from 'animejs';

// ============================================
// TYPES
// ============================================
type InterferenceType = 'ACCESS_DENIED' | 'RATE_LIMITED' | 'NEURAL_OVERLOAD' | 'SYSTEM_ERROR';

interface SystemInterferenceOverlayProps {
  isActive: boolean;
  type?: InterferenceType;
  message?: string;
  cooldownSeconds?: number;
  onDismiss?: () => void;
  autoHide?: boolean;
  autoHideDelay?: number;
}

// ============================================
// ERROR MESSAGES
// ============================================
const ERROR_MESSAGES: Record<InterferenceType, { title: string; subtitle: string }> = {
  ACCESS_DENIED: {
    title: '[CRITICAL_ERROR]: ACCESS_DENIED',
    subtitle: 'UNAUTHORIZED_NEURAL_SIGNATURE_DETECTED',
  },
  RATE_LIMITED: {
    title: '[NEURAL_OVERLOAD]: COOLDOWN_PROTOCOL',
    subtitle: 'TOO_MANY_REQUESTS // STAND_BY',
  },
  NEURAL_OVERLOAD: {
    title: '[SYSTEM_INTERFERENCE]: NEURAL_OVERLOAD',
    subtitle: 'COGNITIVE_CAPACITY_EXCEEDED',
  },
  SYSTEM_ERROR: {
    title: '[SYSTEM_ERROR]: CRITICAL_FAILURE',
    subtitle: 'PLEASE_RETRY_OPERATION',
  },
};

// ============================================
// GLITCH STYLES
// ============================================
const GlitchStyles = () => (
  <style jsx global>{`
    @keyframes glitch-anim-1 {
      0%, 100% { clip-path: inset(40% 0 61% 0); transform: translate(-2px, 2px); }
      20% { clip-path: inset(92% 0 1% 0); transform: translate(2px, -2px); }
      40% { clip-path: inset(43% 0 1% 0); transform: translate(-2px, 2px); }
      60% { clip-path: inset(25% 0 58% 0); transform: translate(2px, 2px); }
      80% { clip-path: inset(54% 0 7% 0); transform: translate(-2px, -2px); }
    }
    
    @keyframes glitch-anim-2 {
      0%, 100% { clip-path: inset(25% 0 58% 0); transform: translate(2px, 0); }
      20% { clip-path: inset(54% 0 7% 0); transform: translate(-2px, 2px); }
      40% { clip-path: inset(92% 0 1% 0); transform: translate(2px, -2px); }
      60% { clip-path: inset(40% 0 61% 0); transform: translate(-2px, 0); }
      80% { clip-path: inset(43% 0 1% 0); transform: translate(2px, 2px); }
    }

    @keyframes scanline-flicker {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 0.1; }
    }

    @keyframes static-noise {
      0%, 100% { background-position: 0 0; }
      10% { background-position: -5% -10%; }
      20% { background-position: -15% 5%; }
      30% { background-position: 7% -25%; }
      40% { background-position: -5% 25%; }
      50% { background-position: -15% 10%; }
      60% { background-position: 15% 0%; }
      70% { background-position: 0% 15%; }
      80% { background-position: 3% 35%; }
      90% { background-position: -10% 10%; }
    }

    .glitch-text::before,
    .glitch-text::after {
      content: attr(data-text);
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    .glitch-text::before {
      color: #8b5cf6;
      animation: glitch-anim-1 2s infinite linear alternate-reverse;
      z-index: -1;
    }

    .glitch-text::after {
      color: #10b981;
      animation: glitch-anim-2 3s infinite linear alternate-reverse;
      z-index: -2;
    }
  `}</style>
);

// ============================================
// MAIN COMPONENT
// ============================================
export function SystemInterferenceOverlay({
  isActive,
  type = 'ACCESS_DENIED',
  message,
  cooldownSeconds = 10,
  onDismiss,
  autoHide = true,
  autoHideDelay = 5000,
}: SystemInterferenceOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [countdown, setCountdown] = useState(cooldownSeconds);
  const [visible, setVisible] = useState(false);

  // Handle visibility with delay for exit animation
  useEffect(() => {
    if (isActive) {
      setVisible(true);
      setCountdown(cooldownSeconds);
    }
  }, [isActive, cooldownSeconds]);

  // Countdown timer
  useEffect(() => {
    if (!isActive || countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, countdown]);

  // Auto-hide after delay
  useEffect(() => {
    if (!isActive || !autoHide) return;

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onDismiss?.(), 500);
    }, autoHideDelay);

    return () => clearTimeout(timer);
  }, [isActive, autoHide, autoHideDelay, onDismiss]);

  // Anime.js glitch effect
  useEffect(() => {
    if (!isActive || !overlayRef.current) return;

    // Screen shake effect
    anime({
      targets: overlayRef.current,
      translateX: [
        { value: -10, duration: 50 },
        { value: 10, duration: 50 },
        { value: -5, duration: 50 },
        { value: 5, duration: 50 },
        { value: 0, duration: 50 },
      ],
      easing: 'easeInOutQuad',
      loop: 3,
    });

    // Flash effect
    anime({
      targets: overlayRef.current.querySelector('.flash-layer'),
      opacity: [0.8, 0],
      duration: 200,
      easing: 'easeOutExpo',
    });
  }, [isActive]);

  const handleDismiss = useCallback(() => {
    setVisible(false);
    setTimeout(() => onDismiss?.(), 500);
  }, [onDismiss]);

  const errorContent = ERROR_MESSAGES[type];

  return (
    <>
      <GlitchStyles />
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center"
            onClick={handleDismiss}
          >
            {/* Flash layer */}
            <div className="flash-layer absolute inset-0 bg-violet-500 pointer-events-none" />

            {/* Static noise background */}
            <div 
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                animation: 'static-noise 0.5s steps(10) infinite',
              }}
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm" />

            {/* Scanlines */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139, 92, 246, 0.03) 2px, rgba(139, 92, 246, 0.03) 4px)',
                animation: 'scanline-flicker 0.1s infinite',
              }}
            />

            {/* Content */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: -20 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative z-10 max-w-lg w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Error box */}
              <div className="bg-slate-900/90 border-2 border-red-500/50 rounded-sm p-8 shadow-[0_0_50px_rgba(239,68,68,0.3)]">
                {/* Terminal header */}
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-800">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-slate-600" />
                  </div>
                  <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest">
                    SYSTEM_INTERFERENCE_DETECTED
                  </span>
                </div>

                {/* Glitch title */}
                <h1 
                  className="glitch-text relative text-2xl md:text-3xl font-black text-red-400 uppercase tracking-wider mb-4"
                  data-text={errorContent.title}
                >
                  {errorContent.title}
                </h1>

                {/* Subtitle */}
                <p className="text-slate-400 font-mono text-sm uppercase tracking-wider mb-6">
                  {message || errorContent.subtitle}
                </p>

                {/* Countdown (for rate limits) */}
                {type === 'RATE_LIMITED' && countdown > 0 && (
                  <div className="mb-6">
                    <div className="flex items-center gap-3">
                      <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                        COOLDOWN_REMAINING:
                      </div>
                      <div className="text-2xl font-black text-violet-400 font-mono">
                        {countdown}s
                      </div>
                    </div>
                    <div className="mt-2 h-1 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: '100%' }}
                        animate={{ width: '0%' }}
                        transition={{ duration: cooldownSeconds, ease: 'linear' }}
                        className="h-full bg-gradient-to-r from-violet-500 to-emerald-500"
                      />
                    </div>
                  </div>
                )}

                {/* Dismiss button */}
                <button
                  onClick={handleDismiss}
                  className="w-full py-3 bg-slate-800/50 border border-slate-700 rounded-sm text-slate-300 font-mono text-sm uppercase tracking-wider hover:bg-slate-800 hover:border-violet-500/50 transition-all"
                >
                  [ACKNOWLEDGE_ERROR]
                </button>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-[9px] font-mono text-slate-600 uppercase">
                    ERR_CODE: {type}
                  </span>
                  <span className="text-[9px] font-mono text-slate-600 uppercase">
                    SPROUTLY_SECURITY_v1.0
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ============================================
// HOOK FOR EASY USAGE
// ============================================
export function useSystemInterference() {
  const [state, setState] = useState<{
    isActive: boolean;
    type: InterferenceType;
    message?: string;
    cooldownSeconds?: number;
  }>({
    isActive: false,
    type: 'ACCESS_DENIED',
  });

  const trigger = useCallback((
    type: InterferenceType,
    options?: { message?: string; cooldownSeconds?: number }
  ) => {
    setState({
      isActive: true,
      type,
      message: options?.message,
      cooldownSeconds: options?.cooldownSeconds,
    });
  }, []);

  const dismiss = useCallback(() => {
    setState((prev) => ({ ...prev, isActive: false }));
  }, []);

  return {
    ...state,
    trigger,
    dismiss,
  };
}

export default SystemInterferenceOverlay;
