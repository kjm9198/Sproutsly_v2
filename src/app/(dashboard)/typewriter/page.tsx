"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Home,
  Trophy,
  Target,
  Clock,
  Zap,
  TrendingUp,
  Settings,
  Check,
  Terminal,
  Play,
  Hash,
  Shield,
} from "lucide-react";
import confetti from "canvas-confetti";
import anime from "animejs";
import {
  generateSession,
  getIndentation,
  getLineContent,
  type Difficulty,
} from "@/data/typing-snippets-v3";
import { getCharactersWithColors } from "@/lib/python-highlighter";
import {
  createSimulatorState,
  executeLine,
  resetSimulator,
  type SimulatorState,
  type ConsoleOutput,
} from "@/lib/python-simulator";

// ============================================
// Types
// ============================================
type FontSize = "sm" | "md" | "lg" | "xl";
type TestMode = "time" | "lines";
type TimeOption = 30 | 60 | 120 | "custom";
type LineOption = 5 | 10 | 15 | 25 | "custom";

interface LineState {
  index: number;
  line: string;
  indentation: string;
  content: string;
  typed: string;
  isComplete: boolean;
  errors: number;
}

// ============================================
// Grading Logic (Modern Precision)
// ============================================

interface GradeResult {
  grade: "S" | "A" | "B" | "C" | "F";
  label: string;
  color: string;
  shadow: string;
  ringColor: string;
  message: string;
  passed: boolean;
}

const calculateMissionGrade = (wpm: number, accuracy: number, totalChars: number = 1): GradeResult => {
  // 1. Non-Participation Rule - If totalChars or wpm is 0, automatic F
  if (totalChars === 0 || wpm === 0) {
    return {
      grade: "F",
      label: "SYSTEM ERROR",
      color: "from-red-500 to-rose-600",
      shadow: "drop-shadow-[0_0_30px_rgba(220,38,38,0.6)]",
      ringColor: "#ef4444",
      message: "CONNECTION INTERFERENCE DETECTED",
      passed: false
    };
  }

  // 3. Weighted Letter Grading
  if (wpm > 80 && accuracy >= 98) {
    return {
      grade: "S",
      label: "LEGENDARY",
      color: "from-amber-400 via-yellow-300 to-amber-500",
      shadow: "drop-shadow-[0_0_60px_rgba(251,191,36,0.8)]",
      ringColor: "#fbbf24",
      message: "SYSTEM SECURED",
      passed: true
    };
  }
  
  if (wpm > 60 && accuracy >= 95) {
     return {
      grade: "A",
      label: "EXCELLENT",
      color: "from-emerald-400 to-cyan-400",
      shadow: "drop-shadow-[0_0_40px_rgba(16,185,129,0.6)]",
      ringColor: "#10b981",
      message: "LINK ESTABLISHED",
      passed: true
    };
  }

  if (wpm > 40 && accuracy >= 90) {
    return {
      grade: "B",
      label: "GOOD",
      color: "from-blue-400 to-indigo-500",
      shadow: "drop-shadow-[0_0_30px_rgba(99,102,241,0.5)]",
      ringColor: "#6366f1",
      message: "STABILIZING LINK",
      passed: true
    };
  }

  if (wpm > 20 || accuracy >= 80) {
     return {
      grade: "C",
      label: "PASSING",
      color: "from-orange-400 to-amber-500",
      shadow: "drop-shadow-[0_0_20px_rgba(249,115,22,0.5)]",
      ringColor: "#f97316",
      message: "WEAK SIGNAL",
      passed: true
    };
  }

  // F Rank
  return {
    grade: "F",
    label: "NEEDS WORK",
    color: "from-red-500 to-rose-600",
    shadow: "drop-shadow-[0_0_30px_rgba(220,38,38,0.6)]",
    ringColor: "#ef4444",
    message: "SIGNAL UNSTABLE",
    passed: false
  };
};

// ============================================
// Constants
// ============================================
const FONT_SIZES: Record<FontSize, { active: string; ghost: string }> = {
  sm: { active: "text-xl", ghost: "text-lg" },
  md: { active: "text-2xl", ghost: "text-xl" },
  lg: { active: "text-3xl", ghost: "text-2xl" },
  xl: { active: "text-4xl", ghost: "text-3xl" },
};

// ============================================
// Audio Hook - Premium Thock System
// ============================================
const useTypewriterSound = () => {
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("typewriter-muted") === "true";
    }
    return false;
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const clickBufferRef = useRef<AudioBuffer | null>(null);
  const enterBufferRef = useRef<AudioBuffer | null>(null);
  const errorBufferRef = useRef<AudioBuffer | null>(null);
  const successBufferRef = useRef<AudioBuffer | null>(null);
  const bootBufferRef = useRef<AudioBuffer | null>(null);

  useEffect(() => {
    const initAudio = async () => {
      try {
        audioContextRef.current = new (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();

        const sampleRate = audioContextRef.current.sampleRate;

        // Premium Thock Click - Deep mechanical switch sound
        const clickDuration = 0.06;
        const clickBuffer = audioContextRef.current.createBuffer(1, sampleRate * clickDuration, sampleRate);
        const clickData = clickBuffer.getChannelData(0);
        for (let i = 0; i < clickData.length; i++) {
          const t = i / sampleRate;
          const envelope = Math.exp(-t * 80);
          // Lower frequency for thockier sound
          const thock = Math.sin(2 * Math.PI * 180 * t) * 0.5;
          const click = Math.sin(2 * Math.PI * 3000 * t) * Math.exp(-t * 200) * 0.3;
          const body = Math.sin(2 * Math.PI * 400 * t) * Math.exp(-t * 60) * 0.4;
          clickData[i] = envelope * (thock + click + body);
        }
        clickBufferRef.current = clickBuffer;

        // Enter sound - satisfying deep thud
        const enterDuration = 0.15;
        const enterBuffer = audioContextRef.current.createBuffer(1, sampleRate * enterDuration, sampleRate);
        const enterData = enterBuffer.getChannelData(0);
        for (let i = 0; i < enterData.length; i++) {
          const t = i / sampleRate;
          const envelope = Math.exp(-t * 25);
          const thud = Math.sin(2 * Math.PI * 120 * t) * 0.6;
          const click = Math.sin(2 * Math.PI * 600 * t) * Math.exp(-t * 40) * 0.3;
          const slide = Math.sin(2 * Math.PI * (300 - t * 1500) * t) * 0.2;
          enterData[i] = envelope * (thud + click + slide);
        }
        enterBufferRef.current = enterBuffer;

        // Error sound - muted thunk
        const errorDuration = 0.1;
        const errorBuffer = audioContextRef.current.createBuffer(1, sampleRate * errorDuration, sampleRate);
        const errorData = errorBuffer.getChannelData(0);
        for (let i = 0; i < errorData.length; i++) {
          const t = i / sampleRate;
          const envelope = Math.exp(-t * 50);
          const thud = Math.sin(2 * Math.PI * 100 * t) * 0.5;
          errorData[i] = envelope * thud;
        }
        errorBufferRef.current = errorBuffer;

        // Success sound - cinematic bass hit + digital tally
        const successDuration = 0.8;
        const successBuffer = audioContextRef.current.createBuffer(1, sampleRate * successDuration, sampleRate);
        const successData = successBuffer.getChannelData(0);
        for (let i = 0; i < successData.length; i++) {
          const t = i / sampleRate;
          // Heavy bass impact
          const impact = Math.sin(2 * Math.PI * 60 * t) * Math.exp(-t * 8) * 0.7;
          // Sub bass rumble
          const sub = Math.sin(2 * Math.PI * 35 * t) * Math.exp(-t * 4) * 0.5;
          // High freq shimmer
          const shimmer = Math.sin(2 * Math.PI * 2000 * t) * Math.exp(-t * 15) * 0.15;
          // Rising tone
          const rise = Math.sin(2 * Math.PI * (400 + t * 800) * t) * Math.exp(-t * 6) * 0.2;
          successData[i] = impact + sub + shimmer + rise;
        }
        successBufferRef.current = successBuffer;

        // Boot sound - digital startup
        const bootDuration = 0.3;
        const bootBuffer = audioContextRef.current.createBuffer(1, sampleRate * bootDuration, sampleRate);
        const bootData = bootBuffer.getChannelData(0);
        for (let i = 0; i < bootData.length; i++) {
          const t = i / sampleRate;
          const beep = Math.sin(2 * Math.PI * 800 * t) * Math.exp(-t * 20) * 0.3;
          const chirp = Math.sin(2 * Math.PI * (400 + t * 2000) * t) * Math.exp(-t * 15) * 0.2;
          bootData[i] = beep + chirp;
        }
        bootBufferRef.current = bootBuffer;
      } catch {
        console.warn("Audio initialization failed");
      }
    };

    initAudio();
    return () => { audioContextRef.current?.close(); };
  }, []);

  const playBuffer = useCallback((buffer: AudioBuffer | null, volume: number = 0.3, pitchVariation = false) => {
    if (isMuted || !audioContextRef.current || !buffer) return;
    try {
      const source = audioContextRef.current.createBufferSource();
      source.buffer = buffer;
      // Randomize pitch for organic feel (0.95 - 1.05)
      if (pitchVariation) {
        source.playbackRate.value = 0.95 + Math.random() * 0.1;
      }
      const gainNode = audioContextRef.current.createGain();
      gainNode.gain.value = volume;
      source.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);
      source.start(0);
    } catch { /* Silent fail */ }
  }, [isMuted]);

  const playClick = useCallback(() => playBuffer(clickBufferRef.current, 0.35, true), [playBuffer]);
  const playEnter = useCallback(() => playBuffer(enterBufferRef.current, 0.5), [playBuffer]);
  const playError = useCallback(() => playBuffer(errorBufferRef.current, 0.35), [playBuffer]);
  const playSuccess = useCallback(() => playBuffer(successBufferRef.current, 0.6), [playBuffer]);
  const playBoot = useCallback(() => playBuffer(bootBufferRef.current, 0.25), [playBuffer]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const newValue = !prev;
      localStorage.setItem("typewriter-muted", String(newValue));
      return newValue;
    });
  }, []);

  return { playClick, playEnter, playError, playSuccess, playBoot, isMuted, toggleMute };
};

// ============================================
// Highlighted Line Component (Pure CSS Cursor + Bloom)
// ============================================
const HighlightedLine = ({
  line,
  typedText,
  showCaret,
  isActive,
  fontSize,
}: {
  line: string;
  typedText: string;
  showCaret: boolean;
  isActive: boolean;
  fontSize: FontSize;
}) => {
  const chars = useMemo(() => getCharactersWithColors(line), [line]);
  const fontClass = isActive ? FONT_SIZES[fontSize].active : FONT_SIZES[fontSize].ghost;
  
  return (
    <div
      className={`font-mono ${fontClass} leading-relaxed whitespace-pre relative ${isActive ? "drop-shadow-[0_0_8px_rgba(99,102,241,0.4)]" : ""}`}
    >
      {chars.map((c, i) => {
        const typedChar = typedText[i];
        const isTyped = i < typedText.length;
        const isCorrect = typedChar === c.char;
        const isCurrent = i === typedText.length && showCaret;
        
        let colorClass = c.className;
        if (isTyped) {
          if (isCorrect) {
            colorClass = "text-slate-500"; // Correctly typed - dimmed
          } else {
            colorClass = "text-red-500 bg-red-500/20"; // Wrong - red with highlight
          }
        } else if (!isActive) {
          colorClass = "text-slate-400";
        }
        
        return (
          <span key={i} className="relative inline-block">
            {/* Pure CSS Cursor - No Framer Motion for position */}
            {isCurrent && (
              <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.9),0_0_30px_rgba(34,211,238,0.5)] animate-blink" />
            )}
            <span className={`${colorClass} transition-colors duration-75 rounded-sm`}>
              {/* Show the wrong character that was typed, or the expected character */}
              {isTyped && !isCorrect ? typedChar : (c.char === " " ? "\u00A0" : c.char)}
            </span>
          </span>
        );
      })}
      {/* Caret at end */}
      {typedText.length >= chars.length && showCaret && (
        <span className="inline-block w-0.5 h-[1.2em] bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.9),0_0_30px_rgba(34,211,238,0.5)] align-middle animate-blink" />
      )}
    </div>
  );
};

// ============================================
// Console Output Panel with Boot Sequence
// ============================================
const ConsolePanel = ({ outputs, isBooted = false, bootMessages = [] }: { 
  outputs: ConsoleOutput[]; 
  isBooted?: boolean;
  bootMessages?: string[];
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [outputs, bootMessages]);
  
  return (
    <div className="h-full flex flex-col bg-slate-950/80 rounded-lg border border-slate-800/50 relative overflow-hidden">
      {/* CRT Scanlines Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 opacity-[0.03]"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)"
        }}
      />
      
      {/* Console Header */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-800/50 relative z-20">
        <Terminal className="w-4 h-4 text-emerald-400" />
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Output</span>
        {isBooted && (
          <span className="ml-auto text-[10px] text-emerald-400 animate-pulse">● LIVE</span>
        )}
      </div>
      
      {/* Console Content */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-1 relative z-20"
      >
        {/* Boot Sequence */}
        {bootMessages.map((msg, idx) => (
          <motion.div
            key={`boot-${idx}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.15 }}
            className="text-slate-500"
          >
            {msg}
          </motion.div>
        ))}
        
        {/* Execution Output */}
        {isBooted && outputs.length === 0 && (
          <div className="text-slate-600 italic mt-2">Awaiting execution...</div>
        )}
        {outputs.map((output) => (
          <motion.div
            key={output.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${
              output.type === "output" 
                ? "text-emerald-400" 
                : output.type === "assignment"
                ? "text-amber-400"
                : output.type === "error"
                ? "text-red-400"
                : "text-slate-500"
            }`}
          >
            {output.content}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// Settings Bar - Premium Glass Track Design
// ============================================
import { useUI } from '@/context/UIContext';
import { useSidebar } from '@/providers/sidebar-provider';

const SettingsBar = ({
  mode,
  setMode,
  timeValue,
  setTimeValue,
  lineValue,
  setLineValue,
  customTime,
  setCustomTime,
  customLines,
  setCustomLines,
  difficulty,
  setDifficulty,
  isMuted,
  toggleMute,
  disabled,
  onSettingsChange,
}: {
  mode: TestMode;
  setMode: (m: TestMode) => void;
  timeValue: TimeOption;
  setTimeValue: (v: TimeOption) => void;
  lineValue: LineOption;
  setLineValue: (v: LineOption) => void;
  customTime: number;
  setCustomTime: (v: number) => void;
  customLines: number;
  setCustomLines: (v: number) => void;
  difficulty: Difficulty;
  setDifficulty: (d: Difficulty) => void;
  isMuted: boolean;
  toggleMute: () => void;
  disabled: boolean;
  onSettingsChange?: () => void;
}) => {
  // Kinetic feedback on selection change
  const flashTimerDisplay = useCallback(() => {
    anime({
      targets: '.timer-display',
      opacity: [0.5, 1],
      scale: [1.1, 1],
      duration: 300,
      easing: 'easeOutExpo'
    });
  }, []);

  // Handler functions with kinetic feedback
  const handleDifficultyChange = useCallback((d: Difficulty) => {
    if (!disabled && d !== difficulty) {
      setDifficulty(d);
      onSettingsChange?.();
      flashTimerDisplay();
    }
  }, [disabled, difficulty, setDifficulty, onSettingsChange, flashTimerDisplay]);

  const handleModeChange = useCallback((m: TestMode) => {
    if (!disabled && m !== mode) {
      setMode(m);
      onSettingsChange?.();
      flashTimerDisplay();
    }
  }, [disabled, mode, setMode, onSettingsChange, flashTimerDisplay]);

  const handleTimeChange = useCallback((val: TimeOption) => {
    if (!disabled && val !== timeValue) {
      setTimeValue(val);
      onSettingsChange?.();
      flashTimerDisplay();
    }
  }, [disabled, timeValue, setTimeValue, onSettingsChange, flashTimerDisplay]);

  const handleLineChange = useCallback((val: LineOption) => {
    if (!disabled && val !== lineValue) {
      setLineValue(val);
      onSettingsChange?.();
      flashTimerDisplay();
    }
  }, [disabled, lineValue, setLineValue, onSettingsChange, flashTimerDisplay]);

  // Position relative to content center - shift when sidebar is visible/pinned
  const { isPinned } = useUI();
  const { isCollapsed } = useSidebar();
  // When sidebar is open and pinned, it occupies 280px; content center shifts by half (140px)
  const sidebarShift = !isCollapsed && isPinned ? 140 : 0;

  return (
    <div
      className="fixed top-16 -translate-x-1/2 z-40"
      style={{ left: `calc(50% + ${sidebarShift}px)` }}
    >
      <div className="bg-slate-950/80 backdrop-blur-2xl border border-white/[0.08] rounded-2xl">
        {/* Fixed width container */}
        <div className="w-[900px] h-14 px-6 flex items-center justify-between">
          
          {/* SECTOR Toggle Group - Glass Track */}
          <LayoutGroup id="sector">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500 mr-2">
                SECTOR
              </span>
              <div className="flex items-center gap-0.5 p-1 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                {(["beginner", "intermediate", "advanced"] as Difficulty[]).map((d) => (
                  <motion.button
                    key={d}
                    onClick={() => handleDifficultyChange(d)}
                    disabled={disabled}
                    whileHover={{ scale: disabled ? 1 : 1.02 }}
                    whileTap={{ scale: disabled ? 1 : 0.98 }}
                    className={`relative w-[90px] py-1.5 rounded-lg text-[11px] font-mono font-semibold uppercase tracking-wider transition-colors duration-200 ${
                      difficulty === d
                        ? "text-white"
                        : "text-slate-500 hover:text-slate-300"
                    } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    {difficulty === d && (
                      <motion.div
                        layoutId="sector-indicator"
                        className="absolute inset-0 bg-emerald-500/20 border border-emerald-500/50 rounded-lg"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">
                      {d === "beginner" ? "ALPHA" : d === "intermediate" ? "BETA" : "GAMMA"}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </LayoutGroup>

          {/* Subtle Divider */}
          <div className="h-6 w-px bg-white/[0.06]" />

          {/* Mode Toggle Group - Glass Track */}
          <LayoutGroup id="mode">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500 mr-2">
                MODE
              </span>
              <div className="flex items-center gap-0.5 p-1 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                {(["time", "lines"] as TestMode[]).map((m) => (
                  <motion.button
                    key={m}
                    onClick={() => handleModeChange(m)}
                    disabled={disabled}
                    whileHover={{ scale: disabled ? 1 : 1.02 }}
                    whileTap={{ scale: disabled ? 1 : 0.98 }}
                    className={`relative w-[70px] flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold uppercase tracking-wider transition-colors duration-200 ${
                      mode === m
                        ? "text-white"
                        : "text-slate-500 hover:text-slate-300"
                    } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    {mode === m && (
                      <motion.div
                        layoutId="mode-indicator"
                        className="absolute inset-0 bg-slate-500/20 border border-slate-400/30 rounded-lg"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {m === "time" ? <Clock className="w-3 h-3" /> : <Hash className="w-3 h-3" />}
                      {m === "time" ? "TIME" : "LINES"}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </LayoutGroup>

          {/* Subtle Divider */}
          <div className="h-6 w-px bg-white/[0.06]" />

          {/* Value Toggle Group - Glass Track with Sliding Pill */}
          <LayoutGroup id="value">
            <div className="flex items-center gap-2">
              <div className="w-[60px]">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500">
                  {mode === "time" ? "SECONDS" : "LINES"}
                </span>
              </div>
              <div className="w-[210px] flex items-center gap-0.5 p-1 rounded-xl bg-slate-900/60 border border-white/[0.06]">
                {mode === "time" ? (
                  <>
                    {([30, 60, 120] as const).map((val) => (
                      <motion.button
                        key={val}
                        onClick={() => handleTimeChange(val)}
                        disabled={disabled}
                        whileHover={{ scale: disabled ? 1 : 1.05 }}
                        whileTap={{ scale: disabled ? 1 : 0.95 }}
                        className={`relative w-[50px] py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors duration-200 ${
                          timeValue === val
                            ? "text-white"
                            : "text-slate-500 hover:text-slate-300"
                        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                      >
                        {timeValue === val && (
                          <motion.div
                            layoutId="value-indicator"
                            className="absolute inset-0 bg-purple-500/25 border border-purple-400/40 rounded-lg"
                            transition={{ type: "spring", stiffness: 500, damping: 35 }}
                          />
                        )}
                        <span className="relative z-10">{val}</span>
                      </motion.button>
                    ))}
                    <motion.button
                      onClick={() => handleTimeChange("custom")}
                      disabled={disabled}
                      whileHover={{ scale: disabled ? 1 : 1.05 }}
                      whileTap={{ scale: disabled ? 1 : 0.95 }}
                      className={`relative w-[36px] flex items-center justify-center py-1.5 rounded-lg transition-colors duration-200 ${
                        timeValue === "custom"
                          ? "text-white"
                          : "text-slate-500 hover:text-slate-300"
                      } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      {timeValue === "custom" && (
                        <motion.div
                          layoutId="value-indicator"
                          className="absolute inset-0 bg-purple-500/25 border border-purple-400/40 rounded-lg"
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <Settings className="relative z-10 w-3.5 h-3.5" />
                    </motion.button>
                  </>
                ) : (
                  <>
                    {([5, 10, 15, 25] as const).map((val) => (
                      <motion.button
                        key={val}
                        onClick={() => handleLineChange(val)}
                        disabled={disabled}
                        whileHover={{ scale: disabled ? 1 : 1.05 }}
                        whileTap={{ scale: disabled ? 1 : 0.95 }}
                        className={`relative w-[40px] py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors duration-200 ${
                          lineValue === val
                            ? "text-white"
                            : "text-slate-500 hover:text-slate-300"
                        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                      >
                        {lineValue === val && (
                          <motion.div
                            layoutId="value-indicator"
                            className="absolute inset-0 bg-purple-500/25 border border-purple-400/40 rounded-lg"
                            transition={{ type: "spring", stiffness: 500, damping: 35 }}
                          />
                        )}
                        <span className="relative z-10">{val}</span>
                      </motion.button>
                    ))}
                    <motion.button
                      onClick={() => handleLineChange("custom")}
                      disabled={disabled}
                      whileHover={{ scale: disabled ? 1 : 1.05 }}
                      whileTap={{ scale: disabled ? 1 : 0.95 }}
                      className={`relative w-[30px] flex items-center justify-center py-1.5 rounded-lg transition-colors duration-200 ${
                        lineValue === "custom"
                          ? "text-white"
                          : "text-slate-500 hover:text-slate-300"
                      } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      {lineValue === "custom" && (
                        <motion.div
                          layoutId="value-indicator"
                          className="absolute inset-0 bg-purple-500/25 border border-purple-400/40 rounded-lg"
                          transition={{ type: "spring", stiffness: 500, damping: 35 }}
                        />
                      )}
                      <Settings className="relative z-10 w-3.5 h-3.5" />
                    </motion.button>
                  </>
                )}
              </div>
            </div>
          </LayoutGroup>

          {/* Subtle Divider */}
          <div className="h-6 w-px bg-white/[0.06]" />

          {/* Sound Toggle - Minimal */}
          <motion.button
            onClick={toggleMute}
            disabled={disabled}
            whileHover={{ scale: disabled ? 1 : 1.05 }}
            whileTap={{ scale: disabled ? 1 : 0.95 }}
            className={`w-[50px] flex items-center justify-center gap-1 py-1.5 rounded-xl transition-all duration-200 border ${
              !isMuted
                ? "bg-slate-500/20 text-white border-slate-400/30"
                : "bg-transparent text-slate-500 border-transparent hover:text-slate-300 hover:border-white/[0.06]"
            } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </motion.button>
        </div>

        {/* Custom Input Row - Refined */}
        <AnimatePresence>
          {(timeValue === "custom" || lineValue === "custom") && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 44, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="w-[900px] h-11 px-6 flex items-center justify-center border-t border-white/[0.04] bg-slate-900/30">
                {mode === "time" && timeValue === "custom" && (
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">CUSTOM:</span>
                    <input
                      type="number"
                      min={10}
                      max={300}
                      value={customTime}
                      onChange={(e) => {
                        setCustomTime(Math.max(10, Math.min(300, parseInt(e.target.value) || 30)));
                        onSettingsChange?.();
                      }}
                      disabled={disabled}
                      className="w-20 px-3 py-1.5 bg-slate-800/50 border border-white/[0.08] rounded-lg text-sm text-white text-center font-mono font-medium focus:outline-none focus:border-purple-400/50 transition-colors"
                    />
                    <span className="text-[10px] font-mono text-slate-600">SEC</span>
                  </div>
                )}
                {mode === "lines" && lineValue === "custom" && (
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">CUSTOM:</span>
                    <input
                      type="number"
                      min={3}
                      max={50}
                      value={customLines}
                      onChange={(e) => {
                        setCustomLines(Math.max(3, Math.min(50, parseInt(e.target.value) || 10)));
                        onSettingsChange?.();
                      }}
                      disabled={disabled}
                      className="w-20 px-3 py-1.5 bg-slate-800/50 border border-white/[0.08] rounded-lg text-sm text-white text-center font-mono font-medium focus:outline-none focus:border-purple-400/50 transition-colors"
                    />
                    <span className="text-[10px] font-mono text-slate-600">LINES</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ============================================
// Animated Counter Component
// ============================================
const AnimatedCounter = ({ value, duration = 1500 }: { value: number; duration?: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplayValue(Math.round(value * eased));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration]);
  
  return <>{displayValue}</>;
};

// ============================================
// Full-Width Tactical Graph
// ============================================
const TacticalGraph = ({ data, delay = 0.5 }: { data: number[]; delay?: number }) => {
  const [isDrawn, setIsDrawn] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsDrawn(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);
  
  // Generate sample data if not enough
  const displayData = data.length >= 3 ? data : Array.from({ length: 12 }, (_, i) => {
    const base = 15 + i * 2;
    const variance = Math.sin(i * 0.8) * 8;
    return Math.max(5, Math.round(base + variance));
  });
  
  const max = Math.max(...displayData, 1);
  const min = Math.min(...displayData, 0);
  const avg = Math.round(displayData.reduce((a, b) => a + b, 0) / displayData.length);
  const peak = Math.max(...displayData);
  const range = max - min || 1;
  const width = 800;
  const height = 140;
  const padding = 30;
  
  const getPoint = (val: number, i: number) => {
    const x = padding + (i / (displayData.length - 1)) * (width - 2 * padding);
    const y = height - padding - ((val - min) / range) * (height - 2 * padding);
    return { x, y };
  };
  
  const points = displayData.map((val, i) => {
    const { x, y } = getPoint(val, i);
    return `${x},${y}`;
  }).join(" ");
  
  const pathD = `M ${points.split(" ").join(" L ")}`;
  const areaPath = `${pathD} L ${width - padding},${height - padding} L ${padding},${height - padding} Z`;
  
  // Average line Y position
  const avgY = height - padding - ((avg - min) / range) * (height - 2 * padding);
  
  return (
    <div className="relative w-full">
      {/* Stats overlay */}
      <div className="absolute top-2 right-4 flex gap-4 z-10">
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/80 rounded-lg border border-slate-700/50">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-xs text-slate-400">Peak: <span className="text-cyan-400 font-bold">{peak}</span></span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/80 rounded-lg border border-slate-700/50">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs text-slate-400">Avg: <span className="text-amber-400 font-bold">{avg}</span></span>
        </div>
      </div>
      
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-36" preserveAspectRatio="none">
        {/* Grid lines */}
        <g className="text-slate-800">
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={`h-${i}`}
              x1={padding}
              y1={padding + (i * (height - 2 * padding)) / 4}
              x2={width - padding}
              y2={padding + (i * (height - 2 * padding)) / 4}
              stroke="currentColor"
              strokeWidth="0.5"
              strokeDasharray="4"
              opacity="0.3"
            />
          ))}
          {Array.from({ length: displayData.length }, (_, i) => (
            <line
              key={`v-${i}`}
              x1={padding + (i * (width - 2 * padding)) / (displayData.length - 1)}
              y1={padding}
              x2={padding + (i * (width - 2 * padding)) / (displayData.length - 1)}
              y2={height - padding}
              stroke="currentColor"
              strokeWidth="0.5"
              strokeDasharray="4"
              opacity="0.15"
            />
          ))}
        </g>
        
        {/* Average line */}
        <motion.line
          x1={padding}
          y1={avgY}
          x2={width - padding}
          y2={avgY}
          stroke="#f59e0b"
          strokeWidth="1"
          strokeDasharray="6 4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isDrawn ? 0.6 : 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        />
        
        {/* Area fill with animated gradient */}
        <motion.path
          d={areaPath}
          fill="url(#tactical-gradient-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: isDrawn ? 0.4 : 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
        
        {/* The line with glow */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="url(#tactical-gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: isDrawn ? 1 : 0, opacity: isDrawn ? 1 : 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        
        {/* Interactive data points */}
        {displayData.map((val, i) => {
          const { x, y } = getPoint(val, i);
          const isHovered = hoveredPoint === i;
          const isPeak = val === peak;
          return (
            <g key={i}>
              {/* Pulse effect for peak */}
              {isPeak && isDrawn && (
                <motion.circle
                  cx={x}
                  cy={y}
                  r="12"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
              
              {/* Vertical line on hover */}
              {isHovered && (
                <line
                  x1={x}
                  y1={padding}
                  x2={x}
                  y2={height - padding}
                  stroke="#06b6d4"
                  strokeWidth="1"
                  opacity="0.5"
                />
              )}
              
              {/* Data point */}
              <motion.circle
                cx={x}
                cy={y}
                r={isHovered ? 7 : isPeak ? 6 : 4}
                fill={isPeak ? "#06b6d4" : isHovered ? "#8b5cf6" : "#06b6d4"}
                stroke={isPeak || isHovered ? "#fff" : "transparent"}
                strokeWidth="2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isDrawn ? 1 : 0, opacity: isDrawn ? 1 : 0 }}
                transition={{ duration: 0.3, delay: 0.8 + i * 0.05 }}
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
                style={{ cursor: "pointer" }}
              />
              
              {/* Value tooltip */}
              {isHovered && (
                <g>
                  <rect
                    x={x - 25}
                    y={y - 35}
                    width="50"
                    height="24"
                    rx="6"
                    fill="#1e293b"
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={y - 18}
                    textAnchor="middle"
                    fill="#f1f5f9"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    {val} WPM
                  </text>
                </g>
              )}
            </g>
          );
        })}
        
        <defs>
          <linearGradient id="tactical-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="tactical-gradient-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>
      
      {/* Axis labels */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-8 text-[10px] text-slate-500 uppercase tracking-widest">
        <span>Start</span>
        <span className="text-cyan-400 font-medium">WPM Over Time</span>
        <span>End</span>
      </div>
    </div>
  );
};

// ============================================
// Grade Rank Component - Premium "Slam" Animation
// ============================================
const GradeRank = ({ wpm, accuracy, totalChars = 100 }: { wpm: number; accuracy: number; totalChars?: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gradeRef = useRef<HTMLDivElement>(null);
  
  // Use unified grading logic
  const { grade, color: gradeColor, label: gradeLabel, ringColor, passed } = calculateMissionGrade(wpm, accuracy, totalChars);
  
  const scorePercent = Math.min(accuracy, 100);
  const circumference = 2 * Math.PI * 85;
  const strokeDashoffset = circumference - (scorePercent / 100) * circumference;

  // Anime.js "Slam" effect on mount
  useEffect(() => {
    if (gradeRef.current && containerRef.current) {
      // Grade letter slam animation
      anime({
        targets: gradeRef.current,
        scale: [5, 1],
        opacity: [0, 1],
        rotate: [15, 0],
        duration: 600,
        delay: 400,
        easing: 'easeOutExpo',
      });
      
      // Screen shake on slam (only for passing grades)
      if (passed) {
        anime({
          targets: containerRef.current,
          translateX: [
            { value: -4, duration: 50 },
            { value: 4, duration: 50 },
            { value: -3, duration: 50 },
            { value: 3, duration: 50 },
            { value: 0, duration: 50 },
          ],
          translateY: [
            { value: -2, duration: 50 },
            { value: 2, duration: 50 },
            { value: -1, duration: 50 },
            { value: 1, duration: 50 },
            { value: 0, duration: 50 },
          ],
          delay: 400,
          easing: 'easeOutQuad',
        });
      }
    }
  }, [passed]);
  
  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative flex items-center justify-center"
    >
      {/* SVG Ring with path drawing animation */}
      <svg width="220" height="220" className="absolute -rotate-90">
        {/* Background ring - subtle */}
        <circle
          cx="110"
          cy="110"
          r="85"
          fill="none"
          stroke="#1e293b"
          strokeWidth="4"
        />
        {/* Progress ring - SVG path drawing */}
        <motion.circle
          cx="110"
          cy="110"
          r="85"
          fill="none"
          stroke={ringColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
          style={{ filter: `drop-shadow(0 0 8px ${ringColor}40)` }}
        />
      </svg>
      
      {/* Inner Content - Glass morphism */}
      <div className="relative z-10 flex flex-col items-center justify-center w-[160px] h-[160px] rounded-full bg-slate-900/40 backdrop-blur-xl border border-white/[0.08]">
        {/* Grade Letter with slam animation ref */}
        <div 
          ref={gradeRef}
          className={`text-7xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-br ${gradeColor} select-none`}
          style={{ opacity: 0 }}
        >
          {grade}
        </div>
        
        {/* Grade Label */}
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-1"
        >
          <p 
            className="text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase"
            style={{ color: ringColor }}
          >
            {gradeLabel}
          </p>
        </motion.div>
      </div>
      
      {/* Subtle ambient glow - NOT cheap box-shadow */}
      <div 
        className="absolute inset-0 rounded-full opacity-10 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle, ${ringColor} 0%, transparent 70%)`,
          filter: 'blur(40px)'
        }}
      />
    </motion.div>
  );
};

// ============================================
// XP Progress Bar (Full Width)
// ============================================
const XpBarFull = ({ 
  xpGained, 
  currentXP = 0, 
  currentLevel = 1,
  delay = 1 
}: { 
  xpGained: number; 
  currentXP?: number;
  currentLevel?: number;
  delay?: number;
}) => {
  const [progress, setProgress] = useState(0);
  const [displayXP, setDisplayXP] = useState(0);
  
  // XP thresholds for each level
  const thresholds = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500];
  const currentThreshold = thresholds[currentLevel - 1] || 0;
  const nextThreshold = thresholds[currentLevel] || thresholds[thresholds.length - 1];
  const xpInLevel = currentXP - currentThreshold;
  const xpNeeded = nextThreshold - currentThreshold;
  const progressPercent = Math.min((xpInLevel / xpNeeded) * 100, 100);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(progressPercent);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [delay, progressPercent]);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    const duration = 1500;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayXP(Math.round(xpGained * eased));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    const delayTimer = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate);
    }, delay * 1000);
    
    return () => {
      clearTimeout(delayTimer);
      cancelAnimationFrame(animationFrame);
    };
  }, [xpGained, delay]);
  
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-purple-500/30">
            {currentLevel}
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest">Neural Level</p>
            <p className="text-sm font-bold text-white">{currentXP.toLocaleString()} / {nextThreshold.toLocaleString()} XP</p>
          </div>
        </div>
        
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: delay + 0.3, type: "spring" }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-lg"
        >
          <Zap className="w-5 h-5 text-amber-400" />
          <span className="text-xl font-black text-transparent bg-gradient-to-r from-amber-400 to-purple-400 bg-clip-text">
            +{displayXP} XP
          </span>
        </motion.div>
      </div>
      
      <div className="h-4 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50 relative">
        {/* Background segments */}
        <div className="absolute inset-0 flex">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="flex-1 border-r border-slate-700/30 last:border-r-0" />
          ))}
        </div>
        
        <motion.div
          className="h-full bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-400 rounded-full relative"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 2, delay, ease: "easeOut" }}
        >
          {/* Animated shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine" />
          
          {/* Pulse at end */}
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </div>
  );
};

// ============================================
// FULL-SCREEN MISSION REPORT (God-Tier)
// ============================================
const MissionReport = ({
  wpm,
  accuracy,
  linesComplete,
  difficulty,
  mode,
  duration,
  onRetry,
  personalBest,
  wpmHistory,
  totalErrors,
  onClose,
  xpEarned = 0,
  newTotalXP = 0,
  newLevel = 1,
  leveledUp = false,
  totalChars = 0,
}: {
  wpm: number;
  accuracy: number;
  linesComplete: number;
  difficulty: Difficulty;
  mode: TestMode;
  duration: number;
  onRetry: () => void;
  personalBest: number;
  wpmHistory: number[];
  totalErrors: number;
  onClose: () => void;
  xpEarned?: number;
  newTotalXP?: number;
  newLevel?: number;
  leveledUp?: boolean;
  totalChars?: number;
}) => {
  const isNewRecord = wpm > personalBest && personalBest > 0;
  
  // Calculate grade for fallback XP logic
  const { grade } = calculateMissionGrade(wpm, accuracy, totalChars);
  
  // Client-side XP estimation (fallback) - Includes Grade F penalty
  const estimatedXP = grade === 'F' ? 0 : Math.round(wpm * (accuracy / 100) * 2);
  const calculatedXP = xpEarned || estimatedXP + (isNewRecord ? 50 : 0);
  
  const [showElements, setShowElements] = useState(false);
  const [screenShake, setScreenShake] = useState(true);

  useEffect(() => {
    // Screen shake on entry
    setTimeout(() => setScreenShake(false), 300);
    setTimeout(() => setShowElements(true), 400);
    
    // Epic confetti for good performance
    if (wpm >= 25 || isNewRecord) {
      setTimeout(() => {
        // First burst
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { x: 0.2, y: 0.6 },
          colors: ["#6366f1", "#8b5cf6", "#22d3ee"],
        });
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { x: 0.8, y: 0.6 },
          colors: ["#10b981", "#f59e0b", "#ec4899"],
        });
      }, 600);
      
      // Second burst for high scores
      if (wpm >= 40 || isNewRecord) {
        setTimeout(() => {
          confetti({
            particleCount: 200,
            spread: 120,
            origin: { y: 0.4 },
            colors: ["#fbbf24", "#f59e0b", "#eab308"],
          });
        }, 1200);
      }
    }
  }, [wpm, isNewRecord]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* Backdrop with blur - shows code behind */}
      <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xl" />
      
      {/* CRT Scanlines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.015] z-10"
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)"
        }}
      />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
      
      {/* Main Content */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ 
          scale: screenShake ? [1.02, 0.99, 1] : 1, 
          opacity: 1 
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full flex items-center justify-center p-4 md:p-8"
      >
        <div className="w-full max-w-6xl mx-auto">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            {/* Left Column - Grade */}
            <div className="flex justify-center lg:justify-end">
              <GradeRank wpm={wpm} accuracy={accuracy} totalChars={totalChars} />
            </div>
            
            {/* Right Column - Stats */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-between"
              >
                <div>
                  <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-white font-mono">
                    MISSION REPORT
                  </h1>
                  <p className="text-sm text-slate-400 uppercase tracking-[0.2em] mt-1 font-mono">
                    POST-ACTION ANALYSIS • SECTOR {difficulty === "beginner" ? "ALPHA" : difficulty === "intermediate" ? "BETA" : "GAMMA"} • {mode === "time" ? `${duration}S` : `${linesComplete} LINES`}
                  </p>
                </div>
                
                {/* System Secured Badge */}
                <AnimatePresence>
                  {showElements && (
                    <motion.div
                      initial={{ scale: 2.5, opacity: 0, rotate: 15 }}
                      animate={{ scale: 1, opacity: 1, rotate: -6 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="hidden md:block"
                    >
                      <div className="px-5 py-3 border-2 border-emerald-500 rounded-xl bg-emerald-500/10 backdrop-blur-sm shadow-lg shadow-emerald-500/20">
                        <div className="flex items-center gap-2">
                          <Shield className="w-6 h-6 text-emerald-400" />
                          <span className="text-base font-black uppercase tracking-widest text-emerald-400">
                            System Secured
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              
              {/* New Record Banner */}
              {isNewRecord && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/50 rounded-xl"
                >
                  <Trophy className="w-6 h-6 text-amber-400" />
                  <span className="text-lg font-black uppercase tracking-widest text-amber-400">
                    NEW PERSONAL RECORD
                  </span>
                </motion.div>
              )}
              
              {/* Level Up Banner */}
              {leveledUp && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/50 rounded-xl"
                >
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                  <span className="text-lg font-black uppercase tracking-widest text-purple-400">
                    NEURAL UPGRADE // LEVEL {newLevel}
                  </span>
                </motion.div>
              )}
              
              {/* Big Stats */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="w-8 h-8 text-amber-400" />
                    <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Speed</span>
                  </div>
                  <p className="text-6xl md:text-7xl font-black text-white">
                    <AnimatedCounter value={wpm} duration={1200} />
                  </p>
                  <p className="text-sm text-slate-500 uppercase tracking-widest">Words / Minute</p>
                </motion.div>
                
                <motion.div
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="w-8 h-8 text-emerald-400" />
                    <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Precision</span>
                  </div>
                  <p className="text-6xl md:text-7xl font-black text-white">
                    <AnimatedCounter value={accuracy} duration={1200} />%
                  </p>
                  <p className="text-sm text-slate-500 uppercase tracking-widest">Accuracy</p>
                </motion.div>
              </div>
              
              {/* Tactical Graph */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 backdrop-blur-sm"
              >
                <TacticalGraph data={wpmHistory} delay={0.8} />
              </motion.div>
              
              {/* Secondary Stats */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-3 gap-3"
              >
                {[
                  { label: "Lines", value: linesComplete, icon: Hash },
                  { label: "Duration", value: `${duration}s`, icon: Clock },
                  { label: "Errors", value: totalErrors, icon: Target, isError: true },
                ].map((stat) => (
                  <div 
                    key={stat.label}
                    className={`bg-slate-900/50 border ${stat.isError ? 'border-red-500/30' : 'border-slate-700/50'} rounded-xl p-4 text-center backdrop-blur-sm`}
                  >
                    <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.isError ? 'text-red-400' : 'text-slate-400'}`} />
                    <p className={`text-2xl font-black ${stat.isError ? 'text-red-400' : 'text-white'}`}>{stat.value}</p>
                    <p className="text-[10px] uppercase tracking-widest text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
              
              {/* XP Bar */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-5 backdrop-blur-sm"
              >
                <XpBarFull 
                  xpGained={calculatedXP} 
                  currentXP={newTotalXP} 
                  currentLevel={newLevel}
                  delay={1.2} 
                />
              </motion.div>
              
              {/* Saved Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="flex items-center justify-center gap-2 text-emerald-400 text-sm"
              >
                <Check className="w-5 h-5" />
                <span className="uppercase tracking-widest">Data synchronized to Neural Link</span>
              </motion.div>
              
              {/* Action Buttons */}
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="grid grid-cols-2 gap-4"
              >
                <button
                  onClick={onRetry}
                  className="flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black uppercase tracking-widest transition-all rounded-xl shadow-lg shadow-indigo-500/30 text-lg"
                >
                  <RotateCcw className="w-6 h-6" />
                  Reboot System
                </button>
                <button
                  onClick={onClose}
                  className="flex items-center justify-center gap-3 px-8 py-5 bg-slate-800 hover:bg-slate-700 text-white font-black uppercase tracking-widest transition-all border border-slate-600 rounded-xl text-lg"
                >
                  <Home className="w-6 h-6" />
                  Return to Hub
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Animations */}
      <style jsx>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-shine {
          animation: shine 2s ease-in-out infinite;
        }
      `}</style>
    </motion.div>
  );
};

// Helper to create initial lines
const createInitialLines = (diff: Difficulty, targetCount: number): LineState[] => {
  const rawLines = generateSession(diff, targetCount);
  return rawLines.map((line, index) => ({
    index,
    line,
    indentation: getIndentation(line),
    content: getLineContent(line),
    typed: "",
    isComplete: false,
    errors: 0,
  }));
};

// ============================================
// Main Typewriter 2.0 Component
// ============================================
export default function TypewriterPage() {
  // Prevent hydration errors - only render after client mount
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    // Use setTimeout to avoid React warning about setState in effect
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Settings
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [fontSize] = useState<FontSize>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("typewriter-fontsize") as FontSize) || "lg";
    }
    return "lg";
  });
  
  // Mode settings
  const [mode, setMode] = useState<TestMode>("time");
  const [timeValue, setTimeValue] = useState<TimeOption>(30);
  const [lineValue, setLineValue] = useState<LineOption>(10);
  const [customTime, setCustomTime] = useState(45);
  const [customLines, setCustomLines] = useState(15);

  // Session state - with lazy initialization
  const [allLines, setAllLines] = useState<LineState[]>(() => createInitialLines("beginner", 100));
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalErrors, setTotalErrors] = useState(0);
  const [linesCompleted, setLinesCompleted] = useState(0);

  // Timer
  const [timeLeft, setTimeLeft] = useState(30);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  // XP Result from backend
  const [xpResult, setXpResult] = useState<{
    xpEarned: number;
    newTotalXP: number;
    newLevel: number;
    leveledUp: boolean;
  } | null>(null);
  
  // WPM History for graph
  const [wpmHistory, setWpmHistory] = useState<number[]>([]);
  
  // Live WPM state - updated every second by timer
  const [liveWpm, setLiveWpm] = useState(0);
  
  // Alias for compatibility with existing code
  const wpm = liveWpm;
  
  // Boot sequence
  const [isBooted, setIsBooted] = useState(false);
  const [bootMessages, setBootMessages] = useState<string[]>([]);
  
  // Simulator
  const [simState, setSimState] = useState<SimulatorState>(createSimulatorState());

  // Audio
  const { playClick, playEnter, playError, playSuccess, playBoot, isMuted, toggleMute } = useTypewriterSound();

  // Convex
  const saveResult = useMutation(api.typewriter.saveTypingResult);
  const stats = useQuery(api.typewriter.getTypingStats);

  // Refs
  const containerRef = useRef<HTMLDivElement>(null);

  // Get effective values
  const effectiveTime = timeValue === "custom" ? customTime : timeValue;
  const effectiveLines = lineValue === "custom" ? customLines : lineValue;
  const targetDuration = mode === "time" ? effectiveTime : 999;

  // Initialize session
  const initSession = useCallback(() => {
    // Generate enough lines for the mode
    const targetLineCount = mode === "lines" ? effectiveLines + 5 : 100;
    const rawLines = generateSession(difficulty, targetLineCount);
    
    const lines: LineState[] = rawLines.map((line, index) => ({
      index,
      line,
      indentation: getIndentation(line),
      content: getLineContent(line),
      typed: "",
      isComplete: false,
      errors: 0,
    }));

    setAllLines(lines);
    setCurrentLineIndex(0);
    setTypedText("");
    setTotalCorrect(0);
    setTotalErrors(0);
    setLinesCompleted(0);
    setTimeLeft(targetDuration);
    setElapsedTime(0);
    setIsActive(false);
    setStartTime(null);
    setIsComplete(false);
    setShowResults(false);
    setSimState(resetSimulator());
    setWpmHistory([]);
    setLiveWpm(0);
    setIsBooted(false);
    setBootMessages([]);
    setXpResult(null);
    
    // Run boot sequence
    const bootSequence = [
      "> KERNEL INITIALIZED...",
      "> MOUNTING VIRTUAL ENV...",
      "> NEURAL LINK ESTABLISHED...",
      "> READY."
    ];
    
    bootSequence.forEach((msg, idx) => {
      setTimeout(() => {
        setBootMessages(prev => [...prev, msg]);
        if (idx === bootSequence.length - 1) {
          setTimeout(() => setIsBooted(true), 200);
        }
      }, 150 + idx * 200);
    });
    
    playBoot();
  }, [difficulty, mode, effectiveLines, targetDuration, playBoot]);

  // Track previous settings for comparison
  const prevSettingsRef = useRef({ difficulty, mode, effectiveLines });
  
  // Auto-reinitialize when settings change (while not active)
  useEffect(() => {
    const prev = prevSettingsRef.current;
    const hasChanged = 
      prev.difficulty !== difficulty || 
      prev.mode !== mode || 
      prev.effectiveLines !== effectiveLines;
    
    if (hasChanged && !isActive && !isComplete) {
      // Update ref first
      prevSettingsRef.current = { difficulty, mode, effectiveLines };
      // Schedule init on next tick to avoid cascading renders
      const timer = setTimeout(() => {
        initSession();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [difficulty, mode, effectiveLines, isActive, isComplete, initSession]);

  // Current line info
  const currentLine = allLines[currentLineIndex];
  const targetContent = currentLine?.content || "";
  const totalLines = allLines.length;

  // Calculate accuracy
  const accuracy = useMemo(() => {
    const total = totalCorrect + totalErrors;
    if (total === 0) return 100;
    return Math.round((totalCorrect / total) * 100);
  }, [totalCorrect, totalErrors]);

  // Timer countdown (time mode) or elapsed tracking (word mode)
  useEffect(() => {
    if (!isActive || isComplete) return;

    const timer = setInterval(() => {
      if (mode === "time") {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsComplete(true);
            setIsActive(false);
            return 0;
          }
          return prev - 1;
        });
      } else {
        // Word mode: track elapsed time
        setElapsedTime((prev) => prev + 1);
      }
      
      // Calculate and update live WPM every second
      if (startTime && totalCorrect > 0) {
        const elapsedMs = Date.now() - startTime;
        const elapsedMinutes = elapsedMs / 60000;
        
        if (elapsedMinutes >= 0.05) { // At least 3 seconds for stable reading
          const words = totalCorrect / 5;
          const currentWpm = Math.round(words / elapsedMinutes);
          setLiveWpm(currentWpm);
          
          // Track WPM history for graph
          setWpmHistory(prev => [...prev.slice(-19), currentWpm]);
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, isComplete, mode, startTime, totalCorrect]);

  // Handle completion - save results and play success sound
  useEffect(() => {
    if (isComplete && !showResults) {
      const endTime = Date.now();
      
      // Play cinematic success sound
      playSuccess();
      
      // SECURITY: Send raw timing data - server calculates WPM/accuracy
      saveResult({
        startTime: startTime || endTime - 60000, // Fallback to 1 minute if missing
        endTime,
        difficulty,
        correctChars: totalCorrect,
        incorrectChars: totalErrors,
        totalChars: totalCorrect + totalErrors,
        wpmTimeline: wpmHistory,
      }).then((result) => {
        if (result) {
          setXpResult(result);
        }
      }).catch(() => {
        // Silent error handling - user sees results anyway
      });

      setTimeout(() => setShowResults(true), 500);
    }
  }, [isComplete, showResults, startTime, difficulty, totalCorrect, totalErrors, saveResult, playSuccess, wpmHistory]);

  // Handle keydown
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isComplete || !currentLine) return;

      // Start timer on first keypress
      if (!isActive) {
        setIsActive(true);
        setStartTime(Date.now());
      }

      // Handle Enter - advance to next line (only if all chars are correct)
      if (e.key === "Enter") {
        e.preventDefault();
        
        // Check if typed text matches target exactly
        if (typedText === targetContent) {
          playEnter();
          
          // Execute line in simulator
          const { state: newSimState } = executeLine(currentLine.line, simState);
          setSimState(newSimState);
          
          // Track completed lines
          const newLinesCompleted = linesCompleted + 1;
          setLinesCompleted(newLinesCompleted);
          
          // Check line completion (for lines mode)
          if (mode === "lines" && newLinesCompleted >= effectiveLines) {
            setIsComplete(true);
            setIsActive(false);
            return;
          }
          
          // Mark current line complete
          setAllLines((prev) =>
            prev.map((l, i) =>
              i === currentLineIndex ? { ...l, isComplete: true, typed: typedText } : l
            )
          );

          // Advance to next line
          if (currentLineIndex < totalLines - 1) {
            setCurrentLineIndex((prev) => prev + 1);
            setTypedText("");
          } else {
            // Session complete!
            setIsComplete(true);
            setIsActive(false);
          }
        }
        return;
      }

      // Handle backspace
      if (e.key === "Backspace") {
        e.preventDefault();
        if (typedText.length > 0) {
          playClick();
          setTypedText((prev) => prev.slice(0, -1));
        }
        return;
      }

      // Ignore modifiers and non-printable
      if (e.ctrlKey || e.altKey || e.metaKey || e.key.length !== 1) return;

      e.preventDefault();

      // Don't allow typing past the line length
      if (typedText.length >= targetContent.length) return;

      const expectedChar = targetContent[typedText.length];
      
      // Always allow typing the character (even if wrong)
      playClick();
      setTypedText((prev) => prev + e.key);
      
      if (e.key === expectedChar) {
        setTotalCorrect((prev) => prev + 1);
      } else {
        // Track error
        playError();
        setTotalErrors((prev) => prev + 1);
        
        setAllLines((prev) =>
          prev.map((l, i) =>
            i === currentLineIndex ? { ...l, errors: l.errors + 1 } : l
          )
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isActive,
    isComplete,
    currentLine,
    currentLineIndex,
    typedText,
    targetContent,
    totalLines,
    playClick,
    playEnter,
    playError,
    simState,
    mode,
    linesCompleted,
    effectiveLines,
  ]);

  // Focus container
  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  const personalBest = stats?.bestWpm ?? 0;

  // Check if all typed characters so far are correct (for Enter key validation)
  const allTypedCorrect = useMemo(() => {
    for (let i = 0; i < typedText.length; i++) {
      if (typedText[i] !== targetContent[i]) return false;
    }
    return true;
  }, [typedText, targetContent]);

  // Prevent hydration mismatch - only render after mount
  if (!mounted) {
    return (
      <div className="h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950">
        <div className="text-slate-500 font-mono">Loading...</div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      tabIndex={0}
      className="h-[calc(100vh-64px)] flex flex-col outline-none relative bg-slate-950"
    >
      {/* Add shake animation and CRT effects */}
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-3px); }
          75% { transform: translateX(3px); }
        }
        .animate-shake {
          animation: shake 0.15s ease-in-out;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .animate-blink {
          animation: blink 0.8s ease-in-out infinite;
        }
        @keyframes flicker {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        .animate-flicker {
          animation: flicker 8s ease-in-out infinite;
        }
      `}</style>

      {/* Settings Bar - Premium Glass Design */}
      <SettingsBar
        mode={mode}
        setMode={setMode}
        timeValue={timeValue}
        setTimeValue={setTimeValue}
        lineValue={lineValue}
        setLineValue={setLineValue}
        customTime={customTime}
        setCustomTime={setCustomTime}
        customLines={customLines}
        setCustomLines={setCustomLines}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        isMuted={isMuted}
        toggleMute={toggleMute}
        disabled={isActive}
        onSettingsChange={initSession}
      />

      {/* Main Content Area - Full Height with padding for fixed settings bar */}
      <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden pt-20">
        {/* CRT Scanlines Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-[0.02]"
          style={{
            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)"
          }}
        />
        
        {/* Screen flicker effect */}
        <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-b from-transparent via-indigo-500/[0.01] to-transparent animate-flicker" />

        {/* Stats Bar */}
        <div className="w-full max-w-5xl px-8 py-4 flex items-center justify-center gap-8 text-sm font-mono">
          {mode === "time" ? (
            <span className={`timer-display flex items-center gap-2 ${
              timeLeft <= 10 ? "text-red-400 animate-pulse" : "text-slate-500"
            }`}>
              <Clock className="w-4 h-4" />
              <span className="text-2xl font-bold">{timeLeft}</span>
            </span>
          ) : (
            <span className="timer-display flex items-center gap-2 text-slate-500">
              <Hash className="w-4 h-4" />
              <span className="text-2xl font-bold">{linesCompleted}/{effectiveLines}</span>
            </span>
          )}
          
          <div className="h-6 w-px bg-slate-800" />
          
          <span className="flex items-center gap-2 text-amber-500">
            <Zap className="w-4 h-4" />
            <span className="text-2xl font-bold">{wpm}</span>
            <span className="text-xs text-slate-600">WPM</span>
          </span>
          
          <span className="flex items-center gap-2 text-emerald-500">
            <Target className="w-4 h-4" />
            <span className="text-2xl font-bold">{accuracy}</span>
            <span className="text-xs text-slate-600">%</span>
          </span>
          
          {personalBest > 0 && (
            <>
              <div className="h-6 w-px bg-slate-800" />
              <span className="flex items-center gap-2 text-slate-600">
                <Trophy className="w-4 h-4 text-amber-500/50" />
                <span className="text-lg">{personalBest}</span>
              </span>
            </>
          )}
        </div>

        {/* Typing Area - Centered and Full Width */}
        <div className="flex-1 w-full max-w-5xl px-8 flex flex-col justify-center">
          {/* Start Prompt Overlay */}
          {!isActive && !isComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center z-20"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Play className="w-16 h-16 text-indigo-500/50 mx-auto mb-4" />
                </motion.div>
                <p className="text-lg text-slate-500 tracking-wider">
                  Press any key to start
                </p>
              </div>
            </motion.div>
          )}

          {/* Lines Display */}
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {allLines.map((line, index) => {
                const isCurrentLine = index === currentLineIndex;
                const isPastLine = index < currentLineIndex;

                // Only show window of lines
                if (index < currentLineIndex - 1 || index > currentLineIndex + 2) {
                  return null;
                }

                return (
                  <motion.div
                    key={`line-${index}`}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: isCurrentLine ? 1 : isPastLine ? 0.3 : 0.5,
                      y: 0,
                    }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.15 }}
                    className="py-1"
                  >
                    <div className="flex">
                      {/* Indentation */}
                      <span className={`font-mono ${FONT_SIZES[fontSize].ghost} text-slate-700 whitespace-pre`}>
                        {line.indentation}
                      </span>
                      
                      {/* Content */}
                      <HighlightedLine
                        line={isCurrentLine ? targetContent : line.content}
                        typedText={isCurrentLine ? typedText : (isPastLine ? line.content : "")}
                        showCaret={isCurrentLine && isActive}
                        isActive={isCurrentLine}
                        fontSize={fontSize}
                      />
                    </div>

                    {/* Enter hint - only show when ALL characters are correct */}
                    {isCurrentLine && typedText.length === targetContent.length && allTypedCorrect && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-1 text-xs text-emerald-500/70 font-mono ml-4"
                      >
                        ↵ enter
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Console Panel - Collapsible on right side */}
        <div className="absolute right-4 top-20 bottom-20 w-80 opacity-60 hover:opacity-100 transition-opacity">
          <ConsolePanel outputs={simState.outputs} isBooted={isBooted} bootMessages={bootMessages} />
        </div>
      </div>

      {/* Footer Stats - Minimal */}
      <div className="py-3 flex items-center justify-center gap-8 text-xs text-slate-600 border-t border-slate-900">
        <div className="flex items-center gap-2">
          <Hash className="w-3 h-3" />
          <span>{linesCompleted}/{mode === "lines" ? effectiveLines : totalLines} lines</span>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-3 h-3" />
          <span>{accuracy}% accuracy</span>
        </div>
        {stats && stats.totalTests > 0 && (
          <>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3" />
              <span>avg {stats.averageWpm} wpm</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-3 h-3" />
              <span>{stats.totalTests} tests</span>
            </div>
          </>
        )}
        <button
          onClick={initSession}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>restart</span>
        </button>
      </div>

      {/* Mission Report (Results Screen) */}
      <AnimatePresence>
        {showResults && (
          <MissionReport
            wpm={Math.round(wpm * (accuracy / 100))}
            accuracy={accuracy}
            linesComplete={linesCompleted}
            difficulty={difficulty}
            mode={mode}
            duration={mode === "time" ? effectiveTime : elapsedTime}
            onRetry={initSession}
            personalBest={personalBest}
            wpmHistory={wpmHistory}
            totalErrors={totalErrors}
            totalChars={totalCorrect + totalErrors}
            xpEarned={xpResult?.xpEarned ?? 0}
            newTotalXP={xpResult?.newTotalXP ?? 0}
            newLevel={xpResult?.newLevel ?? 1}
            leveledUp={xpResult?.leveledUp ?? false}
            onClose={() => {
              setShowResults(false);
              setXpResult(null);
              window.location.href = "/dashboard";
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
