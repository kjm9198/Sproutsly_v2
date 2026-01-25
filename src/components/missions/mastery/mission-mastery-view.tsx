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
  Brain,
  MoveRight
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
  
  // Replay logic
  const userData = user as any; // Temporary bypass for standard user hook issues
  const isReplay = userData?.completedMissions?.includes(mission.id);

  // Persistence of stage changes
  useEffect(() => {
    localStorage.setItem(progressKey, JSON.stringify({ stage }));
  }, [stage, progressKey]);

  const registryId = (mission.registryId || mission.id).toLowerCase();
  const registryData = (MISSION_REGISTRY as MissionLevel[]).find((m) => m.id.toLowerCase() === registryId) as MissionLevel;
  const mastery = registryData?.mastery;

  const handleStageComplete = (currentStage: MasteryStage) => {
    if (currentStage === "discovery") setStage("logic");
    else if (currentStage === "logic") setStage("project");
    else if (currentStage === "project") {
        localStorage.removeItem(progressKey);
        if (!isReplay) {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        }
        onComplete();
    }
  };

  const handleReset = () => {
    if (window.confirm("Restart simulation? progress will be reset.")) {
        localStorage.removeItem(progressKey);
        setStage("discovery");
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
        <main className="flex-grow flex flex-col w-full h-full max-w-7xl mx-auto p-6 lg:p-10 z-10 relative">
            {/* HUD Header */}
            <header className="shrink-0 h-20 mb-8 flex items-center justify-between border-b border-white/10 pb-8">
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
                     <div className="flex items-center gap-1 bg-slate-900 border border-white/10 p-1">
                        <StageTab active={stage === "discovery"} completed={stage !== "discovery"} icon={BookOpen} label="Discovery" />
                        <StageTab active={stage === "logic"} completed={stage === "project"} icon={Puzzle} label="Logic Lab" />
                        <StageTab active={stage === "project"} completed={false} icon={Code2} label="Project" />
                    </div>
                    <button onClick={handleReset} title="Reset Protocol" className="w-10 h-10 bg-slate-900 border border-white/10 flex items-center justify-center hover:text-red-400 transition-all">
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>
            </header>

            {/* Core Viewport - SQUARED & PADDED */}
            <div className="flex-1 rounded-none border border-white/10 bg-black/40 backdrop-blur-3xl relative overflow-hidden flex flex-col shadow-2xl">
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

            <div className="flex-1 flex items-center justify-center p-12 lg:p-24 relative overflow-hidden">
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
                                </motion.div>
                            ) : (
                                <div className="aspect-square bg-slate-900/50 border border-white/5 rounded-full flex items-center justify-center relative">
                                    <Brain className="w-32 h-32 text-indigo-500/20" />
                                </div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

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
                        if (step < steps.length - 1) setStep(s => s + 1);
                        else onNext();
                    }}
                    className="group flex items-center gap-6 px-12 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-xs hover:bg-indigo-400 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                >
                    {step === steps.length - 1 ? "Start Logic Lab" : "Continue Protocol"}
                    <MoveRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
            </div>
        </div>
    );
}

function LogicLabStage({ content, onNext, locale }: { content: MissionLevel; onNext: (data: any) => void; locale: string }) {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [assemblySlots, setAssemblySlots] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const quiz = content.mastery?.quiz;
  const steps = quiz?.steps || [];
  const currentStepData = steps[activeStep];

  if (!currentStepData) return null;

  const handleVerify = () => {
    if (!selectedOption || isCorrect) return;
    if (selectedOption === currentStepData.correctAnswer) {
      setIsCorrect(true);
      if (activeStep < steps.length - 1) {
        setTimeout(() => {
          setIsCorrect(null);
          setSelectedOption(null);
          setActiveStep(prev => prev + 1);
        }, 800);
      } else {
        setTimeout(() => onNext({ verified: true }), 1500);
      }
    } else {
      setIsCorrect(false);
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
        if (activeStep < steps.length - 1) {
          setTimeout(() => { setIsCorrect(null); setAssemblySlots([]); setActiveStep(prev => prev + 1); }, 1200);
        } else {
          setTimeout(() => onNext({ verified: true }), 2000);
        }
      } else {
        setIsCorrect(false);
        setError("Sequence integrity failed.");
        setTimeout(() => { setAssemblySlots([]); setIsCorrect(null); setError(null); }, 1500);
      }
    }
  };

  return (
    <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="w-full max-w-2xl relative z-10">
            <div className="flex justify-between mb-16 gap-3">
                {steps.map((_, i) => (
                    <div key={i} className="flex-1">
                        <div className={cn("h-1 rounded-full transition-all duration-700", i <= activeStep ? "bg-indigo-500 shadow-[0_0_15px_#6366f1]" : "bg-white/10")} />
                        <div className={cn("text-[9px] font-mono mt-2 tracking-widest uppercase font-bold", i <= activeStep ? "text-indigo-400" : "text-slate-600")}>GATE_0{i + 1}</div>
                    </div>
                ))}
            </div>

            <div className="space-y-10">
                <h2 className="text-4xl font-bold text-white tracking-tight italic uppercase">
                    {currentStepData.question[locale as keyof typeof currentStepData.question] || currentStepData.question["en"]}
                </h2>

                {currentStepData.type === "assembly" ? (
                    <div className="space-y-12">
                        <div className="flex gap-4 justify-center">
                            {(currentStepData.parts || []).map((_, i) => (
                                <div key={i} className={cn("w-40 h-24 border-2 border-dashed rounded-2xl flex items-center justify-center bg-slate-900 font-mono text-xl", assemblySlots[i] ? "border-indigo-500 text-indigo-400" : "border-white/10 text-slate-700")}>
                                    {assemblySlots[i] || "---"}
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-4 justify-center">
                            {(currentStepData.pool || []).map(part => (
                                <button key={part} onClick={() => handleAssemblyClick(part)} className={cn("px-8 py-5 rounded-xl font-mono text-lg border-2", assemblySlots.includes(part) ? "bg-indigo-600 border-indigo-400 text-white" : "bg-slate-900 border-white/10 text-slate-400")}>
                                    {part}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {(currentStepData.options || []).map(option => (
                            <button key={option} onClick={() => setSelectedOption(option)} className={cn("p-6 border-2 text-left font-mono text-xl uppercase italic", selectedOption === option ? "bg-indigo-500 border-indigo-400 text-white shadow-xl" : "bg-white/5 border-white/5 text-slate-400 hover:text-white")}>
                                {option}
                            </button>
                        ))}
                        <button onClick={handleVerify} disabled={!selectedOption || isCorrect === true} className="mt-8 w-full py-6 bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-indigo-400 disabled:opacity-50">
                            {isCorrect ? "VERIFIED" : "Execute Calibration"}
                        </button>
                    </div>
                )}
                {error && <div className="text-red-500 font-mono text-center text-xs uppercase tracking-widest animate-pulse">{error}</div>}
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

function ProjectStage({ content: project, onFinish, locale }: { content: NonNullable<MissionLevel['mastery']>['project']; onFinish: () => void; locale: string }) {
  const expectedLines = project?.expectedCode?.split('\n') || [];
  const fields = expectedLines.map(line => {
    const [varName] = line.split(' = ');
    return { varName: varName?.trim() || "" };
  });

  const [inputs, setInputs] = useState<string[]>(() => fields.map(() => ""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkMoralCode = (input: string) => {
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

  const handleSubmit = () => {
    for (const input of inputs) {
      if (!input.trim()) {
        setError("DATA_EMPTY: All neural links must be established.");
        return;
      }
      if (!checkMoralCode(input)) {
        setError("SAFETY_PROTOCOL: Input violates the Moral Code. Injection Aborted.");
        return;
      }
    }
    const allShielded = inputs.every(val => /^['"].*?['"]$/.test(val.trim()));
    if (!allShielded) {
      setError("SYNTAX_ERROR: Strings must be wrapped in 'quotes' for injection.");
      return;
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

  const getLiveInfo = (index: number) => {
    const val = (inputs[index] || "").trim();
    const hasQuotes = /^['"].*?['"]$/.test(val);
    const extracted = val.match(/^['"](.*?)['"]$/)?.[1] || "---";
    return { val: extracted, hasQuotes, raw: val };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-full bg-black overflow-hidden">
        <div className="p-16 flex flex-col justify-center border-r border-white/5 bg-black relative">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-emerald-500 font-mono text-[10px] tracking-[0.6em] mb-4 uppercase font-black">
                        <Terminal className="w-4 h-4" /> Identity_Injection_Protocol
                    </div>
                    <h1 className="text-2xl font-black text-white italic uppercase leading-none tracking-tighter">
                        {project?.requirement?.[locale as keyof typeof project.requirement] || project?.requirement?.["en"] || "Initialize Identity"}
                    </h1>
                </div>
                <div className="space-y-4">
                    {fields.map((field, i) => (
                        <div key={i} className="bg-slate-900/40 p-8 border border-white/10 flex items-center gap-6 group hover:border-indigo-500/50 transition-colors">
                             <div className="font-mono text-2xl text-indigo-400 italic shrink-0">{field.varName} =</div>
                             <input 
                                className="flex-1 bg-transparent font-mono text-2xl text-white outline-none placeholder:text-white/5" 
                                value={inputs[i]} 
                                onChange={e => {
                                    const next = [...inputs]; 
                                    next[i] = e.target.value; 
                                    setInputs(next); 
                                    setError(null);
                                }} 
                                placeholder="'...'"
                             />
                        </div>
                    ))}
                </div>
                <div className="space-y-4">
                    <AnimatePresence>
                        {error && (
                            <motion.div 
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
                    {!isSubmitting && <div className="text-center text-[7px] text-slate-700 font-mono uppercase tracking-[0.5em]">Strings must be literal primitives wrapped in quotes</div>}
                    
                    <div className="flex justify-center">
                        <AIHelperButton missionUrl={project?.missionId || "mission-error"} onHintReceived={() => {}} />
                    </div>
                </div>
        </div>
        <div className="hidden lg:flex flex-col items-center justify-center bg-[#020617] p-16 relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.05),transparent)] pointer-events-none" />
            <div className="w-full max-w-sm space-y-10 relative z-10">
                {fields.map((field, i) => {
                    const info = getLiveInfo(i);
                    return (
                        <div key={i} className="bg-white/[0.02] border border-white/5 p-12 flex flex-col gap-4 relative overflow-hidden group">
                            <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-indigo-400">{field.varName.replace('_', ' ')}</span>
                            <div className={cn("text-6xl font-black italic uppercase tracking-tighter transition-all duration-1000", info.val !== "---" ? "text-white" : "text-white/5")}>
                                {info.val}
                            </div>
                            <div className={cn("absolute bottom-0 left-0 h-1 bg-indigo-500 transition-all duration-1000", info.val !== "---" ? "w-full" : "w-0")} />
                        </div>
                    );
                })}
            </div>
        </div>
    </div>
  );
}

