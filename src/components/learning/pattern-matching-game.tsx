"use client";

import { useState, useCallback, useEffect } from "react";
import {
  Sparkles,
  RotateCcw,
  ChevronRight,
  Lightbulb,
  CheckCircle,
  XCircle,
  Star,
  Trophy,
  Zap,
  Volume2,
  VolumeX,
  GripVertical,
  Code2,
  Target,
  Brain,
  Timer,
  Award,
} from "lucide-react";

// ============================================
// Types
// ============================================

export type PatternGameLocale = "en" | "vi" | "pl";

export type CodeBlockType = "statement" | "loop" | "condition" | "function" | "variable" | "operator";

export interface CodeBlock {
  id: string;
  code: string;
  type: CodeBlockType;
  isCorrect?: boolean;
}

export interface PatternSlot {
  id: string;
  acceptedBlockId: string;
  hint?: { en: string; vi: string; pl: string };
  filled?: boolean;
  blockId?: string;
}

export interface PatternStep {
  order: number;
  title: { en: string; vi: string; pl: string };
  instruction: { en: string; vi: string; pl: string };
  codeBlocks: CodeBlock[];
  slots: PatternSlot[];
  expectedPattern: string[];
  explanation: { en: string; vi: string; pl: string };
  hints: Array<{ en: string; vi: string; pl: string }>;
}

export interface PatternMatchingGameProps {
  title: { en: string; vi: string; pl: string };
  description: { en: string; vi: string; pl: string };
  concept: { en: string; vi: string; pl: string };
  steps: PatternStep[];
  xpReward: number;
  language: PatternGameLocale;
  theme?: "cyber" | "nature" | "space" | "minimal" | "retro" | "neon";
  difficulty?: "beginner" | "intermediate" | "advanced";
  timeLimit?: number; // in seconds, optional
  onComplete?: (success: boolean, score: number, stars: number, timeSpent: number) => void;
}

// ============================================
// Translations
// ============================================

const GAME_TRANSLATIONS = {
  en: {
    dragHere: "Drag code blocks here",
    checkAnswer: "Check Answer",
    showHint: "Show Hint",
    nextChallenge: "Next Challenge",
    restart: "Restart",
    correct: "Perfect!",
    incorrect: "Try Again",
    completed: "Challenge Complete!",
    score: "Score",
    stars: "Stars",
    timeLeft: "Time Left",
    xpEarned: "XP Earned",
    dragInstruction: "Drag the code blocks to build the correct pattern",
    wellDone: "Well Done!",
    keepTrying: "Keep Trying!",
    hint: "Hint",
    step: "Step",
    of: "of",
    concept: "Concept",
    explanation: "Explanation",
    continueBtn: "Continue",
    finishBtn: "Finish",
    soundOn: "Sound On",
    soundOff: "Sound Off",
    beginnerLevel: "Beginner",
    intermediateLevel: "Intermediate",
    advancedLevel: "Advanced",
    patternChallenge: "Pattern Challenge",
    buildTheCode: "Build the Code",
    codeBlocks: "Code Blocks",
    yourPattern: "Your Pattern",
    clearAll: "Clear All",
    timeUp: "Time's Up!",
    greatJob: "Great Job!",
    almostThere: "Almost There!",
    perfectScore: "Perfect Score!",
    thinkAbout: "Think about",
    tryDragging: "Try dragging the blocks in order",
  },
  vi: {
    dragHere: "Kéo khối mã vào đây",
    checkAnswer: "Kiểm tra",
    showHint: "Gợi ý",
    nextChallenge: "Thử thách tiếp",
    restart: "Làm lại",
    correct: "Hoàn hảo!",
    incorrect: "Thử lại",
    completed: "Hoàn thành thử thách!",
    score: "Điểm",
    stars: "Sao",
    timeLeft: "Thời gian còn",
    xpEarned: "XP kiếm được",
    dragInstruction: "Kéo các khối mã để xây dựng mẫu đúng",
    wellDone: "Tuyệt vời!",
    keepTrying: "Cố gắng tiếp!",
    hint: "Gợi ý",
    step: "Bước",
    of: "của",
    concept: "Khái niệm",
    explanation: "Giải thích",
    continueBtn: "Tiếp tục",
    finishBtn: "Hoàn thành",
    soundOn: "Bật âm thanh",
    soundOff: "Tắt âm thanh",
    beginnerLevel: "Người mới",
    intermediateLevel: "Trung bình",
    advancedLevel: "Nâng cao",
    patternChallenge: "Thử thách mẫu",
    buildTheCode: "Xây dựng mã",
    codeBlocks: "Khối mã",
    yourPattern: "Mẫu của bạn",
    clearAll: "Xóa tất cả",
    timeUp: "Hết giờ!",
    greatJob: "Làm tốt lắm!",
    almostThere: "Sắp hoàn thành!",
    perfectScore: "Điểm tuyệt đối!",
    thinkAbout: "Hãy nghĩ về",
    tryDragging: "Thử kéo các khối theo thứ tự",
  },
  pl: {
    dragHere: "Przeciągnij bloki kodu tutaj",
    checkAnswer: "Sprawdź",
    showHint: "Pokaż podpowiedź",
    nextChallenge: "Następne wyzwanie",
    restart: "Zacznij od nowa",
    correct: "Perfekcyjnie!",
    incorrect: "Spróbuj ponownie",
    completed: "Wyzwanie ukończone!",
    score: "Wynik",
    stars: "Gwiazdki",
    timeLeft: "Pozostały czas",
    xpEarned: "Zdobyte XP",
    dragInstruction: "Przeciągnij bloki kodu, aby zbudować poprawny wzorzec",
    wellDone: "Świetnie!",
    keepTrying: "Próbuj dalej!",
    hint: "Podpowiedź",
    step: "Krok",
    of: "z",
    concept: "Koncept",
    explanation: "Wyjaśnienie",
    continueBtn: "Kontynuuj",
    finishBtn: "Zakończ",
    soundOn: "Dźwięk włączony",
    soundOff: "Dźwięk wyłączony",
    beginnerLevel: "Początkujący",
    intermediateLevel: "Średni",
    advancedLevel: "Zaawansowany",
    patternChallenge: "Wyzwanie wzorcowe",
    buildTheCode: "Zbuduj kod",
    codeBlocks: "Bloki kodu",
    yourPattern: "Twój wzorzec",
    clearAll: "Wyczyść wszystko",
    timeUp: "Czas minął!",
    greatJob: "Świetna robota!",
    almostThere: "Prawie!",
    perfectScore: "Idealny wynik!",
    thinkAbout: "Pomyśl o",
    tryDragging: "Spróbuj przeciągnąć bloki w kolejności",
  },
};

// ============================================
// Theme Configuration
// ============================================

const THEME_CONFIGS = {
  cyber: {
    bg: "from-slate-950 via-purple-950/50 to-slate-950",
    card: "bg-gradient-to-br from-purple-900/40 to-slate-900/60 backdrop-blur-xl",
    accent: "from-cyan-400 to-purple-500",
    accentText: "text-cyan-400",
    border: "border-purple-500/30",
    glow: "shadow-[0_0_30px_rgba(139,92,246,0.3)]",
    blockBg: "bg-gradient-to-r from-purple-800/50 to-cyan-800/50",
    slotBg: "bg-purple-950/50 border-purple-500/30",
    slotActive: "border-cyan-400 bg-cyan-900/30",
    success: "text-emerald-400 bg-emerald-500/20",
    error: "text-rose-400 bg-rose-500/20",
  },
  nature: {
    bg: "from-emerald-950 via-green-950/50 to-emerald-950",
    card: "bg-gradient-to-br from-emerald-900/40 to-green-900/60 backdrop-blur-xl",
    accent: "from-green-400 to-emerald-500",
    accentText: "text-emerald-400",
    border: "border-emerald-500/30",
    glow: "shadow-[0_0_30px_rgba(16,185,129,0.3)]",
    blockBg: "bg-gradient-to-r from-emerald-800/50 to-green-800/50",
    slotBg: "bg-emerald-950/50 border-emerald-500/30",
    slotActive: "border-green-400 bg-green-900/30",
    success: "text-emerald-400 bg-emerald-500/20",
    error: "text-rose-400 bg-rose-500/20",
  },
  space: {
    bg: "from-indigo-950 via-violet-950/50 to-slate-950",
    card: "bg-gradient-to-br from-indigo-900/40 to-violet-900/60 backdrop-blur-xl",
    accent: "from-violet-400 to-indigo-500",
    accentText: "text-violet-400",
    border: "border-indigo-500/30",
    glow: "shadow-[0_0_30px_rgba(139,92,246,0.3)]",
    blockBg: "bg-gradient-to-r from-indigo-800/50 to-violet-800/50",
    slotBg: "bg-indigo-950/50 border-indigo-500/30",
    slotActive: "border-violet-400 bg-violet-900/30",
    success: "text-emerald-400 bg-emerald-500/20",
    error: "text-rose-400 bg-rose-500/20",
  },
  minimal: {
    bg: "from-zinc-950 via-neutral-950/50 to-zinc-950",
    card: "bg-gradient-to-br from-zinc-900/40 to-neutral-900/60 backdrop-blur-xl",
    accent: "from-zinc-400 to-neutral-500",
    accentText: "text-zinc-300",
    border: "border-zinc-500/30",
    glow: "shadow-[0_0_30px_rgba(161,161,170,0.2)]",
    blockBg: "bg-gradient-to-r from-zinc-800/50 to-neutral-800/50",
    slotBg: "bg-zinc-950/50 border-zinc-500/30",
    slotActive: "border-zinc-400 bg-zinc-900/30",
    success: "text-emerald-400 bg-emerald-500/20",
    error: "text-rose-400 bg-rose-500/20",
  },
  retro: {
    bg: "from-amber-950 via-orange-950/50 to-amber-950",
    card: "bg-gradient-to-br from-amber-900/40 to-orange-900/60 backdrop-blur-xl",
    accent: "from-amber-400 to-orange-500",
    accentText: "text-amber-400",
    border: "border-amber-500/30",
    glow: "shadow-[0_0_30px_rgba(245,158,11,0.3)]",
    blockBg: "bg-gradient-to-r from-amber-800/50 to-orange-800/50",
    slotBg: "bg-amber-950/50 border-amber-500/30",
    slotActive: "border-orange-400 bg-orange-900/30",
    success: "text-emerald-400 bg-emerald-500/20",
    error: "text-rose-400 bg-rose-500/20",
  },
  neon: {
    bg: "from-slate-950 via-pink-950/30 to-slate-950",
    card: "bg-gradient-to-br from-pink-900/30 to-slate-900/60 backdrop-blur-xl",
    accent: "from-pink-400 to-rose-500",
    accentText: "text-pink-400",
    border: "border-pink-500/30",
    glow: "shadow-[0_0_30px_rgba(236,72,153,0.3)]",
    blockBg: "bg-gradient-to-r from-pink-800/50 to-rose-800/50",
    slotBg: "bg-pink-950/50 border-pink-500/30",
    slotActive: "border-pink-400 bg-pink-900/30",
    success: "text-emerald-400 bg-emerald-500/20",
    error: "text-rose-400 bg-rose-500/20",
  },
};

// ============================================
// Block Type Icons
// ============================================

const BLOCK_TYPE_ICONS: Record<string, string> = {
  statement: "📝",
  loop: "🔄",
  condition: "❓",
  function: "⚡",
  variable: "📦",
  operator: "➕",
};

const BLOCK_TYPE_COLORS: Record<string, string> = {
  statement: "from-blue-500 to-blue-600",
  loop: "from-purple-500 to-purple-600",
  condition: "from-amber-500 to-amber-600",
  function: "from-emerald-500 to-emerald-600",
  variable: "from-cyan-500 to-cyan-600",
  operator: "from-rose-500 to-rose-600",
};

// ============================================
// Main Component
// ============================================

export function PatternMatchingGame({
  title,
  description,
  concept,
  steps,
  xpReward,
  language,
  theme = "cyber",
  difficulty = "beginner",
  timeLimit,
  onComplete,
}: PatternMatchingGameProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [placedBlocks, setPlacedBlocks] = useState<Map<string, string>>(new Map());
  const [draggingBlock, setDraggingBlock] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit || 0);
  const [gameStarted, setGameStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [attemptsPerStep, setAttemptsPerStep] = useState<number[]>([]);

  const themeConfig = THEME_CONFIGS[theme];
  const t = GAME_TRANSLATIONS[language];
  const step = steps[currentStep];

  const getText = useCallback(
    (obj: { en: string; vi: string; pl: string }) => obj[language] || obj.en,
    [language]
  );

  const calculateStars = useCallback(() => {
    const avgAttempts = attemptsPerStep.length > 0 
      ? attemptsPerStep.reduce((a, b) => a + b, 0) / attemptsPerStep.length 
      : 3;
    
    if (avgAttempts <= 1) return 3;
    if (avgAttempts <= 2) return 2;
    return 1;
  }, [attemptsPerStep]);

  // Timer effect
  useEffect(() => {
    if (!gameStarted || !timeLimit || isComplete) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Handle time up inline
          setIsComplete(true);
          const finalStars = calculateStars();
          if (onComplete) {
            onComplete(false, totalScore, finalStars, timeSpent);
          }
          return 0;
        }
        return prev - 1;
      });
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, timeLimit, isComplete, calculateStars, onComplete, totalScore, timeSpent]);

  const playSound = useCallback((type: "drop" | "correct" | "incorrect" | "complete" | "star") => {
    if (!soundEnabled) return;
    // Sound implementation - debug logging removed for production
  }, [soundEnabled]);

  // Drag and drop handlers
  const handleDragStart = (blockId: string) => {
    setDraggingBlock(blockId);
    setGameStarted(true);
  };

  const handleDragEnd = () => {
    setDraggingBlock(null);
  };

  const handleDrop = (slotId: string) => {
    if (!draggingBlock) return;

    playSound("drop");
    
    setPlacedBlocks((prev) => {
      const newMap = new Map(prev);
      
      // Remove block from any previous slot
      for (const [key, value] of newMap) {
        if (value === draggingBlock) {
          newMap.delete(key);
        }
      }
      
      // Place in new slot
      newMap.set(slotId, draggingBlock);
      return newMap;
    });

    setDraggingBlock(null);
    setIsCorrect(null);
    setShowExplanation(false);
  };

  const handleRemoveBlock = (slotId: string) => {
    setPlacedBlocks((prev) => {
      const newMap = new Map(prev);
      newMap.delete(slotId);
      return newMap;
    });
    setIsCorrect(null);
    setShowExplanation(false);
  };

  const handleClearAll = () => {
    setPlacedBlocks(new Map());
    setIsCorrect(null);
    setShowExplanation(false);
    setShowHint(false);
  };

  const checkAnswer = () => {
    const currentAttempts = attemptsPerStep[currentStep] || 0;
    setAttemptsPerStep((prev) => {
      const newAttempts = [...prev];
      newAttempts[currentStep] = currentAttempts + 1;
      return newAttempts;
    });

    // Check if all slots are filled correctly
    const allCorrect = step.slots.every((slot) => {
      const placedBlock = placedBlocks.get(slot.id);
      return placedBlock === slot.acceptedBlockId;
    });

    setIsCorrect(allCorrect);
    
    if (allCorrect) {
      playSound("correct");
      const stepScore = Math.max(100 - (currentAttempts * 20), 20);
      setTotalScore((prev) => prev + stepScore);
      setShowExplanation(true);
    } else {
      playSound("incorrect");
    }
  };

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setPlacedBlocks(new Map());
      setIsCorrect(null);
      setShowExplanation(false);
      setShowHint(false);
      setCurrentHintIndex(0);
    } else {
      // Game complete!
      setIsComplete(true);
      const finalStars = calculateStars();
      setStarsEarned(finalStars);
      setShowCelebration(true);
      playSound("complete");
      
      if (onComplete) {
        onComplete(true, totalScore, finalStars, timeSpent);
      }
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setPlacedBlocks(new Map());
    setIsCorrect(null);
    setShowExplanation(false);
    setShowHint(false);
    setCurrentHintIndex(0);
    setTotalScore(0);
    setStarsEarned(0);
    setShowCelebration(false);
    setIsComplete(false);
    setTimeRemaining(timeLimit || 0);
    setTimeSpent(0);
    setAttemptsPerStep([]);
    setGameStarted(false);
  };

  const handleShowHint = () => {
    setShowHint(true);
    if (currentHintIndex < step.hints.length - 1) {
      setCurrentHintIndex((prev) => prev + 1);
    }
  };

  // Get available blocks (not yet placed)
  const availableBlocks = step?.codeBlocks.filter(
    (block) => !Array.from(placedBlocks.values()).includes(block.id)
  ) || [];

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Celebration screen
  if (showCelebration) {
    return (
      <div className={`min-h-screen bg-gradient-to-br ${themeConfig.bg} flex items-center justify-center p-4`}>
        <div className={`${themeConfig.card} rounded-3xl p-8 max-w-lg w-full text-center border ${themeConfig.border} ${themeConfig.glow}`}>
          {/* Trophy Animation */}
          <div className="relative mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center animate-bounce">
              <Trophy className="w-16 h-16 text-white" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              {[...Array(12)].map((_, i) => (
                <Sparkles
                  key={i}
                  className={`absolute w-6 h-6 text-yellow-400 animate-ping`}
                  style={{
                    transform: `rotate(${i * 30}deg) translateY(-60px)`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </div>

          <h2 className="text-4xl font-black text-white mb-2">{t.completed}</h2>
          <p className="text-lg text-slate-300 mb-6">{t.wellDone}</p>

          {/* Stars */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((star) => (
              <Star
                key={star}
                className={`w-12 h-12 transition-all duration-500 ${
                  star <= starsEarned
                    ? "text-yellow-400 fill-yellow-400 scale-110"
                    : "text-slate-600"
                }`}
                style={{ animationDelay: `${star * 0.2}s` }}
              />
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/5 rounded-2xl p-4">
              <p className="text-slate-400 text-sm">{t.score}</p>
              <p className="text-2xl font-bold text-white">{totalScore}</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4">
              <p className="text-slate-400 text-sm">{t.xpEarned}</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                +{xpReward}
              </p>
            </div>
          </div>

          {/* Restart Button */}
          <button
            onClick={handleRestart}
            className={`w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r ${themeConfig.accent} hover:scale-105 transition-all flex items-center justify-center gap-2`}
          >
            <RotateCcw className="w-5 h-5" />
            {t.restart}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${themeConfig.bg} p-4 md:p-6`}>
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className={`${themeConfig.card} rounded-2xl p-4 border ${themeConfig.border}`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Title & Progress */}
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${themeConfig.accent} flex items-center justify-center`}>
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">{getText(title)}</h1>
                <p className="text-sm text-slate-400">
                  {t.step} {currentStep + 1} {t.of} {steps.length}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6">
              {/* Difficulty Badge */}
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                difficulty === "beginner" ? "bg-emerald-500/20 text-emerald-400" :
                difficulty === "intermediate" ? "bg-amber-500/20 text-amber-400" :
                "bg-rose-500/20 text-rose-400"
              }`}>
                {difficulty === "beginner" ? t.beginnerLevel :
                 difficulty === "intermediate" ? t.intermediateLevel :
                 t.advancedLevel}
              </div>

              {/* Timer */}
              {timeLimit && (
                <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${
                  timeRemaining < 30 ? "bg-rose-500/20 text-rose-400" : "bg-white/5 text-slate-300"
                }`}>
                  <Timer className="w-4 h-4" />
                  <span className="font-mono font-bold">{formatTime(timeRemaining)}</span>
                </div>
              )}

              {/* Score */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-white">{totalScore}</span>
              </div>

              {/* Sound Toggle */}
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                title={soundEnabled ? t.soundOn : t.soundOff}
              >
                {soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-slate-300" />
                ) : (
                  <VolumeX className="w-5 h-5 text-slate-500" />
                )}
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${themeConfig.accent} transition-all duration-500`}
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Left: Instructions & Code Blocks */}
        <div className="space-y-4">
          {/* Concept Card */}
          <div className={`${themeConfig.card} rounded-2xl p-5 border ${themeConfig.border}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${themeConfig.accent} flex items-center justify-center`}>
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">{t.concept}</p>
                <h3 className={`font-bold ${themeConfig.accentText}`}>{getText(concept)}</h3>
              </div>
            </div>
            <p className="text-slate-300 text-sm">{getText(description)}</p>
          </div>

          {/* Instructions */}
          <div className={`${themeConfig.card} rounded-2xl p-5 border ${themeConfig.border}`}>
            <h3 className="font-bold text-white mb-2">{getText(step.title)}</h3>
            <p className="text-slate-300 text-sm mb-4">{getText(step.instruction)}</p>

            {/* Hint Button & Display */}
            <button
              onClick={handleShowHint}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm ${themeConfig.accentText}`}
            >
              <Lightbulb className="w-4 h-4" />
              {t.showHint}
            </button>

            {showHint && step.hints.length > 0 && (
              <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <p className="text-amber-400 text-sm">
                  💡 {getText(step.hints[Math.min(currentHintIndex, step.hints.length - 1)])}
                </p>
              </div>
            )}
          </div>

          {/* Available Code Blocks */}
          <div className={`${themeConfig.card} rounded-2xl p-5 border ${themeConfig.border}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white">{t.codeBlocks}</h3>
              <span className="text-xs text-slate-500">
                {availableBlocks.length} / {step.codeBlocks.length}
              </span>
            </div>

            <div className="space-y-2">
              {availableBlocks.map((block) => (
                <div
                  key={block.id}
                  draggable
                  onDragStart={() => handleDragStart(block.id)}
                  onDragEnd={handleDragEnd}
                  className={`group flex items-center gap-3 p-3 rounded-xl cursor-grab active:cursor-grabbing border border-white/10 hover:border-white/30 transition-all ${themeConfig.blockBg} hover:scale-[1.02]`}
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${BLOCK_TYPE_COLORS[block.type]} flex items-center justify-center shrink-0`}>
                    <span className="text-sm">{BLOCK_TYPE_ICONS[block.type]}</span>
                  </div>
                  <code className="font-mono text-sm text-white flex-1">{block.code}</code>
                  <GripVertical className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}

              {availableBlocks.length === 0 && (
                <p className="text-center text-slate-500 text-sm py-4">
                  ✓ {t.dragInstruction}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Pattern Building Area */}
        <div className="space-y-4">
          {/* Pattern Slots */}
          <div className={`${themeConfig.card} rounded-2xl p-5 border ${themeConfig.border}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white">{t.yourPattern}</h3>
              <button
                onClick={handleClearAll}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                {t.clearAll}
              </button>
            </div>

            <div className="space-y-3">
              {step.slots.map((slot, index) => {
                const placedBlockId = placedBlocks.get(slot.id);
                const placedBlock = step.codeBlocks.find((b) => b.id === placedBlockId);

                return (
                  <div
                    key={slot.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDrop(slot.id)}
                    className={`relative min-h-[60px] p-3 rounded-xl border-2 border-dashed transition-all ${
                      draggingBlock
                        ? themeConfig.slotActive
                        : placedBlock
                        ? "border-transparent bg-white/5"
                        : themeConfig.slotBg
                    }`}
                  >
                    {/* Line Number */}
                    <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-600">
                      {index + 1}
                    </span>

                    {placedBlock ? (
                      <div
                        className={`flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity`}
                        onClick={() => handleRemoveBlock(slot.id)}
                      >
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${BLOCK_TYPE_COLORS[placedBlock.type]} flex items-center justify-center shrink-0`}>
                          <span className="text-sm">{BLOCK_TYPE_ICONS[placedBlock.type]}</span>
                        </div>
                        <code className="font-mono text-sm text-white flex-1">{placedBlock.code}</code>
                        <XCircle className="w-4 h-4 text-slate-500 hover:text-red-400" />
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-slate-500 text-sm">{t.dragHere}</p>
                      </div>
                    )}

                    {/* Slot Hint */}
                    {slot.hint && showHint && !placedBlock && (
                      <p className="absolute -bottom-6 left-0 text-xs text-amber-400/70">
                        ↑ {getText(slot.hint)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Check Answer Button */}
            <button
              onClick={checkAnswer}
              disabled={placedBlocks.size !== step.slots.length}
              className={`mt-6 w-full py-3 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
                placedBlocks.size === step.slots.length
                  ? `bg-gradient-to-r ${themeConfig.accent} hover:scale-[1.02]`
                  : "bg-white/10 cursor-not-allowed opacity-50"
              }`}
            >
              <Target className="w-5 h-5" />
              {t.checkAnswer}
            </button>

            {/* Result Feedback */}
            {isCorrect !== null && (
              <div className={`mt-4 p-4 rounded-xl flex items-center gap-3 ${
                isCorrect ? themeConfig.success : themeConfig.error
              }`}>
                {isCorrect ? (
                  <>
                    <CheckCircle className="w-6 h-6" />
                    <span className="font-bold">{t.correct}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6" />
                    <span className="font-bold">{t.incorrect}</span>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Explanation (shown after correct answer) */}
          {showExplanation && (
            <div className={`${themeConfig.card} rounded-2xl p-5 border ${themeConfig.border} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
              <div className="flex items-center gap-3 mb-3">
                <Award className="w-6 h-6 text-emerald-400" />
                <h3 className="font-bold text-white">{t.explanation}</h3>
              </div>
              <p className="text-slate-300 text-sm mb-4">{getText(step.explanation)}</p>

              <button
                onClick={handleNextStep}
                className={`w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r ${themeConfig.accent} hover:scale-[1.02] transition-all flex items-center justify-center gap-2`}
              >
                {currentStep < steps.length - 1 ? t.nextChallenge : t.finishBtn}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Floating Stars Animation (when correct) */}
      {isCorrect && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <Star
              key={i}
              className="absolute w-8 h-8 text-yellow-400 fill-yellow-400 animate-ping"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: "1s",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PatternMatchingGame;
