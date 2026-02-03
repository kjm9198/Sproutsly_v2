"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { 
  Activity, Terminal, Code, Target, Shield,
  Cpu, Server, Zap, CheckCircle, type LucideIcon
} from "lucide-react";
import { SproutEIcon } from "@/components/game/SproutEIcon";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

// ============================================
// Types & Constants
// ============================================

interface CommandCenterProps {
  levelId: string;
  onLifeLoss: () => void;
}

interface LogMessage {
  id: string;
  text: string;
  type: "info" | "success" | "error" | "system";
  timestamp: string;
}

type Direction = "N" | "E" | "S" | "W";

interface LevelConfig {
  gridWidth: number;
  gridHeight: number;
  start: { x: number; y: number; dir: Direction };
  target: { x: number; y: number };
  hazards: Array<{ x: number; y: number }>;
  stars?: Array<{ x: number; y: number }>;
  allowedCommands: string[];
  starterCode: string;
}

const LEVEL_CONFIGS: Record<string, LevelConfig> = {
  "a-1": {
    gridWidth: 3,
    gridHeight: 3,
    start: { x: 0, y: 1, dir: "E" },
    target: { x: 2, y: 1 },
    hazards: [],
    allowedCommands: ["move_forward"],
    starterCode: `# TODO: Reach the flag\nmove_forward()\n`,
  },
  "a-2": {
    gridWidth: 5,
    gridHeight: 3,
    start: { x: 0, y: 1, dir: "E" },
    target: { x: 4, y: 1 },
    hazards: [],
    stars: [{ x: 3, y: 1 }],
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# TODO: Reach the flag\nmove_forward()\n`,
  },
  "a-3": {
    gridWidth: 3,
    gridHeight: 3,
    start: { x: 0, y: 1, dir: "E" },
    target: { x: 4, y: 0 },
    hazards: [{ x: 2, y: 2 }],
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# TODO: Reach the flag\n`,
  },
  "a-4": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 1, y: 1, dir: "N" }, // Facing UP into a dead end
    target: { x: 3, y: 3 },
    hazards: [
      { x: 1, y: 0 }, // Wall directly in front
      { x: 0, y: 1 }, // Wall to the left
      { x: 2, y: 1 }  // Wall to the right
    ],
    stars: [{ x: 1, y: 3 }],
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# System restricted. U-Turn required.\n# Sprout-E is facing a dead end.\n`,
  },
};

const DEFAULT_LEVEL_CONFIG: LevelConfig = {
  gridWidth: 5,
  gridHeight: 5,
  start: { x: 0, y: 4, dir: "E" },
  target: { x: 4, y: 0 },
  hazards: [],
  allowedCommands: ["move_forward", "turn_right", "turn_left"],
  starterCode: `def main():\n    # TODO: Reach the flag\n    robot.move_forward()\n`,
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function CommandCenter({ levelId, onLifeLoss }: CommandCenterProps) {
  // -- Convex Data --
  const router = useRouter();
  const user = useQuery(api.functions.getCurrentUser);
  const reportFailure = useMutation(api.game.reportFailure);
  const checkIntegrity = useMutation(api.game.checkIntegrity);

  const levelConfig = LEVEL_CONFIGS[levelId] ?? DEFAULT_LEVEL_CONFIG;
  const levelNumber = Number.parseInt(levelId.split("-")[1] || "1", 10) || 1;

  // -- Local State --
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);
  const [robot, setRobot] = useState(levelConfig.start);
  const [collectedStars, setCollectedStars] = useState<number>(0);
  const [code, setCode] = useState(levelConfig.starterCode);
  const [isExecuting, setIsExecuting] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [showShutdown, setShowShutdown] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  const [lastExecution, setLastExecution] = useState<{ moves: number; success: boolean } | null>(null);
  const [ping, setPing] = useState<number>(24);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // -- Dynamic Ping Logic --
  useEffect(() => {
    const measurePing = async () => {
      const start = performance.now();
      try {
        await fetch("/api/ai/sprout-tip", { method: "HEAD" });
        const end = performance.now();
        setPing(Math.round(end - start));
      } catch {
        // Fallback to random realistic ping if fetch fails/blocked
        setPing(20 + Math.floor(Math.random() * 15));
      }
    };
    measurePing();
    const interval = setInterval(measurePing, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setRobot(levelConfig.start);
      setCollectedStars(0);
      setCode(levelConfig.starterCode);
      setShowVictory(false);
    }, 0);
  }, [levelConfig]);

  const insertCommand = (cmd: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    
    // Add newline before command if we're not at the very start
    const prefix = start === 0 ? "" : "\n";
    const fullCmd = `${prefix}${cmd}()`;
    
    const newCode = code.substring(0, start) + fullCmd + code.substring(end);
    
    setCode(newCode);
    
    // Set cursor position after the command
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + fullCmd.length, start + fullCmd.length);
    }, 0);
  };

  // -- Helpers --
  const addLog = useCallback((text: string, type: LogMessage["type"] = "info") => {
    setLogs(prev => [...prev.slice(-30), {
      id: Math.random().toString(36),
      text,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit" })
    }]);
  }, []);

  // -- Check for Star Collection --
  useEffect(() => {
    if (levelConfig.stars) {
      const starIndex = levelConfig.stars.findIndex(s => s.x === robot.x && s.y === robot.y);
      if (starIndex !== -1) {
        // This is a simplified check - in a real game we'd track which specific stars are gone
        // But for now let's just increment if we're on a star tile
        setTimeout(() => {
          setCollectedStars(prev => Math.min(prev + 1, levelConfig.stars?.length || 0));
          addLog("Neural Node Synchronized.", "success");
        }, 0);
      }
    }
  }, [robot.x, robot.y, levelConfig.stars, addLog]);

  // -- Mount Logic (Focus Mode & Integrity Check) --
  useEffect(() => {
    // Check if lives need regenerating
    if (user) {
        checkIntegrity();
    }
  }, [user, checkIntegrity]); 
  
  // Initialize logs on mount (using ref to avoid cascading renders)
  const hasInitialized = useRef(false);
  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      // Schedule log updates for next tick to avoid cascading renders
      queueMicrotask(() => {
        setLogs([
          {
            id: Math.random().toString(36),
            text: "System initialized. Focus Mode active.",
            type: "system",
            timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit" })
          },
          {
            id: Math.random().toString(36),
            text: "Connecting to Neural Interface...",
            type: "info",
            timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit" })
          }
        ]);
      });
      
      const timer = setTimeout(() => {
          addLog("Connection established. Welcome back, Cadet.", "success");
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [addLog]);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleFailAttempt = async () => {
    // Visual Feedback
    setIsShaking(true);
    setIsGlitching(true);
    addLog("CRITICAL SYNC FAILURE: Unit Integrity Compromised", "error");
    
    // Create a promise to wait for the reset animation
    const resetPromise = new Promise(resolve => {
        setTimeout(() => {
            setIsShaking(false);
            setIsGlitching(false);
            setRobot(levelConfig.start); // Reset to start
            addLog("Unit Reset to initial coordinates.", "system");
            resolve(true);
        }, 1200);
    });

    try {
      const result = await reportFailure();
      
      if (!result.success && result.message) {
         addLog(`CRITICAL: ${result.message}`, "error");
      } else {
         addLog(`Lives Remaining: ${result.lives}`, "system");
      }
      
      // If out of lives, trigger shutdown
      if (result.lives === 0) {
          addLog("TOTAL SYSTEM SHUTDOWN.", "error");
          setTimeout(() => setShowShutdown(true), 1200);
      }

    } catch (err) {
      console.error(err);
      addLog("Network Error: Failed to report status.", "error");
    }

    await resetPromise;
  };

  const maxLives = 3;
  const lives = Math.min(user?.gameState?.lives ?? maxLives, maxLives);

  const directionDelta: Record<Direction, { dx: number; dy: number }> = {
    N: { dx: 0, dy: -1 },
    E: { dx: 1, dy: 0 },
    S: { dx: 0, dy: 1 },
    W: { dx: -1, dy: 0 },
  };

  const rotateRight: Record<Direction, Direction> = { N: "E", E: "S", S: "W", W: "N" };
  const rotateLeft: Record<Direction, Direction> = { N: "W", W: "S", S: "E", E: "N" };

  const isHazard = (x: number, y: number) =>
    levelConfig.hazards.some((hazard) => hazard.x === x && hazard.y === y);

  const inBounds = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < levelConfig.gridWidth && y < levelConfig.gridHeight;

  const detectHazardAhead = (state = robot) => {
    const { dx, dy } = directionDelta[state.dir];
    const nx = state.x + dx;
    const ny = state.y + dy;
    return inBounds(nx, ny) && isHazard(nx, ny);
  };

  const runCommand = async (command: string, state: typeof robot) => {
    if (!levelConfig.allowedCommands.includes(command)) {
      addLog(`Protocol Violation: ${command} is not available for this level.`, "error");
      return state;
    }

    if (command === "turn_right") {
      return { ...state, dir: rotateRight[state.dir] };
    }

    if (command === "turn_left") {
      return { ...state, dir: rotateLeft[state.dir] };
    }

    const step = command === "jump" ? 2 : 1;
    if (command === "move_forward" || command === "jump") {
      const { dx, dy } = directionDelta[state.dir];
      const nx = state.x + dx * step;
      const ny = state.y + dy * step;

      if (!inBounds(nx, ny)) {
        addLog("Execution Failed: Out of bounds.", "error");
        await handleFailAttempt();
        return state;
      }

      if (isHazard(nx, ny)) {
        addLog("Execution Failed: Hazard detected.", "error");
        await handleFailAttempt();
        return state;
      }

      return { ...state, x: nx, y: ny };
    }

    return state;
  };

  const handleExecute = async () => {
    if (isExecuting) return;
    setIsExecuting(true);
    addLog("Compiling script...", "system");

    const lines = code.split("\n");
    let state = { ...robot };
    let executed = 0;
    let skipIndent = -1;
    let failedEarly = false;

    for (let i = 0; i < lines.length; i += 1) {
      const rawLine = lines[i];
      const line = rawLine.trim();
      const indent = rawLine.length - rawLine.trimStart().length;

      if (!line || line.startsWith("#")) {
        continue;
      }

      if (skipIndent >= 0) {
        if (indent > skipIndent) {
          if (detectHazardAhead(state)) {
            const command = line.split("(")[0];
            const nextState = await runCommand(command.replace("robot.", ""), state);
            if (nextState.x === state.x && nextState.y === state.y && command.includes("move")) {
                failedEarly = true;
                break;
            }
            state = nextState;
            executed += 1;
            setRobot(state);
            await new Promise(r => setTimeout(r, 600));
          }
          continue;
        }
        skipIndent = -1;
      }

      if (line.startsWith("if detect_hazard")) {
        if (!levelConfig.allowedCommands.includes("detect_hazard")) {
          addLog("Protocol Violation: detect_hazard is not available for this level.", "error");
          failedEarly = true;
          break;
        }
        skipIndent = indent;
        continue;
      }

      if (line.startsWith("for ") || line.startsWith("while ")) {
        addLog("Sandbox Safe: loops are disabled in this level.", "error");
        failedEarly = true;
        break;
      }

      const command = line.split("(")[0];
      const nextState = await runCommand(command.replace("robot.", ""), state);
      
      // If runCommand triggered handleFailAttempt, it returns the same state
      // but we want to stop our local loop here.
      if (nextState === state && (command.includes("move") || command.includes("jump"))) {
          // Check if we hit a boundary or hazard (runCommand already logged it)
          failedEarly = true;
          break;
      }

      state = nextState;
      executed += 1;
      setRobot(state);
      await new Promise(r => setTimeout(r, 600));

      if (executed > 100) {
        addLog("Sandbox Safe: too many commands executed.", "error");
        failedEarly = true;
        break;
      }

      if (state.x === levelConfig.target.x && state.y === levelConfig.target.y) {
        break;
      }
    }

    const success = !failedEarly && state.x === levelConfig.target.x && state.y === levelConfig.target.y;
    setLastExecution({ moves: executed, success });

    if (success) {
      addLog("Mission Complete: Target reached.", "success");
      setTimeout(() => {
          setShowVictory(true);
          setIsExecuting(false);
      }, 800);
    } else {
      if (!failedEarly) {
        addLog("Execution Complete: Target not reached.", "error");
        await handleFailAttempt();
      }
      // handleFailAttempt already handles reset and health
      setIsExecuting(false);
    }
  };

  const gridCells = Array.from({ length: levelConfig.gridWidth * levelConfig.gridHeight }, (_, index) => {
    const x = index % levelConfig.gridWidth;
    const y = Math.floor(index / levelConfig.gridWidth);
    return { x, y, key: `${x}-${y}` };
  });

  return (
    // Game Container (Relative to Dashboard Main Area)
    <div className="relative h-screen w-full bg-[#020617] text-slate-100 font-sans overflow-hidden flex flex-col">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />

      {/* Main Grid Content */}
      <motion.div 
        animate={isShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="flex-1 grid grid-cols-12 w-full overflow-hidden"
      >

        {/* ============================================
            CENTER (Col 1-10): Game Viewport & Workstation
           ============================================ */}
        <div className="col-span-10 flex flex-col bg-[#050b1f] border-r-[0.5px] border-white/10 relative">
            
            {/* TOP: Game Viewport (60% Height) */}
            <div className="h-[60%] relative overflow-hidden border-b-[0.5px] border-white/10 group">
                {/* HUD Overlay */}
                <div className="absolute top-6 left-6 z-10 flex gap-4">
                    <Badge icon={Target} label={`Level ${String(levelNumber).padStart(2, "0")}`} color="text-indigo-400" />
                    <Badge icon={Cpu} label={`Pos: ${robot.x + 1}, ${robot.y + 1}`} color="text-blue-400" />
                </div>

                {/* 2D Grid */}
                <div className="absolute inset-0 flex items-center justify-center bg-[url('/grid.svg')] bg-repeat opacity-100">
                    <div
                      className="relative grid gap-px border-2 border-indigo-500/40 bg-slate-950 shadow-[0_0_50px_rgba(2,6,23,0.8)]"
                      style={{
                        gridTemplateColumns: `repeat(${levelConfig.gridWidth}, minmax(0, 1fr))`,
                        gridTemplateRows: `repeat(${levelConfig.gridHeight}, minmax(0, 1fr))`,
                        width: `${Math.min(levelConfig.gridWidth * 80, 600)}px`,
                        height: `${Math.min(levelConfig.gridHeight * 80, 450)}px`,
                      }}
                    >
                      {gridCells.map((cell) => {
                        const isRobot = cell.x === robot.x && cell.y === robot.y;
                        const isTarget = cell.x === levelConfig.target.x && cell.y === levelConfig.target.y;
                        const hazard = isHazard(cell.x, cell.y);

                        return (
                          <div
                            key={cell.key}
                            className="relative border border-indigo-500/30 bg-[#081131]/90 flex items-center justify-center"
                          >
                            {isTarget && (
                              <div className="relative flex items-center justify-center w-8 h-8 bg-emerald-500/20 rounded-full border border-emerald-500/80 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                                <div className="sonar-pulse" />
                                <div className="sonar-pulse [animation-delay:0.5s]" />
                                <Target className="text-emerald-400 z-10" size={16} />
                              </div>
                            )}

                            {/* Neural Node (Star) on Grid */}
                            {!isRobot && levelConfig.stars?.some(s => s.x === cell.x && s.y === cell.y) && (
                                <motion.div 
                                  animate={{ scale: [1, 1.2, 1], rotate: [45, 225, 405] }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                  className="w-4 h-4 border border-blue-400 bg-blue-500/20 flex items-center justify-center shadow-[0_0_10px_rgba(96,165,250,0.5)]"
                                >
                                   <div className="w-1.5 h-1.5 bg-blue-400 blur-[1px]" />
                                </motion.div>
                            )}

                            {hazard && (
                              <div className="w-5 h-5 rounded-full bg-red-500/80 shadow-[0_0_15px_rgba(239,68,68,0.7)]" />
                            )}
                            {isRobot && (
                              <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className={`transition-all duration-300 ease-out z-20 ${isGlitching ? 'bot-glitch' : ''}`}
                              >
                                <div className="p-1 drop-shadow-[0_0_8px_rgba(99,102,241,0.8)]">
                                  <SproutEIcon size="sm" direction={robot.dir} />
                                </div>
                              </motion.div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                </div>

                {/* Victory Overlay */}
                <AnimatePresence>
                    {showVictory && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-6"
                        >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="max-w-5xl w-full bg-[#0a0f20]/95 border-2 border-indigo-500/40 p-12 md:p-24 text-center shadow-[0_0_100px_rgba(79,70,229,0.3)] relative overflow-hidden rounded-lg backdrop-blur-xl"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-emerald-500 via-blue-500 to-indigo-600" />
                            
                            {/* Decorative Background Elements */}
                            <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full" />
                            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full" />

                            <div className="mb-12 flex justify-center">
                                <motion.div 
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    className="p-10 bg-emerald-500/10 rounded-full border-2 border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)]"
                                >
                                    <CheckCircle className="w-24 h-24 text-emerald-400" />
                                </motion.div>
                            </div>

                            <h2 className="text-6xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white leading-none">
                                Mission Success
                            </h2>
                            <p className="text-slate-400 text-xl md:text-2xl mb-16 max-w-2xl mx-auto leading-relaxed font-light">
                                All sectors stabilized. Neural synchronization at <span className="text-emerald-400 font-bold">100% efficiency</span>. 
                                Data nodes successfully integrated into core memory.
                            </p>
                            
                            <div className="mb-16">
                                <div className="flex items-center justify-center gap-4 mb-10">
                                    <div className="h-px w-20 bg-slate-800" />
                                    <p className="text-xs uppercase tracking-[0.4em] text-indigo-400 font-bold">Neural Nodes Secured</p>
                                    <div className="h-px w-20 bg-slate-800" />
                                </div>
                                <div className="flex justify-center gap-6 md:gap-12">
                                    {[1, 2, 3].map(i => {
                                        const earned = levelId === "a-1" ? true : (levelConfig.stars ? collectedStars >= i : true);
                                        return (
                                            <div key={i} className="relative group">
                                                <div className={`w-28 h-28 md:w-36 md:h-36 rotate-45 border-2 flex items-center justify-center transition-all duration-1000 ${earned ? 'border-blue-400 bg-blue-500/20 shadow-[0_0_40px_rgba(96,165,250,0.3)]' : 'border-white/5 bg-black/40'}`}>
                                                    <div className={`w-12 h-12 md:w-16 md:h-16 -rotate-45 ${earned ? 'bg-blue-400 shadow-[0_0_50px_rgba(96,165,250,0.8)]' : 'bg-slate-800'}`} />
                                                </div>
                                                {earned && (
                                                    <motion.div 
                                                        initial={{ opacity: 0, scale: 0 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.5 + i * 0.15 }}
                                                        className="absolute -top-3 -right-3 bg-emerald-500 rounded-full p-2 z-10 shadow-lg"
                                                    >
                                                        <Zap className="w-5 h-5 text-white" />
                                                    </motion.div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8 max-w-xl mx-auto">
                                <button 
                                    onClick={() => {
                                        setRobot(levelConfig.start);
                                        setCollectedStars(0);
                                        setShowVictory(false);
                                        addLog("Simulation Reset. Systems ready.", "system");
                                    }}
                                    className="group relative py-6 px-10 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-black uppercase tracking-[0.3em] text-[12px] transition-all rounded-sm flex items-center justify-center gap-3 overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-white/5 -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                                    <span>Try Again</span>
                                </button>
                                <button 
                                    onClick={() => {
                                        const nextNum = Number.parseInt(levelId.split("-")[1]) + 1;
                                        const nextId = `${levelId.split("-")[0]}-${nextNum}`;
                                        setShowVictory(false);
                                        router.push(`/game-hub/${nextId}`);
                                    }}
                                    className="py-6 px-10 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-[0.3em] text-[12px] shadow-[0_0_40px_rgba(79,70,229,0.4)] transition-all rounded-sm flex items-center justify-center gap-3 active:scale-95"
                                >
                                    <span>Next Mission</span>
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
                </AnimatePresence>

                {/* Shutdown Overlay */}
                <AnimatePresence>
                    {showShutdown && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-60 flex items-center justify-center bg-red-950/90 backdrop-blur-md p-6"
                        >
                            <motion.div 
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                className="max-w-md w-full bg-black border-2 border-red-500 p-10 text-center shadow-[0_0_100px_rgba(239,68,68,0.5)]"
                            >
                                <div className="mb-6 flex justify-center">
                                    <Activity className="w-16 h-16 text-red-500 animate-pulse" />
                                </div>

                                <h2 className="text-3xl font-black uppercase tracking-[0.2em] mb-4 text-red-500">System Shutdown</h2>
                                <p className="text-red-400/80 text-sm font-mono mb-10 leading-relaxed">
                                    CRITICAL INTEGRITY FAILURE. ALL NEURAL LINKS SEVERED. UNIT REBOOT REQUIRED.
                                </p>
                                
                                <button 
                                    onClick={() => {
                                        setShowShutdown(false);
                                        // Reset state and call onLifeLoss or just checkIntegrity
                                        onLifeLoss(); 
                                    }}
                                    className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-[0.3em] text-xs transition-all shadow-[0_0_30px_rgba(239,68,68,0.4)]"
                                >
                                    Initiate Reboot
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* BOTTOM: Workstation (40% Height) */}
            <div className="h-[40%] flex">
                 {/* Code Editor */}
                <div className="flex-1 bg-[#0a0f20] flex flex-col border-r-[0.5px] border-white/10">
                     <div className="flex items-center justify-between px-6 py-2 bg-white/5 border-b-[0.5px] border-white/10">
                        <div className="flex items-center gap-2">
                             <Code className="w-4 h-4 text-emerald-400" />
                             <span className="text-xs font-mono text-slate-400">script_v1.py</span>
                        </div>
                     </div>
                      <div className="flex-1 p-6 font-mono text-xs md:text-sm text-indigo-100/90 leading-relaxed overflow-y-auto">
                        <textarea
                          ref={textareaRef}
                          value={code}
                          onChange={(event) => setCode(event.target.value)}
                          spellCheck={false}
                          disabled={isExecuting || showShutdown || showVictory}
                          className="w-full h-full bg-transparent outline-none resize-none disabled:opacity-50"
                        />
                      </div>
                </div>
                
                {/* Terminal Area - Reduced Width */}
                <div className="w-1/3 bg-black/40 backdrop-blur-md flex flex-col">
                    <div className="flex items-center px-4 py-2 border-b-[0.5px] border-white/10 bg-white/5">
                        <Terminal className="w-3 h-3 text-slate-500 mr-2" />
                        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">System Output</span>
                    </div>
                    <div className="flex-1 p-4 font-mono text-[10px] space-y-1 overflow-y-auto custom-scrollbar">
                        {logs.map((log) => (
                            <div key={log.id} className={`flex gap-2 ${
                                log.type === 'error' ? 'text-red-400' : 
                                log.type === 'success' ? 'text-emerald-400' : 
                                log.type === 'system' ? 'text-yellow-400' : 'text-slate-500'
                            }`}>
                                <span className="opacity-40">[{log.timestamp}]</span>
                                <span>{log.text}</span>
                            </div>
                        ))}
                        <div ref={logsEndRef} />
                    </div>
                </div>
            </div>
        </div>

        {/* ============================================
            RIGHT SIDEBAR (Col 11-12): Health & Activity
           ============================================ */}
        <div className="col-span-2 bg-black/40 backdrop-blur-xl border-l-[0.5px] border-white/10 flex flex-col p-6 gap-6">
            
            {/* Neural Sync Heartbeat */}
            <div className="bg-white/5 border-[0.5px] border-white/10 rounded-sm p-4 relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Neural Sync</span>
                    <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
                </div>
                <div className="h-10 flex items-center justify-center gap-1">
                    {[1,2,3,4,5,6].map((i) => (
                        <motion.div 
                           key={i}
                           animate={{ height: [10, 24, 10] }}
                           transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                           className="w-1 bg-indigo-500 rounded-full"
                        />
                    ))}
                </div>
                <div className="mt-2 text-center text-xs font-mono text-indigo-300">ONLINE_STABLE</div>
            </div>

            {/* Health (Lives) */}
            <div className="space-y-3">
                 <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Health</div>
                 <div className="flex justify-between px-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="relative">
                        <Shield 
                          className={`w-8 h-8 transition-all duration-500 ${lives >= i ? 'text-indigo-500 fill-indigo-500/10' : 'text-slate-800 fill-transparent'}`} 
                          strokeWidth={1.5}
                        />
                        {lives >= i && <div className="absolute inset-0 bg-indigo-500/20 blur-md rounded-full" />}
                      </div>
                    ))}
                 </div>
            </div>

            {/* Neural Nodes (Stars) */}
            <div className="space-y-3">
                 <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Neural Nodes</div>
                 <div className="flex justify-between px-1">
                    {[1, 2, 3].map(i => {
                      const earned = levelId === "a-1" ? lastExecution?.success && i <= 3 : collectedStars >= i;
                      return (
                        <div key={i} className="relative group scale-75">
                          <div className={`w-8 h-8 rotate-45 border transition-all duration-500 flex items-center justify-center ${earned ? 'border-blue-400 bg-blue-900/40 shadow-[0_0_10px_rgba(96,165,250,0.4)]' : 'border-slate-800 bg-transparent'}`}>
                             <div className={`w-3 h-3 -rotate-45 ${earned ? 'bg-blue-400' : 'bg-slate-800'}`} />
                          </div>
                        </div>
                      );
                    })}
                 </div>
            </div>

            {/* Recent Activity Feed */}
            <div className="flex-1 bg-white/5 border-[0.5px] border-white/10 rounded-sm relative overflow-hidden flex flex-col">
                 <div className="p-3 bg-white/5 border-b-[0.5px] border-white/10">
                     <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Fleet Activity</span>
                 </div>
                 <div className="flex-1 p-3 space-y-3 overflow-hidden">
                     {levelConfig.allowedCommands.map((command) => (
                       <button
                         key={command}
                         onClick={() => insertCommand(command)}
                         disabled={isExecuting || showShutdown || showVictory}
                         className="w-full text-left transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                       >
                         <ActivityItem user="Command" action={`${command}()`} time="ADD" />
                       </button>
                     ))}
                 </div>
                 
                 {/* Action Buttons Area */}
                 <div className="p-3 bg-white/5 border-t-[0.5px] border-white/10 space-y-3 z-20">
                    <button 
                        onClick={handleFailAttempt} 
                        disabled={isExecuting || showShutdown || showVictory}
                        className="w-full py-3 bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-400 transition-all font-bold uppercase tracking-widest text-[10px] border border-red-500/30 rounded-sm disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        Emergency Reset
                    </button>
                    <button 
                        onClick={handleExecute} 
                        disabled={isExecuting || showShutdown || showVictory}
                        className="w-full py-4 bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all font-bold uppercase tracking-widest text-[11px] border border-indigo-400/50 rounded-sm disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        {isExecuting ? 'Executing...' : 'Execute Protocol'}
                    </button>
                 </div>

                 {/* Scanline overlay */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-size-[100%_2px,3px_100%]" />
            </div>

        </div>

      </motion.div>

      {/* ============================================
          FOOTER: System Ticker
         ============================================ */}
      <div className="h-8 bg-[#020617] border-t-[0.5px] border-white/10 flex items-center px-4 gap-8 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
          <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>System Online</span>
          </div>
          <div className="flex items-center gap-2">
               <Server className="w-3 h-3" />
               <span>{typeof window !== 'undefined' ? (window.location.hostname === 'localhost' ? 'LOCAL_NODE' : 'REMOTE_NODE') : 'SEARCHING'}</span>
          </div>
          <div className="flex items-center gap-2">
               <Cpu className="w-3 h-3" />
               <span>Latency: {ping}ms</span>
          </div>
          <div className="flex-1 text-right text-indigo-500/50">
               SPROUTSLY_OS v2.4.0 // BUILD 2026.01.14
          </div>
      </div>

    </div>
  );
}

// ============================================
// SUB-COMPONENTS
// ============================================

interface BadgeProps {
  icon: LucideIcon;
  label: string;
  color: string;
}

function Badge({ icon: Icon, label, color }: BadgeProps) {
    return (
        <div className="flex items-center gap-2 px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-sm">
            <Icon className={`w-3 h-3 ${color}`} />
            <span className={`text-[10px] font-bold tracking-wide uppercase ${color}`}>{label}</span>
        </div>
    )
}

interface ActivityItemProps {
  user: string;
  action: string;
  time: string;
}

function ActivityItem({ user, action, time }: ActivityItemProps) {
    return (
        <div className="flex flex-col gap-0.5 border-b border-white/5 pb-2 last:border-0">
            <div className="flex justify-between items-center text-xs text-indigo-300">
                <span>{user}</span>
                <span className="text-[9px] text-slate-600">{time}</span>
            </div>
            <span className="text-[10px] text-slate-500">{action}</span>
        </div>
    )
}
