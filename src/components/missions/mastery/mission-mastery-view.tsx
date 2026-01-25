import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MissionIntel } from "@/data/friendly-missions";
import { MISSION_REGISTRY, MissionLevel } from "@/lib/mission-registry";
import { useI18n } from "@/providers/i18n-provider";
import { useCurrentUser } from "@/hooks/use-current-user";
import { 
  ArrowLeft,
  BookOpen,
  CheckCircle2, 
  Code2, 
  Puzzle, 
  Fingerprint, 
  LucideIcon, 
  Loader2, 
  RotateCcw, 
  Terminal,
  AlertTriangle,
  Cpu,
  ShieldAlert,
  Brain,
  MoveRight,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from 'canvas-confetti';

const AI_USAGE_KEY = "sproutly-ai-usage";
const MAX_AI_USES_PER_DAY = 3;

interface MissionMasteryViewProps {
  mission: MissionIntel;
  onBack: () => void;
  onComplete: () => void;
}

type MasteryStage = "discovery" | "logic" | "project";

export function MissionMasteryView({ mission, onBack, onComplete }: MissionMasteryViewProps) {
  const { t, locale } = useI18n();
  const { user } = useCurrentUser();
  const [stage, setStage] = useState<MasteryStage>("discovery");
  
  // Replay & Economy Logic
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isReplay = (user as any)?.completedMissions?.includes(mission.id);

  // Persistence
  const progressKey = `mission-progress-${mission.id}`;

  useEffect(() => {
    const saved = localStorage.getItem(progressKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.stage && parsed.stage !== stage) setStage(parsed.stage);
      } catch (e) {
        console.error("Failed to load mission progress", e);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mission.id, progressKey]);

  // Resolve registry data
  const registryId = mission.registryId || mission.id;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const registryData = (MISSION_REGISTRY as any[]).find((m: any) => m.id === registryId) as MissionLevel;
  const mastery = registryData?.mastery;

  const handleStageComplete = (currentStage: MasteryStage) => {
    // Immediate transition without scanner
    if (currentStage === "discovery") setStage("logic");
    if (currentStage === "logic") setStage("project");
    if (currentStage === "project") {
        // Clear progress so next playthrough is fresh
        localStorage.removeItem(progressKey);

        if (!isReplay) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#6366f1', '#a855f7', '#ec4899']
            });
        }
        onComplete();
    }
  };

  const handleReset = () => {
    if (window.confirm(isReplay ? "Restart simulation?" : "Restart mission? Current progress will be reset.")) {
        localStorage.removeItem(progressKey);
        setStage("discovery");
    }
  };

  if (!mastery) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        Mission content under construction...
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col z-0 overflow-hidden bg-slate-950">
        {/* Main Floating Wrapper - HARD EDGE OVERHAUL */}
        <main className="flex-grow flex flex-col w-full h-full max-w-7xl mx-auto p-10 z-10 relative">
            
             {/* Header */}
            <header className="shrink-0 h-20 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={onBack}
                        className="w-12 h-12 rounded-sm bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all group"
                    >
                        <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-white" />
                    </button>
                    <div>
                         <h2 className="text-2xl font-black text-white leading-tight uppercase tracking-tight">{registryData?.title[locale] || mission.id}</h2>
                         <div className="flex items-center gap-3 text-sm text-slate-400 font-mono mt-1">
                            <span className="uppercase tracking-widest text-indigo-400">{t.missions.tracks.python.title}</span>
                            <span>{"//"}</span>
                            <span>Level {mission.id.split('-')[2]}</span>
                            {isReplay && (
                                <span className="ml-4 px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-[10px] uppercase tracking-widest">
                                    Simulation Mode: No XP Gain
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side: Progress + Controls */}
                <div className="flex items-center gap-3">
                     {/* Progress Tabs - SQUARED */}
                     <div className="flex items-center gap-1 bg-slate-900 border border-white/10 p-1">
                        <StageTab active={stage === "discovery"} completed={stage !== "discovery"} icon={BookOpen} label="Briefing" />
                        <div className="w-4 h-px bg-white/10" />
                        <StageTab active={stage === "logic"} completed={stage === "project"} icon={Puzzle} label="Logic Lab" />
                        <div className="w-4 h-px bg-white/10" />
                        <StageTab active={stage === "project"} completed={false} icon={Code2} label="Deploy" />
                    </div>

                    <button 
                        onClick={handleReset}
                        className="w-10 h-9.5 rounded-sm bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 text-slate-600 transition-all"
                        title="Restart Mission"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>
            </header>

            {/* Content Container - SQUARED & PADDED */}
            <div className="flex-1 rounded-none overflow-hidden shadow-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 relative transition-all flex flex-col">
                 
                 <main className="flex-1 relative overflow-y-auto">
                    <AnimatePresence mode="wait">
                    {stage === "discovery" && (
                        <DiscoveryStage 
                        key="discovery" 
                        content={mastery.discovery.lessonPlan} 
                        onNext={() => handleStageComplete("discovery")} 
                        locale={locale}
                        />
                    )}
                    {stage === "logic" && (
                        <LogicLabStage 
                        key="logic" 
                        content={registryData} 
                        onNext={() => handleStageComplete("logic")} 
                        locale={locale} 
                        />
                    )}
                    {stage === "project" && (
                        <ProjectStage 
                        key="project" 
                        content={mastery.project} 
                        locale={locale}
                        onFinish={() => handleStageComplete("project")} 
                        />
                    )}
                    </AnimatePresence>
                </main>
            </div>
        </main>
    </div>
  );
}

function StageTab({ active, completed, icon: Icon, label }: { active: boolean; completed: boolean; icon: LucideIcon; label: string }) {
  return (
    <div className={cn(
      "relative flex items-center gap-2 px-4 py-2 rounded-none text-xs font-bold transition-all border border-transparent",
      active ? "bg-indigo-600 text-white border-indigo-400" : 
      completed ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "text-slate-500 hover:text-slate-300"
    )}>
      {active && (
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-400 shadow-[0_0_10px_currentColor] animate-pulse" />
      )}
      {completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
      <span className="hidden md:inline uppercase tracking-wider">{label}</span>
    </div>
  );
}

// --- STAGE COMPONENTS ---

// DiscoveryStage Component - THE TACTICAL BRIEFING (DIGITAL LOCKER METAPHOR)
function DiscoveryStage({ content, onNext, locale }: { content: NonNullable<MissionLevel['mastery']>['discovery']['lessonPlan'], onNext: () => void, locale: string }) {
    const [step, setStep] = useState(0);
    const steps = Object.keys(content || {});
    const currentData = content?.[steps[step]];

    if (!currentData) return null;

    return (
        <div className="h-full flex flex-col bg-[#020617] relative overflow-hidden">
            {/* Top Navigation HUD */}
            <div className="flex w-full px-12 py-6 border-b border-white/5 bg-slate-900/20 backdrop-blur-md justify-between items-center relative z-20">
                <div className="flex gap-3">
                    {steps.map((_, i) => (
                        <div key={i} className={cn(
                            "w-8 h-1 rounded-full transition-all duration-500",
                            i <= step ? "bg-indigo-500 shadow-[0_0_10px_#6366f1]" : "bg-white/10"
                        )} />
                    ))}
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em]">
                    Subject: Variable_Logic_v1.0
                </div>
            </div>

            <div className="flex-1 flex items-center justify-center p-12 lg:p-24 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
                
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={step}
                        initial={{ opacity: 0, x: 40, filter: "blur(10px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, x: -40, filter: "blur(10px)" }}
                        className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center z-10"
                    >
                        <div className="space-y-8">
                            <motion.div 
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="inline-block px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 font-mono text-[10px] uppercase tracking-widest"
                            >
                                Technical Briefing 0{step + 1}
                            </motion.div>
                            <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] italic uppercase">
                                {currentData.title[locale as keyof typeof currentData.title] || currentData.title["en"]}
                            </h1>
                            <p className="text-xl text-slate-400 leading-relaxed font-light max-w-lg">
                                {currentData.text[locale as keyof typeof currentData.text] || currentData.text["en"]}
                            </p>
                        </div>

                        <div className="relative group">
                            {currentData.codeSnippet ? (
                                <motion.div 
                                    initial={{ scale: 0.95 }} animate={{ scale: 1 }}
                                    className="bg-black/80 border border-white/10 p-10 rounded-2xl font-mono text-indigo-300 shadow-2xl relative group overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 p-3 text-[8px] text-white/20 uppercase tracking-[0.4em] font-bold">Live_Syntax_Monitor</div>
                                    <pre className="text-lg leading-loose">
                                        {currentData.codeSnippet.split('\n').map((line: string, i: number) => (
                                            <div key={i} className="flex gap-6">
                                                <span className="text-white/10 w-4">{i+1}</span>
                                                <span className={cn(line.includes('Error') ? "text-red-400" : "text-indigo-300")}>{line}</span>
                                            </div>
                                        ))}
                                    </pre>
                                    <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-3 text-emerald-500/60 text-[10px] uppercase tracking-widest font-bold">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        System Ready for Injection
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="aspect-square bg-slate-900/50 border border-white/5 rounded-full flex items-center justify-center relative">
                                    <motion.div 
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 border-2 border-dashed border-indigo-500/10 rounded-full scale-110"
                                    />
                                    <Brain className="w-32 h-32 text-indigo-500/20" />
                                </div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Bottom Controls */}
            <div className="p-12 border-t border-white/5 flex justify-between items-center bg-black/40 backdrop-blur-2xl relative z-20">
                <button 
                    onClick={() => setStep(s => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="flex items-center gap-2 text-slate-500 hover:text-white transition-all uppercase tracking-[0.3em] text-[10px] font-black disabled:opacity-0"
                >
                    <ArrowLeft className="w-4 h-4" /> Back
                </button>
                
                <button 
                    onClick={() => {
                        if (step < steps.length - 1) {
                            setStep(s => s + 1);
                        } else {
                            confetti({ 
                                particleCount: 200, 
                                spread: 90, 
                                origin: { y: 0.8 },
                                colors: ['#6366f1', '#10b881', '#ffffff'] 
                            });
                            onNext();
                        }
                    }}
                    className="group flex items-center gap-6 px-12 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-xs hover:bg-indigo-400 transition-all active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                >
                    {step === steps.length - 1 ? "Start Logic Lab" : "Continue Protocol"}
                    <MoveRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
            </div>
        </div>
    );
}

// LogicLabStage Component - MULTI-STEP CALIBRATION HUD
function LogicLabStage({ content, onNext, locale }: { content: MissionLevel; onNext: (data: Record<string, unknown>) => void; locale: string }) {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [assemblySlots, setAssemblySlots] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  // CRITICAL GUARD - Support both multi-step and legacy single-question formats
  if (!content || !content.mastery?.quiz) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500 font-mono text-center p-8">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-indigo-500 mx-auto" />
        <p className="text-xs uppercase tracking-[0.3em]">Initializing Neural Link...</p>
      </div>
    );
  }

  const quiz = content.mastery.quiz;
  const steps = quiz.steps || [];

  if (steps.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-slate-950 text-slate-400 font-mono">
        <ShieldAlert className="w-8 h-8 mb-4 text-red-500" />
        <p className="text-xs uppercase tracking-widest">Logic Manifest Corrupted</p>
      </div>
    );
  }

  const currentStepData = steps[activeStep];
  const tQuestion = currentStepData.question?.[locale as keyof typeof currentStepData.question] || currentStepData.question?.["en"] || "No question available.";

  const handleVerify = () => {
    if (!selectedOption || isCorrect) return;

    if (selectedOption === currentStepData.correctAnswer) {
      setIsCorrect(true);
      setError(null);

      if (activeStep < steps.length - 1) {
        setTimeout(() => {
          setIsCorrect(null);
          setSelectedOption(null);
          setAssemblySlots([]); // Reset for next step
          setActiveStep(prev => prev + 1);
        }, 800);
      } else {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6366f1', '#10b881', '#ffffff']
        });
        setTimeout(() => {
          onNext({ verified: true });
        }, 1500);
      }
    } else {
      setIsCorrect(false);
      setError(currentStepData.explanation?.[locale as keyof typeof currentStepData.explanation] || currentStepData.explanation?.["en"] || "Logical inconsistency detected. Syntax analysis failed.");
      setTimeout(() => {
        setIsCorrect(null);
        setSelectedOption(null);
      }, 2500);
    }
  };

  const handleAssemblyClick = (part: string) => {
    if (isCorrect) return;
    
    if (assemblySlots.includes(part)) {
      setAssemblySlots(prev => prev.filter(p => p !== part));
    } else if (assemblySlots.length < (currentStepData.parts?.length || 0)) {
      const newSlots = [...assemblySlots, part];
      setAssemblySlots(newSlots);
      
      if (newSlots.length === (currentStepData.parts?.length || 0)) {
        if (newSlots.every((val, index) => val === currentStepData.parts?.[index])) {
          setIsCorrect(true);
          setError(null);
          confetti({ 
            particleCount: 80, 
            spread: 60,
            origin: { y: 0.6 }
          });
          
          if (activeStep < steps.length - 1) {
            setTimeout(() => {
              setIsCorrect(null);
              setAssemblySlots([]);
              setSelectedOption(null);
              setActiveStep(prev => prev + 1);
            }, 1200);
          } else {
            setTimeout(() => {
              onNext({ verified: true });
            }, 2000);
          }
        } else {
          setIsCorrect(false);
          setError("Sequence integrity failed. Recalibrating...");
          setTimeout(() => {
            setAssemblySlots([]);
            setIsCorrect(null);
            setError(null);
          }, 1500);
        }
      }
    }
  };

  return (
    <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-size-[40px_40px]" />
        
        <div className="w-full max-w-2xl relative z-10">
            {/* Step Indicators - CYBER-HUD STYLE */}
            <div className="flex justify-between mb-16 gap-3">
                {steps.map((_, i) => (
                    <div key={i} className="flex-1">
                        <motion.div 
                            className={cn(
                                "h-1 rounded-full transition-all duration-700",
                                i <= activeStep ? "bg-indigo-500 shadow-[0_0_15px_#6366f1]" : "bg-white/10"
                            )}
                            animate={{ scaleX: i === activeStep ? [1, 1.05, 1] : 1 }}
                            transition={{ repeat: i === activeStep ? Infinity : 0, duration: 2 }}
                        />
                        <div className={cn(
                            "text-[9px] font-mono mt-2 tracking-widest uppercase font-bold",
                            i <= activeStep ? "text-indigo-400" : "text-slate-600"
                        )}>GATE_0{i + 1}</div>
                    </div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-10"
                >
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="text-indigo-500 font-mono text-[10px] tracking-[0.3em] uppercase bg-indigo-500/10 px-3 py-1 border border-indigo-500/20">
                                Neural Link Calibration
                            </span>
                            {currentStepData.type === "assembly" && (
                                <span className="text-emerald-500 font-mono text-[10px] tracking-[0.3em] uppercase bg-emerald-500/10 px-3 py-1 border border-emerald-500/20">
                                    Assembly Mode
                                </span>
                            )}
                        </div>
                        <h2 className="text-4xl font-bold text-white tracking-tight leading-tight">
                            {tQuestion}
                        </h2>
                    </div>

                    {currentStepData.type === "assembly" ? (
                        <div className="space-y-12">
                            {/* The Digital Slots */}
                            <div className="flex gap-4 justify-center">
                                {(currentStepData.parts || []).map((_: string, i: number) => (
                                    <motion.div 
                                        key={i} 
                                        animate={assemblySlots[i] ? { scale: [1, 1.05, 1], borderColor: ["#1e293b", "#6366f1", "#1e293b"] } : {}}
                                        className={cn(
                                            "w-40 h-24 border-2 border-dashed rounded-2xl flex items-center justify-center bg-slate-900/50 font-mono text-xl transition-all duration-500",
                                            assemblySlots[i] ? "border-indigo-500 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]" : "border-white/10 text-slate-700"
                                        )}
                                    >
                                        {assemblySlots[i] || "---"}
                                    </motion.div>
                                ))}
                            </div>

                            {/* The Component Pool */}
                            <div className="flex flex-wrap gap-4 justify-center">
                                {(currentStepData.pool || []).map((part: string) => (
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        key={part}
                                        onClick={() => handleAssemblyClick(part)}
                                        className={cn(
                                            "px-8 py-5 rounded-xl font-mono text-lg transition-all border-2",
                                            assemblySlots.includes(part)
                                                ? "bg-indigo-600 border-indigo-400 text-white shadow-[0_0_25px_rgba(99,102,241,0.4)]"
                                                : "bg-slate-900/40 border-white/10 text-slate-400 hover:border-indigo-500 hover:text-white"
                                        )}
                                    >
                                        {part}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                            {(currentStepData.options || []).map((option: string) => (
                                <button
                                    key={option}
                                    onClick={() => setSelectedOption(option)}
                                    className={cn(
                                        "group p-6 border-2 transition-all duration-300 relative overflow-hidden text-left",
                                        selectedOption === option 
                                            ? "bg-indigo-500 border-indigo-400 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]" 
                                            : "bg-white/5 border-white/5 text-slate-400 hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:text-white"
                                    )}
                                >
                                    <div className="flex items-center justify-between relative z-10 font-mono text-xl">
                                        <span>{option}</span>
                                        <ChevronRight className={cn(
                                            "w-5 h-5 transition-all",
                                            selectedOption === option ? "translate-x-0 opacity-100" : "translate-x-[-10px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                                        )} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="pt-8 space-y-4">
                        <AnimatePresence>
                            {(error || (currentStepData.type === "assembly" && isCorrect)) && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className={cn(
                                        "p-4 border text-[10px] uppercase font-bold tracking-widest flex items-center gap-3",
                                        isCorrect ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500" : "bg-red-500/10 border-red-500/30 text-red-500"
                                    )}
                                >
                                    {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                                    {isCorrect ? "Sequence Verified. Synchronizing..." : error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {currentStepData.type !== "assembly" && (
                            <button 
                                onClick={handleVerify}
                                disabled={!selectedOption || isCorrect === true}
                                className={cn(
                                    "w-full py-6 font-black uppercase tracking-widest text-sm transition-all border-2 rounded-sm flex items-center justify-center gap-3",
                                    selectedOption && isCorrect === null
                                        ? "bg-indigo-600 text-white border-indigo-400 shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:scale-[1.02]" 
                                        : isCorrect 
                                            ? "bg-emerald-600 border-emerald-400 text-white shadow-[0_0_30px_rgba(16,185,129,0.3)]"
                                            : "bg-slate-900 text-slate-500 border-white/5 opacity-50 cursor-not-allowed"
                                )}
                            >
                                {isCorrect ? (
                                    <><CheckCircle2 className="w-5 h-5" /> Calibration Verified</>
                                ) : (
                                    <><Code2 className="w-5 h-5" /> {selectedOption ? "Verify Calibration" : "Select Sequence"}</>
                                )}
                            </button>
                        )}

                        {/* AI Helper - Calibration Assistance */}
                        {!isCorrect && (
                            <div className="flex justify-center pt-2">
                                <AIHelperButton 
                                    missionUrl={content.id} 
                                    onHintReceived={(hint) => console.log("Calibration Aid:", hint)} 
                                />
                            </div>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    </div>
  );
}

// AI Helper Component with Daily Limit
function AIHelperButton({ missionUrl, onHintReceived }: { missionUrl: string; onHintReceived: (hint: string) => void }) {
  const [isLoading, setIsLoading] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(AI_USAGE_KEY);
      if (saved) {
        try {
          const data = JSON.parse(saved);
          const today = new Date().toDateString();
          if (data.date === today) {
            setUsageCount(data.count);
          } else {
            localStorage.setItem(AI_USAGE_KEY, JSON.stringify({ date: today, count: 0 }));
          }
        } catch {
          localStorage.setItem(AI_USAGE_KEY, JSON.stringify({ date: new Date().toDateString(), count: 0 }));
        }
      }
    }
  }, []);

  const handleAIHelp = async () => {
    if (isLoading || usageCount >= MAX_AI_USES_PER_DAY) return;
    setIsLoading(true);
    setHint(null);
    try {
      const response = await fetch('/api/ai-helper', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ missionUrl }),
      });
      if (response.ok) {
        const data = await response.json();
        setHint(data.hint);
        onHintReceived(data.hint);
        setUsageCount(prev => prev + 1);
        localStorage.setItem(AI_USAGE_KEY, JSON.stringify({ date: new Date().toDateString(), count: usageCount + 1 }));
      }
    } catch (error) {
      console.error("AI Helper error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-4 pt-4 border-t border-white/5">
        <button 
            onClick={handleAIHelp}
            disabled={isLoading || usageCount >= MAX_AI_USES_PER_DAY}
            className={cn(
                "w-[180px] py-2 rounded-xs font-black uppercase tracking-widest text-[9px] transition-all flex items-center justify-center gap-2 border border-indigo-500/30",
                isLoading ? "bg-slate-800 text-slate-500 cursor-not-allowed" : 
                usageCount >= MAX_AI_USES_PER_DAY ? "bg-red-950/20 text-red-700 cursor-not-allowed border-red-900/30" :
                "bg-indigo-950/20 text-indigo-400 hover:bg-slate-900"
            )}
        >
            {isLoading ? (
                <><Loader2 className="w-3 h-3 animate-spin" /> Analyzing...</>
            ) : (
                <><Fingerprint className="w-3 h-3" /> {usageCount < MAX_AI_USES_PER_DAY ? "Neural Hint" : "Limit Reached"}</>
            )}
        </button>
        {hint && (
            <motion.div 
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               className="mt-4 p-4 bg-indigo-500/5 border-l-2 border-indigo-500 text-[11px] font-mono text-indigo-300 leading-relaxed"
            >
                {hint}
            </motion.div>
        )}
    </div>
  );
}

// ProjectStage Component - MULTI-SLOT KERNEL INJECTOR
function ProjectStage({ content: project, onFinish, locale }: { content: NonNullable<MissionLevel['mastery']>['project']; onFinish: () => void; locale: string }) {
  const [inputs, setInputs] = useState<string[]>(() => (project?.expectedCode?.split('\n') || []).map(() => ""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Safety Guard Utility
  const checkMoralCode = (input: string): { safe: boolean; reason?: string } => {
    // 1. Normalize: Remove special characters and convert to lowercase
    const normalized = input.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
    
    // 2. Pattern Matching: Using abstract shapes to block toxic language
    const toxicPatterns = [
        /r[a4]c[1i]st/i, 
        /h[a4]t[e3]/i,
        /f[u4]ck/i,      // Added common blocks as per user request for "strictly blocked"
        /sh[1i]t/i,
        /n[1i]gg/i,
        /sl[u4]r/i
    ];

    const isInvalid = toxicPatterns.some(pattern => pattern.test(normalized));
    
    if (isInvalid) {
      return { safe: false, reason: "SAFETY_PROTOCOL_VIOLATION: Input violates the Moral Code. Injection Aborted." };
    }
    
    return { safe: true };
  };

  // CRITICAL GUARD
  if (!project) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-black text-slate-500 font-mono">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-emerald-500" />
        <p className="text-xs uppercase tracking-widest">Preparing Deployment Terminal...</p>
      </div>
    );
  }

  const expectedLines = project.expectedCode?.split('\n') || [];
  const tRequirement = project.requirement?.[locale as keyof typeof project.requirement] || project.requirement?.["en"] || "No requirements provided.";
  
  // Parse expected lines into { varName }
  const fields = expectedLines.map(line => {
    const [varName] = line.split(' = ');
    return { varName: varName?.trim() || "" };
  });

  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
    setError(null);
  };

  const handleTerminalSubmit = async () => {
    setIsSubmitting(true);
    setError(null);

    // Phase 1: Moral Check for all inputs
    for (let i = 0; i < inputs.length; i++) {
        const safetyStatus = checkMoralCode(inputs[i]);
        if (!safetyStatus.safe) {
            setError(safetyStatus.reason || "");
            setIsSubmitting(false);
            return;
        }
    }

    // Phase 2: Logic Check (Quotes check)
    const quotePattern = /^['"].*?['"]$/;
    const allShielded = inputs.every(val => quotePattern.test(val.trim()));

    if (allShielded) {
      setIsSuccess(true);
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#10b881', '#ffffff']
      });

      setTimeout(() => {
        onFinish();
      }, 2500);
    } else {
      const missingIndex = inputs.findIndex(v => !quotePattern.test(v.trim()));
      setError(`SHIELDING_ERROR: Field ${missingIndex + 1} is missing Data Shields (' ').`);
      setIsSubmitting(false);
      setTimeout(() => setError(null), 4000);
    }
  };

  // Live Extraction and Shielding Warning
  const getLiveInfo = (index: number) => {
    const val = (inputs[index] || "").trim();
    const hasQuotes = /^['"].*?['"]$/.test(val);
    const extracted = val.match(/^['"](.*?)['"]$/)?.[1] || "---";
    return { val: extracted, hasQuotes, raw: val };
  };

  const hudData = fields.map((f, i) => ({ label: f.varName, ...getLiveInfo(i) }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-full bg-[#050505] overflow-hidden">
        {/* Left: Tactical Terminal */}
        <div className="p-10 lg:p-16 flex flex-col justify-center border-r border-white/5 bg-black relative">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,_#6366f1_0%,_transparent_50%)]" />
            
            <div className="relative z-10 space-y-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-emerald-500 font-mono text-[10px] tracking-[0.6em] mb-4 uppercase font-black">
                        <Terminal className="w-4 h-4 shadow-[0_0_10px_currentColor]" /> Identity_Injection_Protocol
                    </div>
                    <h1 className="text-xl lg:text-2xl font-black text-white leading-tight uppercase italic tracking-tighter max-w-xl">
                        {tRequirement}
                    </h1>
                </div>

                <div className="space-y-4">
                    {fields.map((field, idx) => (
                        <div key={idx} className="bg-slate-900/40 p-6 rounded-2xl border border-white/10 shadow-xl relative group flex items-center gap-4 overflow-hidden">
                             <div className="font-mono text-xl text-indigo-400 select-none shrink-0 italic">
                                {field.varName} <span className="text-white/20 ml-2">=</span>
                             </div>
                             <input 
                                autoFocus={idx === 0}
                                spellCheck={false}
                                className="flex-1 bg-transparent font-mono text-xl text-white focus:outline-none placeholder:text-white/5 selection:bg-indigo-500/30 w-full"
                                value={inputs[idx]}
                                onChange={(e) => handleInputChange(idx, e.target.value)}
                                placeholder="'...'"
                             />
                             <div className="absolute bottom-1 right-4 text-[7px] text-slate-700 font-mono uppercase tracking-widest opacity-0 group-focus-within:opacity-100 transition-opacity">
                                SLOT_{idx + 1} {'//'} ADDR_0x{idx * 16}
                             </div>
                        </div>
                    ))}
                </div>

                <div className="space-y-4">
                    <AnimatePresence>
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[10px] uppercase font-bold tracking-[0.2em] rounded-xl flex items-center gap-4"
                            >
                                <AlertTriangle className="w-4 h-4 shrink-0 shadow-[0_0_15px_currentColor]" />
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button 
                        onClick={handleTerminalSubmit}
                        disabled={isSubmitting || isSuccess || inputs.some(v => !v.trim())}
                        className={cn(
                            "w-full py-8 rounded-[2rem] font-black uppercase tracking-[0.4em] text-xs transition-all border-b-[6px] active:border-b-0 active:translate-y-1 flex items-center justify-center gap-3",
                            isSuccess 
                                ? "bg-emerald-600 border-emerald-900 text-white shadow-[0_20px_50px_rgba(16,185,129,0.3)]" 
                                : inputs.some(v => !v.trim())
                                    ? "bg-slate-900 border-slate-800 text-slate-700 cursor-not-allowed opacity-50"
                                    : "bg-indigo-600 border-indigo-900 text-white shadow-[0_20px_50px_rgba(99,102,241,0.2)] hover:scale-[1.01]"
                        )}
                    >
                        {isSuccess ? (
                            <><CheckCircle2 className="w-5 h-5" /> Injection Confirmed</>
                        ) : isSubmitting ? (
                            <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing Bitstream...</>
                        ) : (
                            <><Cpu className="w-5 h-5" /> Deploy Identity</>
                        )}
                    </button>
                    {!isSuccess && (
                        <div className="flex justify-center">
                            <AIHelperButton missionUrl={project.missionId} onHintReceived={(h) => console.log(h)} />
                        </div>
                    )}
                </div>
            </div>
        </div>

        {/* Right: The Live Neural Link HUD */}
        <div className="hidden lg:flex flex-col items-center justify-center bg-[#020617] relative p-16 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(99,102,241,0.05)_0%,_transparent_70%)]" />
            
            <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full max-w-lg bg-indigo-500/[0.02] border border-white/5 p-12 rounded-[4rem] backdrop-blur-3xl shadow-2xl relative z-10 space-y-10"
            >
                <div className="flex justify-between items-start">
                    <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.4)]">
                        <Cpu className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-right space-y-1">
                        <div className="text-[9px] text-slate-500 font-mono tracking-widest uppercase font-bold">Neural_Link_Monitor</div>
                        <div className="text-white font-mono text-[10px]">ANALYSIS: REALTIME</div>
                    </div>
                </div>

                <div className="space-y-6">
                    {hudData.map((row, i) => (
                        <div key={i} className="space-y-1">
                            <div className="flex justify-between items-center pr-4">
                                <div className="text-[8px] text-indigo-400 font-mono tracking-[0.4em] uppercase font-black">{row.label}</div>
                                {!row.hasQuotes && row.raw.length > 0 && (
                                    <motion.div 
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                        className="text-[7px] text-amber-500 font-mono uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 animate-pulse"
                                    >
                                        DATA_UNSHIELDED
                                    </motion.div>
                                )}
                                {row.hasQuotes && (
                                    <div className="text-[7px] text-emerald-500 font-mono uppercase tracking-widest">TYPE: STRING (SECURE)</div>
                                )}
                            </div>
                            <div className={cn("text-4xl font-black italic uppercase tracking-tighter transition-all duration-500", 
                                row.val !== "---" ? "text-white" : "text-white/5")}>
                                {row.val}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-white/5 flex justify-between items-center text-[9px] font-mono font-bold uppercase tracking-widest text-slate-600">
                    <div className="flex items-center gap-2">
                        <div className={cn("w-2 h-2 rounded-full", isSuccess ? "bg-emerald-500" : "bg-amber-500")} />
                        {isSuccess ? "LINK_ESTABLISHED" : "AWAITING_CALIBRATION"}
                    </div>
                    <div>SYNC: {hudData.filter(d => d.hasQuotes).length}/{fields.length}</div>
                </div>
            </motion.div>

            {/* Success Overlay Info */}
            <AnimatePresence>
                {isSuccess && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="mt-10 text-center space-y-2"
                    >
                        <p className="text-2xl font-mono text-emerald-400 font-black uppercase tracking-widest italic leading-tight">
                            {project.successMessage?.[locale as keyof typeof project.successMessage] || project.successMessage?.["en"] || "Systems Online"}
                        </p>
                        <div className="text-slate-500 font-mono text-[8px] uppercase tracking-[0.6em] animate-pulse">Identity Verified by Kernel</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    </div>
  );
}

