"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Play, RotateCcw, Database, Code2 } from "lucide-react";
import { CareerCelebration } from "@/components/missions/career-celebration";
import { cn } from "@/lib/utils";
import { useI18n } from "@/providers/i18n-provider";

// --- Types ---

export type BlockType = "variable" | "value" | "operator" | "sql-select" | "sql-from" | "sql-table" | "sql-where";

export interface LogicBlock {
  id: string;
  type: BlockType;
  labelKey: string; // Key for translation
  value: string;
  color: string; // tailwind class for bg/gradient
  isLocked?: boolean;
}

interface BlockRunnerProps {
  missionId: string;
  track: "python" | "sql";
  initialBlocks: LogicBlock[];
  onSuccess?: () => void;
}

// --- Component ---

export function BlockRunner({ missionId, track, initialBlocks, onSuccess }: BlockRunnerProps) {
  const { locale } = useI18n();
  const [availableBlocks, setAvailableBlocks] = useState<LogicBlock[]>(initialBlocks);
  const [executionSlot, setExecutionSlot] = useState<LogicBlock[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);  const [showCelebration, setShowCelebration] = useState(false);
  const [aiExplanation, setAiExplanation] = useState("");
  // Responsive check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // --- Actions ---

  const handleBlockTap = (block: LogicBlock) => {
    // Mobile "Tap-to-Queue" or Desktop Click
    // Move from available to execution
    setAvailableBlocks((prev) => prev.filter((b) => b.id !== block.id));
    setExecutionSlot((prev) => [...prev, block]);
  };

  const handleBlockRemove = (block: LogicBlock) => {
    // Move from execution back to available
    setExecutionSlot((prev) => prev.filter((b) => b.id !== block.id));
    setAvailableBlocks((prev) => [...prev, block]);
  };

  const runCode = async () => {
    setIsRunning(true);
    setConsoleOutput(null);
    setFeedback(null);

    // 1. Serialize State for AI
    const payload = {
      missionId,
      language: locale, // 'en', 'pl', 'vi'
      blocks: executionSlot.map(b => ({ type: b.type, value: b.value })),
      track
    };

    // Simulate Network/Processing Delay
    setTimeout(async () => {
      try {
         // Call our upgraded AI endpoint
         const res = await fetch('/api/ai/sprout-tip', {
             method: 'POST',
             headers: {'Content-Type': 'application/json'},
             body: JSON.stringify({ 
                 missionId, 
                 context: JSON.stringify(payload),
                 isEvaluation: true,
                 language: locale 
             })
         });
         
         const data = await res.json();

         if (res.status === 401) {
             setConsoleOutput(">> Error: Unauthorized");
             setFeedback("Please sign in to use Sprout-E.");
             return;
         }

         if (res.status === 429) {
             setConsoleOutput(">> Error: Rate limited");
             const limit = typeof data.limit === "number" ? data.limit : 3;
             setFeedback(`Daily limit reached (${limit}/${limit}). Try again tomorrow!`);
             return;
         }
         
         // Mock Validation (replace with AI response in real logic if needed)
         const isValid = validateLogic(executionSlot, track);
         
         if (isValid) {
             setConsoleOutput(track === 'python' ? ">> Score: 100" : ">> Query Returned: 14 Rows");
             setFeedback(data.tip || "Logic Verified. System Optimal.");
             // Show Celebration
             setAiExplanation(data.tip || "Logic Verified.");
             setShowCelebration(true);
             if (onSuccess) onSuccess();
         } else {
             setConsoleOutput(">> Error: Syntax Invalid");
             setFeedback("System Malfunction. Check logic sequence.");
         }
      } catch {
          setFeedback("Connection to Mainframe lost.");
      } finally {
          setIsRunning(false);
      }
    }, 1500);
  };

  const validateLogic = (blocks: LogicBlock[], track: string): boolean => {
      // Basic hardcoded validation for demo
      if (blocks.length === 0) return false;
      if (track === 'python') {
          // Expect: Variable -> = -> Value
          const types = blocks.map(b => b.type);
          return types.join(',') === 'variable,operator,value'; 
      }
      if (track === 'sql') {
          // Expect: Select -> Name -> From -> Table
          const types = blocks.map(b => b.type);
          return types.includes('sql-select') && types.includes('sql-from');
      }
      return false;
  };

  const resetPlayground = () => {
    setAvailableBlocks(initialBlocks);
    setExecutionSlot([]);
    setConsoleOutput(null);
    setFeedback(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 font-sans">
      
      {/* 1. Execution Rail (Top) */}
      <div className="relative group rounded-3xl bg-slate-950/80 border border-white/10 p-6 shadow-2xl backdrop-blur-xl min-h-[160px] flex flex-col justify-between overflow-hidden">
        {/* Header/Label */}
        <div className="flex items-center justify-between text-slate-400 text-xs font-mono uppercase tracking-widest mb-4">
           <span className="flex items-center gap-2">
               {track === 'python' ? <Code2 className="w-4 h-4 text-indigo-400" /> : <Database className="w-4 h-4 text-emerald-400" />}
               Execution Sequence
           </span>
           <span className={cn("w-2 h-2 rounded-full", isRunning ? "bg-amber-400 animate-pulse" : "bg-slate-600")} />
        </div>

        {/* Drop Zone / Slot Rail */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {executionSlot.length === 0 && (
                <div className="text-slate-600 text-sm italic w-full text-center py-4 border-2 border-dashed border-slate-800 rounded-xl">
                    {isMobile ? "Tap blocks to queue..." : "Drag logic blocks here..."}
                </div>
            )}
            
            <AnimatePresence mode="popLayout">
                {executionSlot.map((block) => (
                    <motion.button
                        layoutId={block.id}
                        key={block.id}
                        onClick={() => handleBlockRemove(block)}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className={cn(
                            "shrink-0 h-14 px-4 rounded-xl flex items-center justify-center font-bold text-sm shadow-lg border border-white/10 relative overflow-hidden group/block",
                            block.color
                        )}
                    >
                        {/* Glass Shine */}
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/block:opacity-100 transition-opacity" />
                        <span className="relative z-10 text-white shadow-black drop-shadow-md">
                            {/* In real app, translate header: t(block.labelKey) */}
                             {block.value || block.labelKey}
                        </span>
                    </motion.button>
                ))}
            </AnimatePresence>
        </div>

        {/* Output Console (Mini) */}
        <AnimatePresence>
            {consoleOutput && (
                <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: "auto", opacity: 1 }}
                    className="mt-4 pt-4 border-t border-white/5 font-mono text-sm"
                >
                    <div className="text-emerald-400">{consoleOutput}</div>
                    {feedback && <div className="text-indigo-300 mt-1 italic text-xs">{feedback}</div>}
                </motion.div>
            )}
        </AnimatePresence>
      </div>

      {/* 2. Parts Depot (Bottom) */}
      <div className="relative">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4 pl-2">
              Logic Components
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <AnimatePresence>
                  {availableBlocks.map((block) => (
                      <motion.button
                          layoutId={block.id}
                          key={block.id}
                          onClick={() => handleBlockTap(block)}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.5 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className={cn(
                              "h-24 rounded-2xl flex flex-col items-center justify-center gap-2 border border-white/5 shadow-xl transition-all relative overflow-hidden group cursor-pointer",
                              "bg-slate-900 hover:bg-slate-800"
                          )}
                      >
                          {/* Colored Indicator Bar */}
                          <div className={cn("absolute top-0 inset-x-0 h-1", block.color)} />
                          
                          {/* Icon/Visual based on type (simplified) */}
                          <div className={cn("w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-white/50 group-hover:text-white transition-colors")}>
                              {block.type === 'variable' && <Database className="w-4 h-4" />}
                              {block.type === 'operator' && <Code2 className="w-4 h-4" />}
                              {block.type === 'value' && <span className="font-mono text-xs">123</span>}
                              {block.type.startsWith('sql') && <Database className="w-4 h-4" />}
                          </div>

                          <span className="text-slate-300 font-medium text-sm group-hover:text-white">
                              {block.value || block.labelKey}
                          </span>
                      </motion.button>
                  ))}
              </AnimatePresence>
          </div>
      </div>

      {/* 3. Action Bar */}
      <div className="flex justify-end gap-4 mt-4">
          <button 
            onClick={resetPlayground}
            className="p-4 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
              <RotateCcw className="w-5 h-5" />
          </button>
          
          <button
            onClick={runCode}
            disabled={isRunning || executionSlot.length === 0}
            className={cn(
                "relative py-4 px-8 rounded-full font-bold text-white shadow-2xl flex items-center gap-3 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden",
                track === 'python' 
                    ? "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20" 
                    : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20"
            )}
          >
              {isRunning ? (
                  <>Running Logic...</>
              ) : (
                  <>
                    <Play className="w-5 h-5 fill-current" />
                    RUN PROGRAM
                  </>
              )}
          </button>
      </div>

      <CareerCelebration 
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        track={track}
        aiExplanation={aiExplanation}
      />
    </div>
  );
}
