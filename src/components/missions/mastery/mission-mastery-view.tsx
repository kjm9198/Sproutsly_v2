"use client";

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
  Terminal,
  Brain,
  MoveRight,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from 'canvas-confetti';
import { HazardBlock, SleekPhaseBlade } from "@/components/game/GameEntities";

const AI_USAGE_KEY = "sproutly-ai-usage";
const MAX_AI_USES_PER_DAY = 3;

interface MissionMasteryViewProps {
  mission: MissionIntel;
  onBack: () => void;
  onComplete: () => void;
}

type MasteryStage = "discovery" | "logic" | "project";

export function MissionMasteryView({ mission, onBack, onComplete }: MissionMasteryViewProps) {
  const { locale } = useI18n();
  const { user } = useCurrentUser();
  
  const [health, setHealth] = useState(100);
  const [isDead, setIsDead] = useState(false);
  
  const progressKey = `mission-progress-${mission.id}`;
  
  const [stage, setStage] = useState<MasteryStage>(() => {
    if (typeof window === 'undefined') return "discovery";
    try {
      const saved = localStorage.getItem(`mission-progress-${mission.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.stage) return parsed.stage;
      }
    } catch (e) { console.error(e); }
    return "discovery";
  });
  
  const [maxReachedStage, setMaxReachedStage] = useState<MasteryStage>(() => stage);
  
  // Replay logic
  const isReplay = (user as { completedMissions?: string[] })?.completedMissions?.includes(mission.id);

  // Persistence of stage changes
  useEffect(() => {
    localStorage.setItem(progressKey, JSON.stringify({ stage }));
  }, [stage, progressKey]);

  const updateMaxReached = (newStage: MasteryStage) => {
    const stages: MasteryStage[] = ["discovery", "logic", "project"];
    if (stages.indexOf(newStage) > stages.indexOf(maxReachedStage)) {
      setMaxReachedStage(newStage);
    }
  };

  const registryId = (mission.registryId || mission.id).toLowerCase();
  const registryData = (MISSION_REGISTRY as MissionLevel[]).find((m) => m.id.toLowerCase() === registryId) as MissionLevel;
  const mastery = registryData?.mastery;

  const handleWrong = () => {
    setHealth(prev => {
        const next = Math.max(0, prev - 25);
        if (next === 0) setIsDead(true);
        return next;
    });
  };

  const handleStageComplete = (currentStage: MasteryStage) => {
    if (currentStage === "discovery") {
      setStage("logic");
      updateMaxReached("logic");
    } else if (currentStage === "logic") {
      setStage("project");
      updateMaxReached("project");
    } else if (currentStage === "project") {
        localStorage.removeItem(progressKey);
        if (!isReplay) {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        }
        onComplete();
    }
  };

  if (!registryData || !mastery) {
    return (
      <div className="absolute inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center p-20 text-center">
        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-6" />
        <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-2">Initializing System</h2>
        <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.3em]">Neural Link: {registryId || "Unknown"}</p>
        <div className="mt-10 flex gap-4">
            <button onClick={onBack} className="px-6 py-2 border border-white/10 text-slate-500 hover:text-white uppercase text-[10px] font-bold tracking-widest transition-colors">
                Abort Protocol
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex flex-col z-0 overflow-hidden bg-slate-950">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0 bg-slate-950 pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:40px_40px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-indigo-500/5 rounded-full blur-[160px]" />
        </div>

        {/* Main Floating Wrapper - HARD EDGE OVERHAUL */}
        <main className="flex-grow flex flex-col w-full h-full z-10 relative">
            {/* HUD Header */}
            <header className="shrink-0 h-20 flex items-center justify-between border-b border-white/5 px-8 lg:px-12 bg-slate-950/50 backdrop-blur-md">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={onBack}
                        className="w-12 h-12 rounded-sm bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all group"
                    >
                        <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-white" />
                    </button>
                    <div>
                         <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter leading-none">
                            {registryData?.title?.[locale as keyof typeof registryData.title] || mission.id}
                         </h2>
                         <div className="flex items-center gap-4 text-[9px] font-mono text-slate-500 uppercase tracking-[0.3em] mt-2">
                            <span className="text-indigo-400">MOD {registryData?.module || "1"}</span>
                            <span>{"//"}</span>
                            <span className="text-white font-black">LEVEL {registryData?.level || "1"}</span>
                            <span>{"//"}</span>
                            <span>Sect {mission.id.split('-')[2] || "Alpha"}</span>
                            {isReplay && <span className="text-amber-500 font-black ml-4">Simulation Replay</span>}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                     {/* Structural Integrity Bar */}
                     <div className="flex flex-col items-end gap-1.5 mr-6">
                        <div className="flex justify-between w-32 items-center">
                            <span className="text-[8px] font-mono text-slate-500 uppercase tracking-tighter">Structural Integrity</span>
                            <span className={cn("text-[8px] font-mono font-bold", health > 30 ? "text-emerald-400" : "text-red-500")}>{health}%</span>
                        </div>
                        <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                            <motion.div 
                                animate={{ width: `${health}%`, backgroundColor: health > 30 ? "#10b981" : "#ef4444" }}
                                className="h-full shadow-[0_0_10px_currentColor]"
                            />
                        </div>
                     </div>

                     <div className="flex items-center gap-1 bg-slate-900 border border-white/5 p-1">
                        <StageTab 
                            active={stage === "discovery"} 
                            completed={stage !== "discovery"} 
                            icon={BookOpen} 
                            label="Briefing" 
                            onClick={() => setStage("discovery")}
                        />
                        <StageTab 
                            active={stage === "logic"} 
                            completed={stage === "project"} 
                            icon={Puzzle} 
                            label="Logic Lab" 
                            disabled={!isReplay && maxReachedStage === "discovery"}
                            onClick={() => setStage("logic")}
                        />
                        <StageTab 
                            active={stage === "project"} 
                            completed={false} 
                            icon={Code2} 
                            label="Project" 
                            disabled={!isReplay && maxReachedStage !== "project"}
                            onClick={() => setStage("project")}
                        />
                    </div>
                </div>
            </header>

            {/* Core Viewport - SQUARED & PADDED */}
            <div className="flex-1 relative overflow-hidden flex flex-col">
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
                            onWrong={handleWrong}
                            locale={locale} 
                        />
                    )}
                    {stage === "project" && (
                        <ProjectStage 
                            key="project" 
                            content={mastery.project} 
                            locale={locale}
                            onFinish={() => handleStageComplete("project")} 
                            onWrong={handleWrong}
                        />
                    )}
                </AnimatePresence>
            </div>
        </main>

        <AnimatePresence>
            {isDead && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 z-[1000] bg-red-950/90 backdrop-blur-md flex flex-col items-center justify-center p-10"
                >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] opacity-20 mix-blend-overlay" />
                    <motion.div 
                        animate={{ x: [-2, 2, -2, 2, 0], opacity: [0.8, 1, 0.9, 1] }}
                        transition={{ duration: 0.1, repeat: Infinity }}
                        className="relative text-center"
                    >
                        <h1 className="text-7xl font-black text-red-500 italic uppercase tracking-tighter mb-4">CRITICAL_FAILURE</h1>
                        <p className="text-red-400 font-mono text-sm uppercase tracking-[0.5em] mb-12">Structural_Integrity_Compromised // Life_Support_Offline</p>
                        <button 
                            onClick={onBack}
                            className="px-10 py-4 bg-red-600 text-white font-black uppercase tracking-widest hover:bg-red-500 transition-colors shadow-[0_0_50px_rgba(239,68,68,0.5)]"
                        >
                            EMERGENCY_EXTRACTION
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
}

function StageTab({ 
    active, 
    completed, 
    icon: Icon, 
    label, 
    onClick, 
    disabled 
}: { 
    active: boolean; 
    completed: boolean; 
    icon: LucideIcon; 
    label: string;
    onClick?: () => void;
    disabled?: boolean;
}) {
  return (
    <button 
      onClick={!active && !disabled ? onClick : undefined}
      disabled={disabled}
      className={cn(
        "relative flex items-center gap-2 px-4 py-2 rounded-none text-xs font-bold transition-all border border-transparent disabled:opacity-30 disabled:cursor-not-allowed",
        active ? "bg-indigo-600 text-white border-indigo-400" : 
        completed ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20" : 
        "text-slate-500 hover:text-slate-300 hover:bg-white/5"
      )}
    >
      {active && (
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-400 shadow-[0_0_10px_currentColor] animate-pulse" />
      )}
      {completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
      <span className="hidden md:inline uppercase tracking-wider">{label}</span>
    </button>
  );
}

// --- STAGE COMPONENTS ---

function SuccessOverlay({ title, message }: { title: string, message: string }) {
    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-3xl"
        >
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="relative flex flex-col items-center text-center p-12 lg:p-16"
            >
                <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 animate-pulse" />
                
                <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="relative mb-8"
                >
                    <div className="relative">
                        <ShieldCheck className="w-24 h-24 text-indigo-500" />
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl"
                        />
                        <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-indigo-400 animate-bounce" />
                    </div>
                </motion.div>
                
                <h2 className="text-4xl lg:text-6xl font-black text-white italic tracking-tighter uppercase mb-4 relative">
                    {title}
                </h2>
                
                <p className="text-indigo-300 font-mono text-xs uppercase tracking-[0.3em] mb-8 opacity-60 relative">
                    Protocols_Established_Sync_Complete
                </p>

                <p className="max-w-md text-slate-400 text-lg font-light leading-relaxed relative">
                    {message}
                </p>
                
                <div className="mt-12 flex gap-2">
                    {[1, 2, 3].map(i => (
                        <motion.div 
                            key={i}
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                            className="w-2 h-2 rounded-full bg-indigo-500"
                        />
                    ))}
                </div>

                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
            </motion.div>
        </motion.div>
    );
}

function DiscoveryStage({ content, onNext, locale }: { content: NonNullable<MissionLevel['mastery']>['discovery']['lessonPlan'], onNext: () => void, locale: string }) {
    const [step, setStep] = useState(0);
    const steps = Object.keys(content || {});
    const currentData = content?.[steps[step]];

    if (!currentData) return null;

    return (
        <div className="h-full flex flex-col bg-[#020617] relative overflow-hidden">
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

            <div className="flex-1 flex items-center justify-center p-8 lg:p-16 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />
                
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={step}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center z-10"
                    >
                        <div className="space-y-6 lg:space-y-10 flex flex-col justify-center min-h-[500px]">
                            <motion.div 
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="inline-block px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-sm text-indigo-400 font-mono text-[10px] uppercase tracking-[0.4em] w-fit"
                            >
                                Technical Briefing 0{step + 1}
                            </motion.div>
                            <h1 className="text-6xl lg:text-9xl font-black text-white tracking-tighter leading-[0.85] italic uppercase min-h-[1.7em] flex items-center">
                                {currentData.title[locale as keyof typeof currentData.title] || currentData.title["en"]}
                            </h1>
                            <p className="text-xl lg:text-2xl text-slate-400 leading-relaxed font-light max-w-xl">
                                {currentData.text[locale as keyof typeof currentData.text] || currentData.text["en"]}
                            </p>
                        </div>

                        <div className="relative flex justify-center w-full">
                            {currentData.codeSnippet ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
                                    className="w-full h-[400px] bg-slate-900/40 border border-white/10 p-8 lg:p-12 rounded-none font-mono text-indigo-300 shadow-2xl relative overflow-hidden flex flex-col"
                                >
                                    <div className="absolute top-0 right-0 p-4 text-[9px] text-white/30 uppercase tracking-[0.4em] font-bold">Live_Execution_Environment</div>
                                    <div className="flex-1 overflow-y-auto scrollbar-none pt-4">
                                        <pre className="text-lg lg:text-xl leading-relaxed">
                                            {currentData.codeSnippet.split('\n').map((line: string, i: number) => (
                                                <div key={i} className="flex gap-8">
                                                    <span className="text-white/5 w-6 select-none">{i+1}</span>
                                                    <span className={cn(line.includes('Error') || line.includes('CRASH') ? "text-red-400" : "text-indigo-400")}>{line}</span>
                                                </div>
                                            ))}
                                        </pre>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-white/5 flex gap-4 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                                        <span>Status: Connected</span>
                                        <span>Sync: 100%</span>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="w-full h-[400px] bg-indigo-500/5 border border-white/5 rounded-none flex flex-col items-center justify-center relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:20px_20px] opacity-20" />
                                    <Brain className="w-48 h-48 text-indigo-500/10 group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[9px] font-mono text-slate-600 uppercase tracking-[0.5em] opacity-50">
                                        Neural_Network_Idle
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="h-24 px-8 lg:px-12 border-t border-white/5 flex justify-between items-center bg-slate-950/80 backdrop-blur-3xl relative z-20">
                <button 
                    onClick={() => setStep(s => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="flex items-center gap-3 text-slate-500 hover:text-white transition-all uppercase tracking-[0.4em] text-[10px] font-black disabled:opacity-0"
                >
                    <ArrowLeft className="w-4 h-4" /> Back
                </button>
                
                <button 
                    onClick={() => {
                        if (step < steps.length - 1) setStep(s => s + 1);
                        else onNext();
                    }}
                    className="group relative flex items-center gap-8 px-12 py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-indigo-500 hover:text-white transition-all overflow-hidden"
                >
                    <span className="relative z-10">{step === steps.length - 1 ? "Start Logic Lab" : "Continue Protocol"}</span>
                    <MoveRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform" />
                </button>
            </div>
        </div>
    );
}

function LogicLabStage({ content, onNext, onWrong, locale }: { content: MissionLevel; onNext: (data: { verified: boolean }) => void; onWrong?: () => void; locale: string }) {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [assemblySlots, setAssemblySlots] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);

  const quiz = content.mastery?.quiz;
  const steps = quiz?.steps || [];
  const currentStepData = steps[activeStep];

  if (!currentStepData) return null;

  const handleVerify = () => {
    if (!selectedOption || isCorrect) return;
    if (selectedOption === currentStepData.correctAnswer) {
      setIsCorrect(true);
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#6366f1', '#ffffff']
      });
      if (activeStep < steps.length - 1) {
        setTimeout(() => {
          setIsCorrect(null);
          setSelectedOption(null);
          setActiveStep(prev => prev + 1);
        }, 1200);
      } else {
        setShowSuccessOverlay(true);
        setTimeout(() => onNext({ verified: true }), 2500);
      }
    } else {
      setIsCorrect(false);
      onWrong?.();
      setError(currentStepData.explanation?.[locale as keyof typeof currentStepData.explanation] || currentStepData.explanation?.["en"] || "Logical inconsistency.");
      setTimeout(() => { setIsCorrect(null); setError(null); }, 2000);
    }
  };

  const handleAssemblyClick = (part: string) => {
    if (isCorrect) return;
    const newSlots = assemblySlots.includes(part) ? assemblySlots.filter(p => p !== part) : [...assemblySlots, part].slice(0, currentStepData.parts?.length);
    setAssemblySlots(newSlots);
    if (newSlots.length === (currentStepData.parts?.length || 0)) {
      if (newSlots.every((v, i) => v === currentStepData.parts?.[i])) {
        setIsCorrect(true);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#6366f1', '#10b881']
        });
        if (activeStep < steps.length - 1) {
          setTimeout(() => { setIsCorrect(null); setAssemblySlots([]); setActiveStep(prev => prev + 1); }, 1500);
        } else {
          setShowSuccessOverlay(true);
          setTimeout(() => onNext({ verified: true }), 2500);
        }
      } else {
        setIsCorrect(false);
        onWrong?.();
        setError("Sequence integrity failed.");
        setTimeout(() => { setAssemblySlots([]); setIsCorrect(null); setError(null); }, 1500);
      }
    }
  };

  return (
    <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-12 relative overflow-hidden">
        <AnimatePresence>
          {showSuccessOverlay && (
            <SuccessOverlay 
              key="success-overlay"
              title="LOGIC_VERIFIED" 
              message="Neural pathway successfully calibrated. Deploying to injection bridge." 
            />
          )}
          {isCorrect && (
            <motion.div 
               key="correct-feedback"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 z-50 pointer-events-none bg-indigo-500/10 backdrop-blur-sm flex items-center justify-center"
            >
                <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center gap-4"
                >
                    <div className="w-20 h-20 rounded-full bg-indigo-500 flex items-center justify-center shadow-[0_0_30px_#6366f1]">
                        <ShieldCheck className="w-10 h-10 text-white" />
                    </div>
                    <span className="text-white font-mono text-xl tracking-[0.5em] uppercase font-black italic">Gate_Verified</span>
                </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="w-full relative z-10 flex flex-col items-center">
            <div className="flex justify-between w-full max-w-6xl mb-24 gap-8">
                {steps.map((_, i) => (
                    <div key={i} className="flex-1">
                        <motion.div 
                            animate={i === activeStep ? { scaleY: [1, 1.5, 1] } : {}}
                            transition={{ duration: 0.5, repeat: i === activeStep ? Infinity : 0 }}
                            className={cn("h-1.5 rounded-full transition-all duration-700", i <= activeStep ? "bg-indigo-500 shadow-[0_0_20px_#6366f1]" : "bg-white/10")} 
                        />
                        <div className={cn("text-[10px] font-mono mt-3 tracking-[0.4em] uppercase font-black text-center", i <= activeStep ? "text-indigo-400" : "text-slate-600")}>GATE_0{i + 1}</div>
                    </div>
                ))}
            </div>

            <div className="space-y-32 min-h-[750px] w-full flex flex-col items-center justify-center py-12">
                <h2 className="text-5xl lg:text-7xl font-bold text-white tracking-tight italic uppercase text-center leading-[1.3] max-w-5xl mx-auto">
                    {currentStepData.question[locale as keyof typeof currentStepData.question] || currentStepData.question["en"]}
                </h2>

                {currentStepData.type === "assembly" ? (
                    <div className="flex flex-col items-center gap-64 w-full max-w-6xl">
                        <div className="flex flex-wrap gap-16 justify-center">
                            {(currentStepData.parts || []).map((_, i) => (
                                <motion.div 
                                    key={i} 
                                    initial={false}
                                    animate={assemblySlots[i] ? { scale: [0.95, 1.05, 1], borderColor: "#6366f1", backgroundColor: "rgba(99, 102, 241, 0.15)" } : { scale: 1, borderColor: "rgba(255,255,255,0.1)", backgroundColor: "rgba(15, 23, 42, 1)" }}
                                    className={cn("w-72 h-40 border-2 border-dashed rounded-3xl flex items-center justify-center font-mono text-4xl transition-colors", assemblySlots[i] ? "text-indigo-400" : "text-slate-700")}
                                >
                                    {assemblySlots[i] || "---"}
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-16 justify-center mt-12">
                            {(currentStepData.pool || []).map(part => (
                                <motion.button 
                                    key={part} 
                                    whileHover={{ scale: 1.1, y: -12 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleAssemblyClick(part)} 
                                    className={cn(
                                        "w-72 py-12 rounded-3xl font-mono text-3xl border-2 transition-all flex items-center justify-center text-center", 
                                        assemblySlots.includes(part) ? "bg-indigo-600 border-indigo-400 text-white shadow-[0_0_80px_rgba(99,102,241,0.6)]" : "bg-slate-900 border-white/10 text-slate-400 hover:border-indigo-500 hover:text-white hover:bg-slate-800"
                                    )}
                                >
                                    {part}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-10 max-w-5xl mx-auto w-full px-4">
                        {(currentStepData.options || []).map(option => (
                            <motion.button 
                                key={option} 
                                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.12)" }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setSelectedOption(option)} 
                                className={cn("p-10 border-2 text-center font-mono text-3xl uppercase italic transition-all", selectedOption === option ? "bg-indigo-500 border-indigo-400 text-white shadow-[0_0_60px_rgba(99,102,241,0.4)]" : "bg-white/5 border-white/5 text-slate-400 hover:text-white")}
                            >
                                {option}
                            </motion.button>
                        ))}
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleVerify} 
                            disabled={!selectedOption || isCorrect === true} 
                            className="mt-16 w-full py-10 bg-white text-black font-black uppercase tracking-[0.6em] text-xl hover:bg-indigo-400 disabled:opacity-50 transition-colors"
                        >
                            {isCorrect ? "VERIFIED" : "Execute Calibration"}
                        </motion.button>
                    </div>
                )}
                {error && <div className="text-red-500 font-mono text-center text-xs uppercase tracking-widest animate-pulse mt-8">{error}</div>}
            </div>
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
                "w-[180px] py-2 rounded-none font-black uppercase tracking-widest text-[9px] transition-all flex items-center justify-center gap-2 border border-indigo-500/30",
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

function ProjectStage({ content: project, onFinish, onWrong, locale }: { content: NonNullable<MissionLevel['mastery']>['project']; onFinish: () => void; onWrong?: () => void; locale: string }) {
  const expectedLines = project?.expectedCode?.split('\n') || [];
  const fields = expectedLines.map(line => {
    const [varName] = line.split(' = ');
    return { varName: varName?.trim() || "" };
  });

  const [inputs, setInputs] = useState<string[]>(() => expectedLines.map(line => {
    const parts = line.split(' = ');
    const val = parts[1]?.trim() || "";
    // If the value is a specific number or '...', we treat it as something to fill, 
    // but for base_power = 35, we can pre-fill it.
    return (val === "..." || val === "") ? "" : val;
  }));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const moralSafetyNormalizer = (input: string) => {
    const normalized = input.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
    const toxic = [
        /r[a4]c[1i]st/i, 
        /h[a4]t[e3]/i,
        /f[u4]ck/i,
        /sh[1i]t/i,
        /n[1i]gg/i,
        /sl[u4]r/i
    ];
    return !toxic.some(pattern => pattern.test(normalized));
  };

  const fieldNames = fields.map(f => f.varName);
  const isLevel2 = fieldNames.includes('base_power') && fieldNames.includes('multiplier') && fieldNames.includes('total_energy');
  const isLevel3 = fieldNames.includes('access_code') || (fieldNames.includes('scanner_link') && fieldNames.includes('target_id'));

  const getSimState = () => {
    const findInput = (name: string) => (inputs[fieldNames.indexOf(name)] || "").trim();
    const hasQuotes = (val: string) => /^['"].*?['"]$/.test(val);
    const hasInputKeyword = (val: string) => val.includes('input(');
    
    const anyQuotePresent = inputs.some(v => v.trim() !== "" && hasQuotes(v.trim()));
    const anyQuoteMissing = inputs.some(v => v.trim() !== "" && !hasQuotes(v.trim()));

    let isCorrect = false;
    let isError = false;

    if (isLevel2) {
        const bpRaw = findInput('base_power');
        const mRaw = findInput('multiplier');
        const teRaw = findInput('total_energy');
        const isInt = (val: string) => /^\d+$/.test(val);
        
        const isExpression = teRaw.replace(/\s/g, '') === "base_power*multiplier";

        if (isInt(bpRaw) && isInt(mRaw) && (isInt(teRaw) || isExpression)) {
            const bp = parseInt(bpRaw);
            const m = parseInt(mRaw);
            
            if (isExpression) isCorrect = (bp === 35 && m === 2);
            else if (teRaw === "70") isCorrect = (bp * m === 70);
        }
        isError = anyQuotePresent;
    } else if (isLevel3) {
        if (fieldNames.includes('access_code')) {
            const acRaw = findInput('access_code');
            isCorrect = hasInputKeyword(acRaw);
            isError = acRaw !== "" && !hasInputKeyword(acRaw);
        } else {
            const scannerLink = findInput('scanner_link');
            const targetId = findInput('target_id');
            isCorrect = hasInputKeyword(scannerLink) && hasQuotes(targetId);
            isError = (scannerLink !== "" && !hasInputKeyword(scannerLink)) || (targetId !== "" && !hasQuotes(targetId));
        }
    } else {
        isCorrect = inputs.every(v => v.trim() !== "" && hasQuotes(v.trim()));
        isError = anyQuoteMissing && inputs.some(v => v.trim() !== "");
    }

    return { isCorrect, isError };
  };

  const { isCorrect: simActive, isError: simError } = getSimState();

  const validCount = inputs.filter((val, idx) => {
    const trimmed = val.trim();
    if (trimmed === "" || trimmed === "...") return false;
    if (isLevel2) return /^\d+$/.test(trimmed) || (fieldNames[idx] === 'total_energy' && trimmed.replace(/\s/g, '') === 'base_power*multiplier');
    if (isLevel3) {
        if (fieldNames[idx] === 'access_code' || fieldNames[idx] === 'scanner_link') return trimmed.includes('input(');
        if (fieldNames[idx] === 'target_id') return /^['"].*?['"]$/.test(trimmed);
    }
    return /^['"].*?['"]$/.test(trimmed);
  }).length;
  
  const powerCharge = (validCount / fields.length) * 100;

  const handleSubmit = () => {
    for (const input of inputs) {
      if (!input.trim()) {
        setError("DATA_EMPTY: All neural links must be established.");
        return;
      }
      if (!moralSafetyNormalizer(input)) {
        setError("SAFETY_PROTOCOL: Input violates the Moral Code. Injection Aborted.");
        return;
      }
    }

    if (isLevel2) {
        const bpRaw = (inputs[fieldNames.indexOf('base_power')] || "").trim();
        const mRaw = (inputs[fieldNames.indexOf('multiplier')] || "").trim();
        const teRaw = (inputs[fieldNames.indexOf('total_energy')] || "").trim();
        const isInt = (v: string) => /^\d+$/.test(v);
        
        const isExpression = teRaw.replace(/\s/g, '') === "base_power*multiplier";
        
        if (!isInt(bpRaw) || !isInt(mRaw) || (!isInt(teRaw) && !isExpression)) {
             onWrong?.();
             if (inputs.some(v => /^['"].*?['"]$/.test(v.trim()))) {
                 setError("SYNTAX_ERROR: Level 2 protocol requires Integer primitives. Remove 'quotes'.");
             } else {
                 setError("SYNTAX_ERROR: Values must be valid numerical Integers or authorized expressions.");
             }
             return;
        }

        const bp = parseInt(bpRaw);
        const m = parseInt(mRaw);

        if (isExpression) {
            if (bp !== 35 || m !== 2) {
                onWrong?.();
                setError("LOGIC_ERROR: Variables must be base_power=35 and multiplier=2 for this expression.");
                return;
            }
        } else if (bp * m !== parseInt(teRaw) || parseInt(teRaw) !== 70) {
            onWrong?.();
            setError("LOGIC_ERROR: Power calibration mismatch. (base_power * multiplier) must equal 70.");
            return;
        }
    } else {
        const allShielded = inputs.every(val => /^['"].*?['"]$/.test(val.trim()));
        if (!allShielded) {
          onWrong?.();
          setError("SYNTAX_ERROR: Strings must be wrapped in 'quotes' for injection.");
          return;
        }
    }

    setIsSubmitting(true);
    setIsSuccess(true);
    
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#10b881', '#ffffff']
    });

    setTimeout(() => onFinish(), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-full bg-black overflow-hidden relative">
        <AnimatePresence>
            {isSuccess && (
                <SuccessOverlay 
                    key="project-success"
                    title="INJECTION_SUCCESS" 
                    message="Core identity established in the blockchain. Digital signature verified." 
                />
            )}
        </AnimatePresence>
        <div className="p-16 flex flex-col justify-center border-r border-white/5 bg-black relative">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-emerald-500 font-mono text-[10px] tracking-[0.6em] mb-4 uppercase font-black">
                        <Terminal className="w-4 h-4" /> Identity_Injection_Protocol
                    </div>
                    <h1 className="text-2xl font-black text-white italic uppercase leading-none tracking-tighter">
                        {project?.requirement?.[locale as keyof typeof project.requirement] || project?.requirement?.["en"] || "Initialize Identity"}
                    </h1>
                </div>
                <div className="space-y-4 mt-12">
                    {fields.map((field, i) => {
                        const val = inputs[i].trim();
                        const isValidInt = /^\d+$/.test(val);
                        const hasContent = val.length > 0;
                        
                        return (
                            <motion.div 
                                key={i} 
                                animate={isValidInt ? { 
                                    boxShadow: ["0 0 0px rgba(99,102,241,0)", "0 0 20px rgba(99,102,241,0.3)", "0 0 0px rgba(99,102,241,0)"],
                                    borderColor: ["rgba(255,255,255,0.1)", "rgba(99,102,241,0.5)", "rgba(255,255,255,0.1)"]
                                } : {}}
                                transition={{ duration: 2, repeat: Infinity }}
                                className={cn(
                                    "relative bg-slate-900/40 p-8 border border-white/10 flex items-center gap-6 group hover:border-indigo-500/50 transition-all overflow-hidden",
                                    isValidInt && "bg-indigo-950/20"
                                )}
                            >
                                {/* Data-Stream Animation */}
                                {hasContent && (
                                    <div className="absolute left-0 top-0 bottom-0 w-[2px] overflow-hidden opacity-20">
                                        <motion.div 
                                            animate={{ y: ["-100%", "100%"] }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="w-full h-12 bg-gradient-to-b from-transparent via-indigo-400 to-transparent"
                                        />
                                    </div>
                                )}

                                <div className="font-mono text-2xl text-indigo-400 italic shrink-0 drop-shadow-[0_0_5px_rgba(129,140,248,0.5)]">
                                    {field.varName} =
                                </div>
                                <input 
                                    className="flex-1 bg-transparent font-mono text-2xl text-white outline-none placeholder:text-white/5 relative z-10" 
                                    maxLength={30}
                                    value={inputs[i]} 
                                    onChange={e => {
                                        const next = [...inputs]; 
                                        next[i] = e.target.value; 
                                        setInputs(next); 
                                        setError(null);
                                        
                                        // Trigger a mini pulse on the hilt if valid
                                        const trimmed = e.target.value.trim();
                                        const isValid = isLevel2 ? /^\d+$/.test(trimmed) : /^['"].*?['"]$/.test(trimmed);
                                        if (isValid) {
                                            // Handled by the reactive powerCharge in the simulation view
                                        }
                                    }} 
                                    placeholder={isLevel2 ? "0" : "'...'"}
                                />

                                {/* Neural Feedback Glow */}
                                <AnimatePresence>
                                    {isValidInt && (
                                        <motion.div 
                                            key={`glow-${i}`}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="absolute inset-0 bg-indigo-500/5 pointer-events-none"
                                        />
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
                <div className="space-y-4 mt-12">
                    <AnimatePresence>
                        {error && (
                            <motion.div 
                                key="error-display"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-widest text-center"
                            >
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button 
                        onClick={handleSubmit} 
                        disabled={isSubmitting || inputs.some(v => !v.trim())} 
                        className={cn(
                            "w-full py-10 bg-indigo-600 text-white font-black uppercase tracking-[0.4em] text-xs hover:bg-indigo-500 transition-all shadow-2xl disabled:opacity-50 disabled:bg-slate-900",
                            isSuccess && "bg-emerald-600 hover:bg-emerald-500"
                        )}
                    >
                        {isSuccess ? "IDENTITY VERIFIED" : isSubmitting ? "INJECTING SEQUENTIAL BOOT..." : "Deploy Identity"}
                    </button>
                    {!isSubmitting && <div className="text-center text-[7px] text-slate-700 font-mono uppercase tracking-[0.5em]">{isLevel2 ? "Enter integer values only" : "Strings must be literal primitives wrapped in quotes"}</div>}
                    
                    <div className="flex justify-center">
                        <AIHelperButton missionUrl={project?.missionId || "mission-error"} onHintReceived={() => {}} />
                    </div>
                </div>
        </div>
        
        {/* RIGHT SIDE: VIEWPORT LOCKED SIMULATION */}
        <div className="hidden lg:flex flex-col items-center justify-center bg-[#020617] p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.05),transparent)] pointer-events-none" />
            
            {/* Viewport Container */}
            <div className={cn(
                "relative w-full h-full max-w-[400px] aspect-[9/16] bg-slate-950 border transition-all duration-700 shadow-2xl flex items-center justify-center overflow-hidden group",
                simActive ? "border-emerald-500/50 shadow-[0_0_50px_rgba(16,185,129,0.2)]" : "border-white/10"
            )}>
                 <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:30px_30px]" />
                 
                 {/* System Overdrive Label */}
                 <AnimatePresence>
                     {simActive && (
                         <motion.div 
                            initial={{ opacity: 0, scale: 2 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                         >
                             <div className="px-4 py-2 bg-emerald-500 text-black font-black italic text-xl uppercase tracking-tighter skew-x-[-12deg] shadow-[0_0_30px_#10b981]">
                                SYSTEM_OVERDRIVE
                             </div>
                         </motion.div>
                     )}
                 </AnimatePresence>

                 {/* Hazard Wall Layer (Fills space as requested) */}
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 transform scale-150">
                    <div className="relative w-[300px] h-[300px] flex items-center justify-center">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-[100px] h-[180px] relative">
                                <HazardBlock active={simActive} error={simError} />
                            </div>
                        </div>
                        
                        <motion.div 
                            animate={simActive ? { y: -40, scale: 1.1 } : { y: 0, scale: 0.9 + (powerCharge/1000) }}
                            transition={{ type: "spring", stiffness: 100 }}
                            className="relative z-20 flex items-center justify-center"
                        >
                            <SleekPhaseBlade active={simActive || powerCharge > 0} error={simError} size="full" />
                            {/* Power Aura for Mini-Game */}
                            {powerCharge > 0 && (
                                <motion.div 
                                    animate={{ 
                                        opacity: [0.1, 0.3, 0.1],
                                        scale: [1, 1.2, 1],
                                        rotate: [0, 180, 360]
                                    }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className={cn(
                                        "absolute inset-0 blur-[40px] rounded-full pointer-events-none",
                                        isLevel2 ? "bg-indigo-500/20" : "bg-cyan-500/20"
                                    )}
                                    style={{ width: '150%', height: '150%' }}
                                />
                            )}
                        </motion.div>
                    </div>
                 </div>

                 <div className="absolute inset-x-8 top-20 flex justify-center gap-2">
                    {[...Array(fields.length)].map((_, i) => (
                        <div key={i} className="flex flex-col items-center gap-1.5">
                            <motion.div 
                                animate={{ 
                                    backgroundColor: i < validCount ? (isLevel2 ? "#6366f1" : (isLevel3 ? "#22d3ee" : "#22d3ee")) : "rgba(255,255,255,0.05)",
                                    boxShadow: i < validCount ? (isLevel2 ? "0 0 15px #6366f1" : "0 0 15px #22d3ee") : "none"
                                }}
                                className="w-12 h-1 rounded-sm transition-all duration-500"
                            />
                            <div className="text-[6px] font-mono text-slate-700 uppercase tracking-tighter">Node_{i+1}</div>
                        </div>
                    ))}
                 </div>

                 {/* Data Manifestation Layer (Mini-Game Interaction) */}
                 <div className="absolute inset-0 z-30 pointer-events-none">
                    <AnimatePresence>
                        {inputs.map((val, idx) => {
                            const trimmed = val.trim();
                            let isValid = false;
                            
                            if (isLevel2) {
                                isValid = /^\d+$/.test(trimmed) || (fieldNames[idx] === 'total_energy' && trimmed.replace(/\s/g, '') === 'base_power*multiplier');
                            } else if (isLevel3) {
                                if (fieldNames[idx] === 'scanner_link') isValid = trimmed.includes('input(');
                                else if (fieldNames[idx] === 'target_id') isValid = /^['"].*?['"]$/.test(trimmed);
                            } else {
                                isValid = /^['"].*?['"]$/.test(trimmed);
                            }
                            
                            if (!isValid || trimmed === "" || trimmed === "...") return null;

                            return (
                                <motion.div
                                    key={`manifest-${idx}-${trimmed}`}
                                    initial={{ opacity: 0, scale: 0.5, x: 0, y: 100 }}
                                    animate={{ 
                                        opacity: [0, 1, 0.8], 
                                        scale: 1, 
                                        x: (idx - 1) * 60, // Spread them out
                                        y: -120 - (idx * 40) // Float them upwards
                                    }}
                                    exit={{ opacity: 0, scale: 1.5 }}
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                                >
                                    <div className={cn(
                                        "px-4 py-2 bg-black/80 border-2 backdrop-blur-md rounded-lg shadow-2xl flex flex-col items-center gap-1 max-w-[140px]",
                                        isLevel2 ? "border-indigo-500/50 shadow-indigo-500/20" : "border-cyan-500/50 shadow-cyan-500/20"
                                    )}>
                                        <div className="text-[8px] font-mono text-slate-500 uppercase tracking-tighter w-full text-center truncate">{fieldNames[idx]}</div>
                                        <div className={cn(
                                            "font-mono text-sm font-black whitespace-nowrap w-full text-center truncate px-2",
                                            isLevel2 ? "text-indigo-400" : "text-cyan-400"
                                        )}>
                                            {trimmed}
                                        </div>
                                        {/* Particle pulses for activity */}
                                        <motion.div 
                                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className={cn("w-full h-0.5 rounded-full mt-1", isLevel2 ? "bg-indigo-500" : "bg-cyan-500")}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                 </div>

                 {/* HUD Overlays */}
                 <div className="absolute top-8 left-8 right-8 flex justify-between items-start font-mono text-[8px] uppercase tracking-[0.2em]">
                    <div className={cn("transition-colors", simActive ? "text-emerald-400" : "text-slate-500")}>
                        Status: {simActive ? "CRITICAL_POWER" : "Syncing"}
                    </div>
                    <div className="text-indigo-400">Layer: Sector_Alpha</div>
                 </div>

                 <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex justify-between items-end">
                        <div className="space-y-1">
                            <div className="h-1 w-32 bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                    animate={{ width: simActive ? "100%" : (simError ? "10%" : "20%") }}
                                    className={cn(
                                        "h-full transition-colors", 
                                        simActive ? "bg-cyan-500 shadow-[0_0_8px_#22d3ee]" : 
                                        simError ? "bg-red-500" : "bg-slate-700"
                                    )}
                                />
                            </div>
                            <div className="font-mono text-[7px] text-slate-600 uppercase tracking-widest">
                                {isLevel2 ? (simActive ? "TOTAL_ENERGY_OUTPUT: 70" : "ENERGY_CAPACITY_IDLE") : (simActive ? "Output_Maximized" : "Neural_Sync_Established")}
                            </div>
                        </div>
                        <Fingerprint className={cn("w-5 h-5 transition-colors", simActive ? "text-cyan-400" : simError ? "text-red-500" : "text-slate-800")} />
                    </div>
                 </div>
            </div>
        </div>
    </div>
  );
}

