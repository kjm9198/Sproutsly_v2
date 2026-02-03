"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Activity, Terminal, Code, Target, Shield,
  Cpu, Server, Zap, CheckCircle, Lock, type LucideIcon
} from "lucide-react";
import { SproutEIcon } from "@/components/game/SproutEIcon";
import { HazardBlock, SleekPhaseBlade, PassableWall } from "./GameEntities";
import { cn } from "@/lib/utils";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

// ============================================
// Types & Constants
// ============================================

interface CommandCenterProps {
  levelId: string;
  onExit?: () => void;
  onLifeLoss?: () => void;
}

interface LogMessage {
  id: string;
  text: string;
  type: "info" | "success" | "error" | "system";
  timestamp: string;
}

type Direction = "N" | "E" | "S" | "W";

export interface LevelConfig {
  gridWidth: number;
  gridHeight: number;
  start: { x: number; y: number; dir: Direction };
  target: { x: number; y: number };
  hazards: Array<{ x: number; y: number }>;
  walls?: Array<{ x: number; y: number }>;
  stars?: Array<{ x: number; y: number }>;
  boss?: { x: number; y: number };
  sword?: { x: number; y: number };
  optimalMoves?: number;
  allowedCommands: string[];
  starterCode: string;
}

export const LEVEL_CONFIGS: Record<string, LevelConfig> = {
  "a-1": {
    gridWidth: 3,
    gridHeight: 3,
    start: { x: 0, y: 1, dir: "E" },
    target: { x: 2, y: 1 },
    hazards: [],
    stars: [{ x: 1, y: 1 }],
    optimalMoves: 2,
    allowedCommands: ["move_forward"],
    starterCode: `# MISSION: INITIAL UPLINK\n# OBJECTIVE: Deploy Sprout-E unit. Move forward to sync with the Neural Node and reach the central target.\n\nmove_forward()\nmove_forward()\n`,
  },
  "a-2": {
    gridWidth: 5,
    gridHeight: 3,
    start: { x: 0, y: 1, dir: "E" },
    target: { x: 4, y: 1 },
    hazards: [],
    stars: [{ x: 2, y: 1 }],
    optimalMoves: 4,
    allowedCommands: ["move_forward"],
    starterCode: `# MISSION: LINEAR TRAJECTORY\n# OBJECTIVE: Target detected at long range. Maintain linear momentum to secure the node and reach the uplink terminal.\n\nmove_forward()\n`,
  },
  "a-3": {
    gridWidth: 3,
    gridHeight: 3,
    start: { x: 0, y: 0, dir: "E" },
    target: { x: 2, y: 2 },
    hazards: [],
    stars: [{ x: 2, y: 0 }],
    optimalMoves: 5,
    allowedCommands: ["move_forward", "turn_right"],
    starterCode: `# MISSION: DIRECTIONAL SHIFT\n# OBJECTIVE: Use turn_right() to execute a 90-degree vector shift after Node synchronization. Exit via the target node.\n\nmove_forward()\nmove_forward()\n`,
  },
  "a-4": {
    gridWidth: 4,
    gridHeight: 4,
    start: { x: 0, y: 0, dir: "E" },
    target: { x: 3, y: 3 },
    hazards: [],
    stars: [{ x: 2, y: 2 }],
    optimalMoves: 8,
    allowedCommands: ["move_forward", "turn_left", "turn_right"],
    starterCode: `# MISSION: AXIS COORDINATION\n# OBJECTIVE: Navigate the multi-axis grid. Precision turns (turn_left/right) are required for full synchronization.\n`,
  },
  "a-5": {
    gridWidth: 4,
    gridHeight: 4,
    start: { x: 0, y: 3, dir: "E" },
    target: { x: 0, y: 0 },
    hazards: [
      { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 2 },
      { x: 2, y: 1 }, { x: 0, y: 2 }, 
    ],
    stars: [{ x: 3, y: 1 }],
    optimalMoves: 11,
    allowedCommands: ["move_forward", "turn_left", "turn_right"],
    starterCode: `# MISSION: FIREWALL BREACH\n# OBJECTIVE: Danger! Red sectors are corrupted hazard zones. Move around the firewall to extract node data safely.\n`,
  },
  "a-6": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 0, y: 0, dir: "S" },
    target: { x: 4, y: 4 },
    hazards: [
      { x: 0, y: 2 }, { x: 1, y: 2 }, 
      { x: 3, y: 2 }, { x: 4, y: 2 },
    ],
    stars: [{ x: 2, y: 4 }],
    optimalMoves: 11,
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# MISSION: CHOKEPOINT EXTRACTION\n# OBJECTIVE: A single pathway exists through the corrupted data wall. Locate the gap and thread the needle.\n`,
  },
  "a-7": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 4, y: 4, dir: "N" },
    target: { x: 0, y: 0 },
    hazards: [
      { x: 0, y: 2 }, { x: 1, y: 2 }, 
      { x: 3, y: 2 }, { x: 4, y: 2 },
    ],
    stars: [{ x: 2, y: 4 }],
    optimalMoves: 13,
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# MISSION: REVERSE VECTORS\n# OBJECTIVE: Exit point detected at the origin. Execute reverse navigation through the hazard gap to reach the target.\n`,
  },
  "a-8": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 0, y: 0, dir: "E" },
    target: { x: 3, y: 0 },
    hazards: [{ x: 2, y: 2 }, { x: 2, y: 1 }, 
      { x: 3, y: 3 },],
    stars: [{ x: 3, y: 2 }],
    optimalMoves: 10,
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# MISSION: CORRUPTION BYPASS\n# OBJECTIVE: Dense server corruption detected. Reroute Sprout-E via the western sectors to secure the Neural Node.\n`,
  },
  "a-9": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 0, y: 4, dir: "S" },
    target: { x: 0, y: 0 },
    hazards: [{ x: 1, y: 4 }, { x: 1, y: 3 }, 
      ],
    stars: [{ x: 4, y: 0 }],
    optimalMoves: 15,
    allowedCommands: ["move_forward", "turn_right", "turn_left"],
    starterCode: `# MISSION: BOUNDARY PROTOCOL\n# OBJECTIVE: High-security sector detected. Follow the grid perimeter to bypass interior hazards and extract data.\n`,
  },
  
  "a-10": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 4, y: 2, dir: "N" },
    target: { x: 1, y: 1 },
    hazards: [{ x: 1, y: 0 }, { x: 0, y: 1 },{ x: 1, y: 2 },{ x: 3, y: 3 } 
      ],
    boss: { x: 2, y: 1 },
    sword: { x: 0, y: 2 },
    stars: [{ x: 2, y: 3 }],
    optimalMoves: 20,
    allowedCommands: ["move_forward", "turn_left", "turn_right", "fight"],
    starterCode: `# MISSION: ELIMINATE SPOUT-E\n# OBJECTIVE: Boss Detected! Retrieve the white Logic Blade first, then use fight() to neutralize the corrupted unit.\n`,
  },
  "b-1": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 4, y: 0, dir: "S" },
    target: { x: 2, y: 3 },
    hazards: [{ x: 0, y: 1 }, { x: 4, y: 1 }, 
      { x: 2, y: 2 }, { x: 1, y: 3 },],
    stars: [{ x: 0, y: 3 }],
    optimalMoves: 12,
    allowedCommands: ["move_forward", "turn_right", "turn_left",],
    starterCode: `# MISSION: BINARY OVERLOAD\n# OBJECTIVE: Grid intensity increasing. Maneuver through the dense hazard field to complete Node extraction.\n`,
  },
  "b-2": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 4, y: 4, dir: "W" },
    target: { x: 4, y: 1 },
    hazards: [{ x: 1, y: 4 }, { x: 2, y: 3 }, 
      { x: 3, y: 0 }, { x: 2, y: 1 },],
    stars: [{ x: 2, y: 0 }],
    optimalMoves: 14,
    allowedCommands: ["move_forward", "turn_right", "turn_left",],
    starterCode: `# MISSION: ENCRYPTED VECTORS\n# OBJECTIVE: Identify the hidden pathway through corrupted sectors. Synchronization requires precise movement code.\n`,
  },
  "b-3": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 2, y: 0, dir: "S" },
    target: { x: 1, y: 1 },
    hazards: [{ x: 1, y: 0 }, { x: 2, y: 1 }, 
      { x: 4, y: 2 }, { x: 2, y: 3 },],
    stars: [{ x: 4, y: 3 }],
    optimalMoves: 13,
    allowedCommands: ["move_forward", "turn_right", "turn_left",],
    starterCode: `# MISSION: MULTI-NODE SYNC\n# OBJECTIVE: Secondary node detected. Capture the Neural Node before returning to the primary uplink target.\n`,
  },
  "b-4": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 0, y: 0, dir: "E" },
    target: { x: 2, y: 4 },
    hazards: [{ x: 2, y: 0 }, { x: 4, y: 0 }, 
      { x: 1, y: 2 }, { x: 3, y: 4 },{ x: 3, y: 1 },{ x: 4, y: 2 },{ x: 0, y: 4 },{ x: 2, y: 3 },],
    stars: [{ x: 4, y: 4 }],
    optimalMoves: 16,
    allowedCommands: ["move_forward", "turn_right", "turn_left",],
    starterCode: `# MISSION: CIRCUIT SATURATION\n# OBJECTIVE: Maximum hazard density. Every move must be calculated to prevent Sprout-E integrity failure.\n`,
  },
  "b-5": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 0, y: 4, dir: "N" },
    target: { x: 0, y: 0 },
    hazards: [],
    walls: [
      { x: 0, y: 3 }, { x: 1, y: 3 }, { x: 2, y: 3 }, 
      { x: 2, y: 2 }, { x: 2, y: 1 }, { x: 2, y: 0 }
    ],
    stars: [{ x: 3, y: 1 }],
    optimalMoves: 13,
    allowedCommands: ["move_forward", "turn_right", "turn_left", "jump"],
    starterCode: `# MISSION: FIREWALL LEAP\n# OBJECTIVE: New Protocol: jump(). Use jump() to clear the firewall barriers and extract the Node from the Forbidden Sector.\n`,
  },
  "b-6": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 4, y: 0, dir: "W" },
    target: { x: 4, y: 4 },
    hazards: [],
    walls: [{ x: 1, y: 1 }, { x: 1, y: 0 }, 
      { x: 1, y: 2 },{ x: 1, y: 3 }, { x: 1, y: 4 }, 
      { x: 3, y: 0 },{ x: 3, y: 1 }, { x: 3, y: 2 }, 
      { x: 3, y: 3 },{ x: 3, y: 4 }],
    stars: [{ x: 0, y: 2 }],
    optimalMoves: 11,
    allowedCommands: ["move_forward", "turn_right", "turn_left","jump"],
    starterCode: `# MISSION: VERTICAL BARRIERS\n# OBJECTIVE: High-security walls detected. Rapid jumps are required to navigate this gated sector efficiently.\n`,
  },
  "b-7": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 2, y: 0, dir: "S" },
    target: { x: 0, y: 4 },
    hazards: [{ x: 2, y: 1 }, { x: 2, y: 2 }, 
      { x: 2, y: 3 },{ x: 2, y: 4 },{ x: 0, y: 3 },{ x: 4, y: 3 }],
    walls: [{ x: 1, y: 2 }, { x: 3, y: 2 }],
    stars: [{ x: 4, y: 4 }],
    optimalMoves: 15,
    allowedCommands: ["move_forward", "turn_right", "turn_left","jump"],
    starterCode: `# MISSION: HYBRID KINETICS\n# OBJECTIVE: Combine jumping and precision turns to extract data nodes within the optimal move limit.\n`,
  },
  "b-8": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 0, y: 2, dir: "E" },
    target: { x: 1, y: 0 },
    hazards: [{ x: 0, y: 0 }, { x: 1, y: 1 }, 
      { x: 2, y: 3 },{ x: 2, y: 1 },{ x: 0, y: 3 },{ x: 4, y: 3 }, { x: 3, y: 1 }],
    walls: [{ x: 1, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 1 }],
    stars: [{ x: 4, y: 4 }],
    optimalMoves: 16,
    allowedCommands: ["move_forward", "turn_right", "turn_left","jump"],
    starterCode: `# MISSION: MOMENTUM SHIFT\n# OBJECTIVE: Strategic jumping detected. Use the secure walls as leverage to reach the Node in the southern sector.\n`,
  },
  "b-9": {
    gridWidth: 5,
    gridHeight: 5,
    start: { x: 0, y: 0, dir: "S" },
    target: { x: 4, y: 4 },
    hazards: [ 
      { x: 2, y: 2 },{ x: 3, y: 1 },{ x: 0, y: 4 }, { x: 4, y: 0 }, { x: 3, y: 4 },],
    walls: [{ x: 0, y: 1 }, { x: 1, y: 0 }, { x: 1, y: 3 },],
    stars: [{ x: 4, y: 1 }],
    optimalMoves: 14,
    allowedCommands: ["move_forward", "turn_right", "turn_left","jump"],
    starterCode: `# MISSION: CORE OVERRIDE\n# OBJECTIVE: Final approach to the core. Override the hazard sequence. Node extraction is Priority One.\n`,
  },
  "b-10": {
    gridWidth: 6,
    gridHeight: 6,
    start: { x: 5, y: 0, dir: "S" },
    target: { x: 3, y: 2 },
    hazards: [{ x:2, y: 1 }, { x: 0, y: 1 },{ x: 1, y: 3 },{ x: 2, y: 2 },{ x:2, y: 3 }, { x: 3, y: 1 },{ x: 4, y: 1 },{ x: 4, y: 2 },{ x:4, y: 3 }, { x: 1, y: 4 },{ x: 4, y: 4 },{ x: 5, y: 5 }  
      ],
    walls: [{ x: 4, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 3 }, { x: 1, y: 5 },{ x: 3, y: 4 },{ x: 5, y: 2 }],
    boss: { x: 3, y: 3 },
    sword: { x: 0, y: 0 },
    stars: [{ x: 5, y: 4 }],
    optimalMoves: 22,
    allowedCommands: ["move_forward", "turn_left", "turn_right", "fight", "jump"],
    starterCode: `# MISSION: THE ULTIMATE EXPLOIT\n# OBJECTIVE: Final Boss Sector. Secure the Logic Blade, eliminate the leader, and reach the core target.\n`,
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

export default function CommandCenter({ levelId, onExit, onLifeLoss }: CommandCenterProps) {
  // -- Convex Data --
  const router = useRouter();
  const user = useQuery(api.functions.getCurrentUser);
  const reportFailure = useMutation(api.game.reportFailure);
  const checkIntegrity = useMutation(api.game.checkIntegrity);
  const restoreIntegrity = useMutation(api.game.restoreIntegrity);
  const saveProgress = useMutation(api.functions.saveGameLevelProgress);

  const [simulatedLives, setSimulatedLives] = useState<number | null>(null);

  const levelConfig = LEVEL_CONFIGS[levelId] ?? DEFAULT_LEVEL_CONFIG;
  const levelNumber = Number.parseInt(levelId.split("-")[1] || "1", 10) || 1;

  // -- Local State --
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);
  const [robot, setRobot] = useState(levelConfig.start);
  const [collectedStarIndices, setCollectedStarIndices] = useState<number[]>([]);
  const [code, setCode] = useState(levelConfig.starterCode);
  const [isExecuting, setIsExecuting] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [showShutdown, setShowShutdown] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  const [hasSword, setHasSword] = useState(false);
  const [bossDefeated, setBossDefeated] = useState(false);
  const [isBossHit, setIsBossHit] = useState(false);
  const [isScreenShaking, setIsScreenShaking] = useState(false);
  const [isRecordMode, setIsRecordMode] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [isOptimalRun, setIsOptimalRun] = useState(false);
  const [ping, setPing] = useState<number>(24);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // -- Helpers --
  const addLog = useCallback((text: string, type: LogMessage["type"] = "info") => {
    setLogs(prev => [...prev.slice(-30), {
      id: Math.random().toString(36),
      text,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit" })
    }]);
  }, []);

  // -- Initialization: Reset health on join --
  useEffect(() => {
    const initLevel = async () => {
      try {
        await restoreIntegrity();
        setSimulatedLives(3);
        addLog("SYSTEM_JOIN: Integrity restored to 100%. Ready for deployment.", "system");
      } catch (err) {
        console.error("Failed to restore integrity on join:", err);
      }
    };
    initLevel();
  }, [restoreIntegrity, addLog]);

  // -- Full Level Restart Logic --
  const handleFullRestart = useCallback(async () => {
    setRobot(levelConfig.start);
    setCollectedStarIndices([]);
    setHasSword(false);
    setBossDefeated(false);
    setIsExecuting(false);
    setShowVictory(false);
    setShowShutdown(false);
    setCode(levelConfig.starterCode);
    setLogs([]);
    setSimulatedLives(null); // Reset visual override on full restart
    addLog("LEVEL RESTARTED: All systems and code protocols reset to default.", "system");
    
    // Attempt to restore lives if cooldown is over
    try {
      await checkIntegrity();
    } catch (err) {
      console.error("Integrity check failed:", err);
    }
  }, [levelConfig, addLog, checkIntegrity]);

  // -- Record Mode (Ctrl+R) --
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "r") {
        e.preventDefault();
        setIsRecordMode((prev) => !prev);
        addLog(`System: Record Mode ${!isRecordMode ? "ENABLED" : "DISABLED"}`, "info");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRecordMode, addLog]);

  // -- Dynamic Ping Logic --
  useEffect(() => {
    // Removed automatic pinging to prevent overhead and 405 errors.
    // Ping is now static or could be measured on demand.
    setPing(24);
  }, []);

  // Refactor to avoid cascading renders
  useEffect(() => {
    const initializeState = () => {
      setRobot(levelConfig.start);
      setCollectedStarIndices([]);
      setHasSword(false);
      setBossDefeated(false);
      setCode(levelConfig.starterCode);
      setShowVictory(false);
    };

    initializeState();
  }, [levelId, levelConfig]);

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

  // -- Check for Star Collection --
  useEffect(() => {
    if (levelConfig.stars) {
      const starIndex = levelConfig.stars.findIndex(
        (s) => s.x === robot.x && s.y === robot.y
      );
      if (starIndex !== -1 && !collectedStarIndices.includes(starIndex)) {
        setTimeout(() => {
          setCollectedStarIndices(prev => [...prev, starIndex]);
          addLog("Neural Node Synchronized.", "success");
        }, 0);
      }
    }
  }, [robot.x, robot.y, levelConfig.stars, collectedStarIndices, addLog]);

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
            setCollectedStarIndices([]); // Reset stars on fail
            setHasSword(false); // Reset sword on fail
            setBossDefeated(false); // Reset boss on fail
            addLog("Unit Reset to initial coordinates. Progress reset.", "system");
            resolve(true);
        }, 1200);
    });

    try {
      const result = await reportFailure();
      
      if (!result.success && result.message) {
         addLog(`CRITICAL: ${result.message}`, "error");
      } else {
         const previousLives = simulatedLives !== null
           ? simulatedLives
           : Math.min(user?.gameState?.lives ?? 3, 3);
        addLog(`HEALTH STATUS: Integrity at ${result.lives}/3. Syncing progress...`, "system");
        if (result.lives < previousLives) {
          onLifeLoss?.();
        }
        setSimulatedLives(result.lives);
      }
      
      // If out of lives, trigger shutdown and redirect to preview
      if (result.lives === 0) {
          addLog("UNIT DESTROYED. RETURNING TO LEVEL PREVIEW...", "error");
          setIsGlitching(true);
          setTimeout(() => {
              setShowShutdown(true);
              // Bring user to the level preview after a short delay
              setTimeout(() => {
                  if (onExit) {
                    onExit();
                  } else {
                    router.push(`/game-hub/${levelId}`);
                  }
              }, 4000);
          }, 1200);
      }

    } catch (err) {
      console.error(err);
      addLog("Network Error: Failed to report status.", "error");
    }

    await resetPromise;
  };

  const maxLives = 3;
  const actualLives = Math.min(user?.gameState?.lives ?? maxLives, maxLives);
  const lives = simulatedLives !== null ? simulatedLives : actualLives;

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

  const isWall = (x: number, y: number) =>
    levelConfig.walls?.some((wall) => wall.x === x && wall.y === y) ?? false;

  const inBounds = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < levelConfig.gridWidth && y < levelConfig.gridHeight;

  const detectHazardAhead = (state = robot) => {
    const { dx, dy } = directionDelta[state.dir];
    const nx = state.x + dx;
    const ny = state.y + dy;
    return inBounds(nx, ny) && isHazard(nx, ny);
  };

  const runCommand = async (
    command: string, 
    state: typeof robot, 
    simContext: { hasSword: boolean; bossDefeated: boolean }
  ) => {
    if (!levelConfig.allowedCommands.includes(command)) {
      addLog(`Protocol Violation: ${command} is not available for this level.`, "error");
      return { state, context: simContext };
    }

    if (command === "turn_right") {
      return { state: { ...state, dir: rotateRight[state.dir] }, context: simContext };
    }

    if (command === "turn_left") {
      return { state: { ...state, dir: rotateLeft[state.dir] }, context: simContext };
    }

    if (command === "move_forward") {
      const { dx, dy } = directionDelta[state.dir];
      const nx = state.x + dx;
      const ny = state.y + dy;

      if (!inBounds(nx, ny)) {
        addLog("Execution Failed: Out of bounds.", "error");
        await handleFailAttempt();
        return { state, context: simContext };
      }

      if (isHazard(nx, ny)) {
        addLog("Execution Failed: Hazard detected.", "error");
        await handleFailAttempt();
        return { state, context: simContext };
      }

      if (isWall(nx, ny)) {
        addLog("Execution Failed: Wall collision detected.", "error");
        await handleFailAttempt();
        return { state, context: simContext };
      }

      // Sword Collection
      let nextHasSword = simContext.hasSword;
      if (levelConfig.sword && nx === levelConfig.sword.x && ny === levelConfig.sword.y && !simContext.hasSword) {
        nextHasSword = true;
        setHasSword(true);
        addLog("LOGIC BLADE ACQUIRED! You can now engage the boss.", "success");
      }

      // Boss Adjacency Check (Combat Protocol)
      if (levelConfig.boss && !simContext.bossDefeated) {
        const dist = Math.abs(nx - levelConfig.boss.x) + Math.abs(ny - levelConfig.boss.y);
        if (dist <= 1 && !nextHasSword) {
          addLog("CRITICAL: Approached Boss without Logic Blade!", "error");
          await handleFailAttempt();
          return { state, context: simContext };
        }
      }

      return { state: { ...state, x: nx, y: ny }, context: { ...simContext, hasSword: nextHasSword } };
    }

    if (command === "jump") {
      const { dx, dy } = directionDelta[state.dir];
      const midX = state.x + dx;
      const midY = state.y + dy;
      
      const hasWallToJump = inBounds(midX, midY) && isWall(midX, midY);

      if (hasWallToJump) {
        // ACTUAL JUMP LOGIC (2 Steps) - Only works if jumping OVER a wall
        const nx = state.x + dx * 2;
        const ny = state.y + dy * 2;

        if (!inBounds(nx, ny)) {
          addLog("Jump Failed: Target out of bounds.", "error");
          await handleFailAttempt();
          return { state, context: simContext };
        }

        if (isHazard(nx, ny)) {
          addLog("Jump Failed: Landing on hazard.", "error");
          await handleFailAttempt();
          return { state, context: simContext };
        }

        if (isWall(nx, ny)) {
          addLog("Jump Failed: Landing on wall.", "error");
          await handleFailAttempt();
          return { state, context: simContext };
        }

        // Trigger Visual Effect for Jump
        setIsJumping(true);
        addLog("Executing Orbital Jump over wall...", "info");
        setTimeout(() => setIsJumping(false), 600);

        // Check for Sword/Boss at landing spot
        let nextHasSword = simContext.hasSword;
        if (levelConfig.sword && nx === levelConfig.sword.x && ny === levelConfig.sword.y && !simContext.hasSword) {
          nextHasSword = true;
          setHasSword(true);
          addLog("LOGIC BLADE ACQUIRED! You can now engage the boss.", "success");
        }

        if (levelConfig.boss && !simContext.bossDefeated) {
          const dist = Math.abs(nx - levelConfig.boss.x) + Math.abs(ny - levelConfig.boss.y);
          if (dist <= 1 && !nextHasSword) {
            addLog("CRITICAL: Jumped near Boss without Logic Blade!", "error");
            await handleFailAttempt();
            return { state, context: simContext };
          }
        }

        return { state: { ...state, x: nx, y: ny }, context: { ...simContext, hasSword: nextHasSword } };
      } else {
        // NO WALL: JUMP TRUNCATED TO MOVE_FORWARD (1 Step)
        // This prevents jumping over hazards unless a wall is providing leverage
        addLog("System Warning: No wall detected. jump() downgraded to move_forward().", "info");
        const nx = state.x + dx;
        const ny = state.y + dy;

        if (!inBounds(nx, ny)) {
          addLog("Execution Failed: Out of bounds.", "error");
          await handleFailAttempt();
          return { state, context: simContext };
        }

        if (isHazard(nx, ny)) {
          addLog("Execution Failed: Cannot jump over hazards without wall leverage.", "error");
          await handleFailAttempt();
          return { state, context: simContext };
        }

        if (isWall(nx, ny)) {
          addLog("Execution Failed: Wall collision detected.", "error");
          await handleFailAttempt();
          return { state, context: simContext };
        }

        let nextHasSword = simContext.hasSword;
        if (levelConfig.sword && nx === levelConfig.sword.x && ny === levelConfig.sword.y && !simContext.hasSword) {
          nextHasSword = true;
          setHasSword(true);
          addLog("LOGIC BLADE ACQUIRED!", "success");
        }

        if (levelConfig.boss && !simContext.bossDefeated) {
          const dist = Math.abs(nx - levelConfig.boss.x) + Math.abs(ny - levelConfig.boss.y);
          if (dist <= 1 && !nextHasSword) {
            addLog("CRITICAL: Approached Boss without Logic Blade!", "error");
            await handleFailAttempt();
            return { state, context: simContext };
          }
        }

        return { state: { ...state, x: nx, y: ny }, context: { ...simContext, hasSword: nextHasSword } };
      }
    }

    if (command === "fight") {
      if (!levelConfig.boss) {
        addLog("Error: No targets to fight.", "info");
        return { state, context: simContext };
      }
      if (!simContext.hasSword) {
        addLog("Error: fight() requires the Logic Blade.", "error");
        return { state, context: simContext };
      }
      const dist = Math.abs(state.x - levelConfig.boss.x) + Math.abs(state.y - levelConfig.boss.y);
      if (dist <= 1) {
        // Trigger Visual Effects
        setIsBossHit(true);
        setIsScreenShaking(true);
        setTimeout(() => setIsBossHit(false), 400);
        setTimeout(() => setIsScreenShaking(false), 400);

        setBossDefeated(true);
        addLog("TARGET NEUTRALIZED: Evil Sprout-E defeated.", "success");
        
        // Wait for death animation to complete
        await new Promise(resolve => setTimeout(resolve, 800));
        
        return { state, context: { ...simContext, bossDefeated: true } };
      } else {
        addLog("Error: No targets in range.", "info");
        return { state, context: simContext };
      }
    }

    return { state, context: simContext };
  };

  const handleExecute = async () => {
    if (isExecuting) return;
    setIsExecuting(true);
    addLog("Compiling script...", "system");

    const lines = code.split("\n");
    let state = { ...robot };
    let simContext = { hasSword, bossDefeated };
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
            const { state: nextState, context: nextContext } = await runCommand(command.replace("robot.", ""), state, simContext);
            if (nextState.x === state.x && nextState.y === state.y && command.includes("move")) {
                failedEarly = true;
                break;
            }
            state = nextState;
            simContext = nextContext;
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
      const { state: nextState, context: nextContext } = await runCommand(command.replace("robot.", ""), state, simContext);
      
      // If runCommand triggered handleFailAttempt, it returns the same state
      // but we want to stop our local loop here.
      if (nextState === state && (command.includes("move") || command.includes("jump"))) {
          // Check if we hit a boundary or hazard (runCommand already logged it)
          failedEarly = true;
          break;
      }

      state = nextState;
      simContext = nextContext;
      executed += 1;
      setRobot(state);
      await new Promise(r => setTimeout(r, 600));

      if (executed > 100) {
        addLog("Sandbox Safe: too many commands executed.", "error");
        failedEarly = true;
        break;
      }

      if (state.x === levelConfig.target.x && state.y === levelConfig.target.y) {
        // Only stop early if there's no boss to fight or the boss is already defeated
        if (!levelConfig.boss || simContext.bossDefeated) {
          break;
        }
      }
    }

    setTimeout(() => {
        const atTarget = state.x === levelConfig.target.x && state.y === levelConfig.target.y;
        const bossRequirementMet = !levelConfig.boss || simContext.bossDefeated;
        const success = atTarget && bossRequirementMet;

        if (success) {
          addLog("Mission Complete: Target reached.", "success");
          
          // Mastery Calculation
          const collectedAll = (levelConfig.stars?.length || 0) > 0 
            ? collectedStarIndices.length === levelConfig.stars!.length 
            : true;
          const executableLines = lines.filter(l => l.trim() && !l.trim().startsWith("#"));
          const fitsOptimalMoves = levelConfig.optimalMoves 
            ? executableLines.length <= levelConfig.optimalMoves 
            : true;
          
          // Node 3 requirement: All nodes collected + Optimal move count
          const isOptimal = fitsOptimalMoves && collectedAll;
          
          setIsOptimalRun(isOptimal);

          // Save progress to Convex
          try {
            const saveProgressAsync = async () => {
              await saveProgress({
                gameId: "basic-movement", // Current unit key
                levelId: levelId,
                stars: (atTarget ? 1 : 0) + (collectedAll ? 1 : 0) + (isOptimal ? 1 : 0),
                moves: executableLines.length,
                isOptimal: isOptimal,
                xpEarned: 50 + (collectedStarIndices.length * 10) + (isOptimal ? 50 : 0),
              });
            };
            saveProgressAsync();
          } catch (err) {
            console.error("Failed to save progress:", err);
          }

          setShowVictory(true);
        } else {
          if (!failedEarly) {
             if (atTarget && !bossRequirementMet) {
                addLog("Mission Failed: Target reached but Boss still active.", "error");
             } else {
                addLog("Execution Complete: Target not reached.", "error");
             }
             handleFailAttempt();
          }
        }
        setIsExecuting(false);
    }, 800);
  };

  const gridCells = Array.from({ length: levelConfig.gridWidth * levelConfig.gridHeight }, (_, index) => {
    const x = index % levelConfig.gridWidth;
    const y = Math.floor(index / levelConfig.gridWidth);
    return { x, y, key: `${x}-${y}` };
  });

  return (
    // Game Container (Relative to Dashboard Main Area)
    <div className={`relative h-screen w-full bg-[#020617] text-slate-100 font-sans overflow-hidden flex flex-col ${isRecordMode ? "record-mode-active" : ""}`}>
      
      {/* Main Grid Content */}
      <motion.div 
        animate={isShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={`flex-1 grid grid-cols-12 w-full overflow-hidden ${isRecordMode ? "flex items-center justify-center p-20" : ""}`}
      >

        {/* ============================================
            CENTER (Col 1-10): Game Viewport & Workstation
           ============================================ */}
        <div className={`${isRecordMode ? "w-full h-full border-2 border-indigo-500/20 shadow-2xl rounded-2xl overflow-hidden scale-110" : "col-span-10"} flex flex-col bg-[#050b1f] border-r-[0.5px] border-white/10 relative transition-all duration-700 min-h-0`}>
            
            {/* TOP: Game Viewport (60% Height) */}
            <div className={`${isRecordMode ? "h-full" : "h-[60%]"} relative overflow-hidden border-b-[0.5px] border-white/10 group transition-all duration-700 shrink-0`}>
                {/* HUD Overlay */}
                {!isRecordMode && (
                    <div className="absolute top-6 left-6 z-10 flex gap-4">
                        <Badge icon={Target} label={`Level ${String(levelNumber).padStart(2, "0")}`} color="text-indigo-400" />
                        <Badge icon={Cpu} label={`Pos: ${robot.x + 1}, ${robot.y + 1}`} color="text-blue-400" />
                    </div>
                )}

                {/* 2D Grid */}
                <div className={`absolute inset-0 flex items-center justify-center ${isScreenShaking ? 'screen-shake-heavy' : ''}`}>
                    <div
                      className="relative grid gap-px border-2 border-indigo-500/40 bg-slate-950 shadow-[0_0_50px_rgba(2,6,23,0.8)]"
                      style={{
                        gridTemplateColumns: `repeat(${levelConfig.gridWidth}, minmax(0, 1fr))`,
                        gridTemplateRows: `repeat(${levelConfig.gridHeight}, minmax(0, 1fr))`,
                        width: `${Math.min(levelConfig.gridWidth * 80, 600)}px`,
                        height: `${Math.min(levelConfig.gridHeight * 80, 450)}px`,
                      }}
                    >
                      {/* Separate Layer for the Robot (Absolute positioning for smooth movement) */}
                      <motion.div
                        initial={false}
                        animate={{ 
                          left: `${(robot.x / levelConfig.gridWidth) * 100}%`,
                          top: `${(robot.y / levelConfig.gridHeight) * 100}%`,
                          width: `${100 / levelConfig.gridWidth}%`,
                          height: `${100 / levelConfig.gridHeight}%`,
                        }}
                        transition={{ 
                          // Movement transition
                          left: { type: "spring", stiffness: 100, damping: 20 },
                          top: { type: "spring", stiffness: 100, damping: 20 },
                        }}
                        className="absolute z-30 flex items-center justify-center pointer-events-none"
                      >
                         <motion.div
                                animate={isJumping ? { 
                                  y: [0, -60, 0], // Higher arc for viability
                                  scale: [1, 1.6, 1], // More pronounced squash/stretch
                                  rotate: [0, 15, -15, 0],
                                } : { 
                                  y: [0, -4, 0],
                                  scale: 1,
                                  rotate: 0,
                                }}
                                transition={isJumping ? {
                                  duration: 0.6,
                                  times: [0, 0.4, 1],
                                  ease: "easeInOut",
                                  scale: { duration: 0.6 },
                                  rotate: { duration: 0.6 }
                                } : {
                                  y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                                }}
                                className={`z-20 ${isGlitching ? 'bot-glitch' : ''}`}
                          >
                            <div className="p-1 drop-shadow-[0_0_15px_rgba(99,102,241,1)]">
                              <SproutEIcon size="sm" direction={robot.dir} hasSword={hasSword} />
                            </div>
                          </motion.div>
                      </motion.div>

                      {gridCells.map((cell) => {
                          const isRobot = cell.x === robot.x && cell.y === robot.y;
                          const isTarget = cell.x === levelConfig.target.x && cell.y === levelConfig.target.y;
                          const hazard = isHazard(cell.x, cell.y);
                          const wall = isWall(cell.x, cell.y);
                          const isBoss = levelConfig.boss?.x === cell.x && levelConfig.boss?.y === cell.y;
                          const isSword = levelConfig.sword?.x === cell.x && levelConfig.sword?.y === cell.y;

                          const starIdx = levelConfig.stars?.findIndex((s, idx) => 
                            s.x === cell.x && s.y === cell.y && !collectedStarIndices.includes(idx)
                          );
                          const hasStar = starIdx !== undefined && starIdx !== -1;

                          return (
                            <div
                              key={cell.key}
                              className={`
                                relative flex items-center justify-center rounded-xl border border-white/5 transition-colors duration-500
                                ${wall ? 'bg-[#1e293b]/80 border-indigo-500/30' : 'bg-[#0f172a]/60'}
                              `}
                            >
                              {/* Wall Entities */}
                              {wall && (
                                <PassableWall size="full" className="rounded-xl" />
                              )}

                              {isTarget && (
                                <div className="relative flex items-center justify-center w-full h-full">
                                  {levelConfig.boss && !bossDefeated ? (
                                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 rounded-xl">
                                       <Lock className="text-red-500/40" size={24} />
                                    </div>
                                  ) : (
                                    <div className="relative flex items-center justify-center">
                                      <div className="w-8 h-8 rounded-full border-2 border-emerald-500/40" />
                                      <div className="absolute w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_15px_#10b981]" />
                                      <div className="sonar-pulse bg-emerald-500/30 absolute inset-0 rounded-full scale-[2]" />
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Boss Rendering */}
                              {isBoss && (
                                <AnimatePresence>
                                  {!bossDefeated && (
                                    <motion.div 
                                      className="sprout-e-boss z-20 filter hue-rotate-[140deg] saturate-[2] drop-shadow-[0_0_15px_red]"
                                      initial={{ opacity: 0, scale: 0.5 }}
                                      animate={{ 
                                        opacity: 1, 
                                        scale: 1.1,
                                        x: isBossHit ? [0, -10, 10, -10, 10, 0] : 0 
                                      }}
                                      exit={{ 
                                        scale: [1, 1.5, 0],
                                        rotate: [0, 10, -10, 45],
                                        filter: ["grayscale(1) sepia(1) hue-rotate(-50deg) saturate(15) brightness(1)", "brightness(5)", "brightness(0)"],
                                        opacity: 0,
                                        transition: { duration: 0.8, ease: "anticipate" }
                                      }}
                                    >
                                       <SproutEIcon size="sm" direction="S" />
                                       <div className="boss-aura" />
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              )}

                              {/* Sword Rendering */}
                              {isSword && !hasSword && (
                                <motion.div 
                                  animate={{ y: [0, -5, 0] }}
                                  transition={{ duration: 2, repeat: Infinity }}
                                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                                >
                                  <SleekPhaseBlade size="sm" active={true} />
                                </motion.div>
                              )}

                              {/* Neural Node (Star) on Grid */}
                              {hasStar && (
                                <motion.div 
                                  animate={{ scale: [1, 1.2, 1], rotate: [45, 225, 405] }}
                                  transition={{ duration: 3, repeat: Infinity }}
                                  className="w-5 h-5 border-2 border-sky-400 rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.3)]"
                                >
                                   <div className="w-1.5 h-1.5 bg-sky-400 blur-[1px]" />
                                </motion.div>
                              )}

                              {hazard && (
                                <HazardBlock size="full" className="rounded-xl" />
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
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 via-blue-500 to-indigo-600" />
                            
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
                                    <p className="text-xs uppercase tracking-[0.4em] text-indigo-400 font-bold">Neural Node Secured</p>
                                    <div className="h-px w-20 bg-slate-800" />
                                </div>
                                <div className="flex justify-center gap-6 md:gap-12">
                                    {[1, 2, 3].map(i => {
                                        let earned = false;
                                        const collectedAll = (levelConfig.stars?.length || 0) > 0 
                                            ? collectedStarIndices.length === levelConfig.stars!.length 
                                            : true;
                                        
                                        if (i === 1) earned = true; // Node 1: Completion (Automatic if victory screen is visible)
                                        if (i === 2) earned = collectedAll; // Node 2: Data Node Collected
                                        if (i === 3) earned = collectedAll && isOptimalRun; // Node 3: Data Node + Optimal Moves

                                        return (
                                            <div key={i} className="relative group">
                                                <div className={`w-28 h-28 md:w-36 md:h-36 rotate-45 border-2 flex items-center justify-center transition-all duration-1000 ${earned ? 'border-indigo-400 bg-indigo-500/20 shadow-[0_0_40px_rgba(99,102,241,0.3)]' : 'border-white/5 bg-black/40'}`}>
                                                    <div className={`w-12 h-12 md:w-16 md:h-16 -rotate-45 transition-all duration-1000 ${earned ? 'bg-indigo-400 shadow-[0_0_50px_rgba(99,102,241,0.8)]' : 'bg-slate-800'}`} />
                                                </div>
                                                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-max text-xs uppercase tracking-[0.2em] text-slate-400 font-black opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {i === 1 ? "Mission Sync" : i === 2 ? "Data Retrieval" : "Maximum Efficiency"}
                                                </div>
                                                {earned && (
                                                    <motion.div 
                                                        initial={{ opacity: 0, scale: 0 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        transition={{ delay: 0.5 + i * 0.15 }}
                                                        className="absolute -top-3 -right-3 bg-indigo-500 rounded-full p-2.5 z-10 shadow-lg shadow-indigo-500/50"
                                                    >
                                                        <Zap className="w-6 h-6 text-white" />
                                                    </motion.div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                                <button 
                                    onClick={handleFullRestart}
                                    className="group relative py-8 px-12 bg-white/5 border-2 border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-black uppercase tracking-[0.4em] text-sm transition-all rounded-sm flex items-center justify-center gap-4 overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                                    <span>Try Again</span>
                                </button>
                                <button 
                                    onClick={() => {
                                        const parts = levelId.split("-");
                                        const sectorKey = parts[0];
                                        const nextNum = Number.parseInt(parts[1]) + 1;
                                        
                                        let nextId = "";
                                        if (nextNum > 20) {
                                            // Go to next sector
                                            const sectorIndex = ["a", "b", "c", "d", "e", "f"].indexOf(sectorKey);
                                            if (sectorIndex !== -1 && sectorIndex < 5) {
                                                const nextSectorKey = ["a", "b", "c", "d", "e", "f"][sectorIndex + 1];
                                                nextId = `${nextSectorKey}-1`;
                                            } else {
                                                // End of all sectors, go back to hub
                                                nextId = "";
                                            }
                                        } else {
                                            nextId = `${sectorKey}-${nextNum}`;
                                        }

                                        setShowVictory(false);
                                        if (nextId) {
                                            if (onExit) onExit();
                                            router.push(`/game-hub/${nextId}`);
                                        } else {
                                            router.push('/game-hub');
                                        }
                                    }}
                                    className="py-8 px-12 bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-[0.4em] text-sm shadow-[0_0_50px_rgba(79,70,229,0.5)] transition-all rounded-sm flex items-center justify-center gap-4 active:scale-95"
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
                            className="absolute inset-0 z-[60] flex items-center justify-center bg-red-950/90 backdrop-blur-md p-6"
                        >
                            <motion.div 
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                className="max-w-xl w-full bg-black border-2 border-red-500 p-16 text-center shadow-[0_0_150px_rgba(239,68,68,0.6)]"
                            >
                                <div className="mb-8 flex justify-center">
                                    <Activity className="w-20 h-20 text-red-500 animate-pulse" />
                                </div>

                                <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-[0.3em] mb-6 text-red-500">Unit Compromised</h2>
                                <p className="text-red-400/80 text-base font-mono mb-12 leading-relaxed">
                                    CRITICAL INTEGRITY FAILURE. RETURNING TO PREVIEW FOR SYSTEM RECOVERY...
                                </p>
                                
                                <div className="w-full h-1 bg-red-900 mb-8 overflow-hidden">
                                    <motion.div 
                                        initial={{ width: "100%" }}
                                        animate={{ width: "0%" }}
                                        transition={{ duration: 4, ease: "linear" }}
                                        className="h-full bg-red-500"
                                    />
                                </div>

                                <button 
                                    onClick={() => onExit ? onExit() : router.push(`/game-hub/${levelId}`)}
                                    className="w-full py-6 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-[0.4em] text-sm transition-all shadow-[0_0_40px_rgba(239,68,68,0.5)] border-2 border-red-400/50"
                                >
                                    Return to Preview Now
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* BOTTOM: Workstation (40% Height) */}
            {!isRecordMode && (
              <div className="h-[40%] flex min-h-0 overflow-hidden">
                   {/* Code Editor */}
                  <div className="flex-1 bg-[#0a0f20] flex flex-col border-r-[0.5px] border-white/10 min-h-0">
                       <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b-[0.5px] border-white/10 shrink-0">
                          <div className="flex items-center gap-3">
                               <Code className="w-5 h-5 text-emerald-400" />
                               <span className="text-sm font-mono font-black text-slate-400 tracking-widest">NEURAL_SCRIPT.PY</span>
                          </div>
                          <div className="flex gap-1.5">
                              <div className="w-2 h-2 rounded-full bg-red-500/50" />
                              <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                              <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                          </div>
                       </div>
                        <div className="flex-1 p-8 font-mono text-sm md:text-base text-indigo-100/90 leading-relaxed overflow-y-auto min-h-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                          <textarea
                            ref={textareaRef}
                            value={code}
                            onChange={(event) => setCode(event.target.value)}
                            spellCheck={false}
                            disabled={isExecuting || showShutdown || showVictory}
                            className="w-full h-full bg-transparent outline-none resize-none disabled:opacity-50 caret-indigo-400"
                          />
                        </div>
                  </div>
                  
                  {/* Terminal Area - Reduced Width */}
                  <div className="w-1/3 bg-black/40 backdrop-blur-md flex flex-col min-h-0">
                      <div className="flex items-center px-6 py-3 border-b-[0.5px] border-white/10 bg-white/5 shrink-0">
                          <Terminal className="w-4 h-4 text-slate-500 mr-2" />
                          <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-black">System Output</span>
                      </div>
                      <div className="flex-1 p-6 font-mono text-xs space-y-2 overflow-y-auto custom-scrollbar min-h-0">
                          {logs.map((log) => (
                              <div key={log.id} className={`flex gap-3 ${
                                  log.type === 'error' ? 'text-red-400' : 
                                  log.type === 'success' ? 'text-emerald-400' : 
                                  log.type === 'system' ? 'text-yellow-400' : 'text-slate-400'
                              }`}>
                                  <span className="opacity-40 font-bold">[{log.timestamp}]</span>
                                  <span className="font-medium tracking-tight whitespace-pre-wrap">{log.text}</span>
                              </div>
                          ))}
                          <div ref={logsEndRef} />
                      </div>
                  </div>
              </div>
            )}
        </div>

        {/* ============================================
            RIGHT SIDEBAR (Col 11-12): Health & Activity
           ============================================ */}
        {!isRecordMode && (
          <div className="col-span-2 bg-black/40 backdrop-blur-xl border-l-[0.5px] border-white/10 flex flex-col p-6 gap-6 min-h-0">
              
              {/* Neural Sync Heartbeat */}
              <div className="bg-white/5 border-[0.5px] border-white/10 rounded-sm p-5 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-black">Neural Sync</span>
                      <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                  </div>
                  <div className="h-12 flex items-center justify-center gap-1.5">
                      {[1,2,3,4,5,6].map((i) => (
                          <motion.div 
                             key={i}
                             animate={{ height: [12, 32, 12] }}
                             transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                             className="w-1.5 bg-indigo-500 rounded-full shadow-[0_0_8px_#6366f1]"
                          />
                      ))}
                  </div>
                  <div className="mt-4 text-center text-sm font-mono font-black text-indigo-300 tracking-widest">ONLINE_STABLE</div>
              </div>

              {/* Health (Lives) */}
              <div className="space-y-4">
                   <div className="flex justify-between items-center">
                       <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-black">Health Monitor</div>
                       {lives <= 1 && (
                           <motion.span 
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                                className="text-[10px] text-red-500 font-black tracking-widest"
                           >
                               CRITICAL_LOW
                           </motion.span>
                       )}
                   </div>
                   <div className="flex justify-between px-2">
                      {[1, 2, 3].map(i => {
                        const isLost = lives < i;
                        return (
                          <div key={i} className="relative">
                            <Shield 
                              className={cn(
                                "w-10 h-10 transition-all duration-700",
                                lives >= i 
                                  ? (lives === 1 ? 'text-red-500 fill-red-500/20' : 'text-indigo-500 fill-indigo-500/10')
                                  : 'text-slate-800 fill-transparent opacity-20'
                              )} 
                              strokeWidth={1.5}
                            />
                            {lives >= i && (
                                <div className={cn(
                                    "absolute inset-0 blur-md rounded-full transition-colors duration-700",
                                    lives === 1 ? "bg-red-500/20" : "bg-indigo-500/20"
                                )} />
                            )}
                          </div>
                        );
                      })}
                   </div>
              </div>

              {/* Neural Node (Star) */}
              <div className="space-y-4">
                   <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-black text-center">Neural Node</div>
                   <div className="flex justify-center gap-5 px-1">
                      {(levelConfig.stars?.length ? Array.from({ length: levelConfig.stars.length }, (_, i) => i + 1) : [1]).map(i => {
                        const earned = collectedStarIndices.length >= i;
                        return (
                          <div key={i} className="relative group scale-90">
                            <div className={`w-10 h-10 rotate-45 border-2 transition-all duration-500 flex items-center justify-center ${earned ? 'border-sky-400 bg-sky-900/40 shadow-[0_0_15px_rgba(56,189,248,0.4)]' : 'border-slate-800 bg-transparent'}`}>
                               <div className={`w-4 h-4 -rotate-45 ${earned ? 'bg-sky-400' : 'bg-slate-800'}`} />
                            </div>
                          </div>
                        );
                      })}
                   </div>
              </div>

              {/* Recent Activity Feed */}
              <div className="flex-1 bg-white/5 border-[0.5px] border-white/10 rounded-sm relative overflow-hidden flex flex-col min-h-0">
                   <div className="p-4 bg-white/5 border-b-[0.5px] border-white/10 shrink-0">
                       <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-black">Simulation Commands</span>
                   </div>
                   <div className="flex-1 p-4 space-y-4 overflow-hidden min-h-0">
                     {levelConfig.allowedCommands.map((command) => (
                       <button
                         key={command}
                         onClick={() => insertCommand(command)}
                         disabled={isExecuting || showShutdown || showVictory}
                         className="w-full text-left transition-colors disabled:opacity-30 disabled:cursor-not-allowed group"
                       >
                         <ActivityItem user="Protocol" action={`${command}()`} time="ADD" />
                       </button>
                     ))}
                      <button 
                          onClick={handleFailAttempt} 
                          disabled={isExecuting || showShutdown || showVictory}
                          className="w-full py-4 bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-400 transition-all font-black uppercase tracking-[0.3em] text-xs border-2 border-red-500/30 rounded-sm disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                          Emergency Reset
                      </button>
                      <button 
                          onClick={handleExecute} 
                          disabled={isExecuting || showShutdown || showVictory}
                          className="w-full py-5 bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all font-black uppercase tracking-[0.3em] text-sm border-2 border-indigo-400/50 rounded-sm disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                          {isExecuting ? 'SYNCING...' : 'INITIATE PROTOCOL'}
                      </button>
                   </div>

                   {/* Scanline overlay */}
                   <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />
              </div>

          </div>
        )}

      </motion.div>

      {/* ============================================
          FOOTER: System Ticker
         ============================================ */}
      {!isRecordMode && (
        <div className="h-10 bg-[#020617] border-t-[0.5px] border-white/10 flex items-center px-6 gap-8 text-xs font-mono text-slate-500 uppercase tracking-widest">
            <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                <span className="font-black">System Online</span>
            </div>
            <div className="flex items-center gap-2">
                 <Server className="w-4 h-4" />
                 <span>{typeof window !== 'undefined' ? (window.location.hostname === 'localhost' ? 'LOCAL_NODE' : 'REMOTE_NODE') : 'SEARCHING'}</span>
            </div>
            <div className="flex items-center gap-2">
                 <Cpu className="w-4 h-4" />
                 <span>Latency: {ping}ms</span>
            </div>
            <div className="flex-1 text-right text-indigo-500/50 font-black">
                 SPROUTSLY_OS v2.4.0 // BUILD 2026.01.14
            </div>
        </div>
      )}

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
        <div className="flex items-center gap-2 px-4 py-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-sm">
            <Icon className={`w-4 h-4 ${color}`} />
            <span className={`text-xs font-bold tracking-widest uppercase ${color}`}>{label}</span>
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
        <div className="flex flex-col gap-1 border-b border-white/5 pb-3 last:border-0 hover:bg-white/5 transition-colors p-2 rounded-sm">
            <div className="flex justify-between items-center text-sm font-black text-indigo-300">
                <span>{user}</span>
                <span className="text-[10px] text-slate-600 font-mono tracking-tighter">{time}</span>
            </div>
            <span className="text-xs text-slate-400 font-mono italic">{action}</span>
        </div>
    )
}
