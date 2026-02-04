"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import {
  Play,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  CheckCircle,
  XCircle,
  Star,
  Trophy,
  Zap,
  Volume2,
  VolumeX,
  Pause,
  Settings,
  Sparkles,
  X,
  Rocket,
  Bot,
} from "lucide-react";

// ============================================
// 3D Spatial Game Board Wrapper
// ============================================

interface GameBoardSpatialProps {
  children: React.ReactNode;
}

const GameBoardSpatial = ({ children }: GameBoardSpatialProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Maps mouse position to a subtle rotation (-5 to 5 degrees)
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  function handleMouse(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <div className="w-full h-full flex items-center justify-center" style={{ perspective: '1000px' }}>
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouse}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        className="relative bg-white/5 backdrop-blur-2xl border border-white/20 rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-[300px] sm:max-w-[420px]"
      >
        {/* Circuit texture background */}
        <div className="absolute inset-0 pointer-events-none rounded-2xl z-0" style={{
          backgroundImage: 'radial-gradient(#6366f1 0.5px, transparent 0.5px)',
          backgroundSize: '20px 20px',
          opacity: 0.05
        }} />
        
        {/* Subtle Scan-line Overlay */}
        <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden opacity-10" style={{
          background: 'linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%), linear-gradient(90deg, rgba(255,0,0,0.06), rgba(0,255,0,0.02), rgba(0,0,255,0.06))',
          backgroundSize: '100% 2px, 3px 100%'
        }} />
        
        {/* Game Grid */}
        <div className="relative z-10">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

// ============================================
// Types
// ============================================

type Direction = "up" | "down" | "left" | "right";

interface Position {
  x: number;
  y: number;
}

interface CellItem {
  x: number;
  y: number;
  type: string;
}

interface GridConfig {
  width: number;
  height: number;
  characterStart: Position;
  characterDirection: Direction;
  goals: CellItem[];
  obstacles: CellItem[];
  collectibles?: CellItem[];
  decorations?: CellItem[];
}

interface Step {
  order: number;
  instruction: { en: string; vi: string; pl: string };
  expectedPattern: string;
  hints: Array<{ en: string; vi: string; pl: string }>;
  starterCode?: string;
}

interface CodePlaygroundGameProps {
  title: string;
  description: string;
  grid: GridConfig;
  steps: Step[];
  solution: string;
  availableCommands: string[];
  successConditions: {
    reachGoal: boolean;
    collectAll?: boolean;
    maxSteps?: number;
    maxLines?: number;
  };
  xpReward: number;
  language: "en" | "vi" | "pl";
  characterSprite?: "robot" | "astronaut" | "wizard" | "explorer";
  isEmbedded?: boolean;
  theme?: "forest" | "space" | "dungeon" | "ocean" | "galaxy" | "crystal";
  levelNumber?: number;
  unitName?: string;
  categoryName?: string;
  onComplete?: (success: boolean, code: string, stars: number, moves?: number) => void;
  onNextLevel?: () => void;
  onReplay?: () => void;
  onBack?: () => void;
}

// Character state
interface CharacterState {
  position: Position;
  direction: Direction;
  collected: string[];
  steps: number;
  goalReached: boolean;
  crashed: boolean;
  crashReason?: string;
  isMoving: boolean;
  currentAnimation: "idle" | "walking" | "turning" | "collecting" | "celebrating" | "crashed";
}

// ============================================
// Character Sprites
// ============================================

// 2026 Sproutly Bot SVG Component with Directional Indicator
const SproutlyBotSVG = ({ className = "", crashed = false, direction = "right" }: { className?: string; crashed?: boolean; direction?: Direction }) => {
  // Direction arrow coordinates
  const directionArrows = {
    up: "M50 15 L45 25 L55 25 Z",
    down: "M50 85 L45 75 L55 75 Z",
    left: "M15 50 L25 45 L25 55 Z",
    right: "M85 50 L75 45 L75 55 Z"
  };

  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="50" cy="50" r="45" fill="url(#bot_glow)" fillOpacity="0.3"/>
      
      {/* Directional Arrow Indicator */}
      <path d={directionArrows[direction]} fill="#06b6d4" stroke="#fff" strokeWidth="1.5">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
      </path>
      
      <rect x="25" y="30" width="50" height="45" rx="12" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2"/>
      <rect x="32" y="37" width="36" height="25" rx="6" fill="#0f172a"/>
      <circle cx="42" cy="48" r="4" fill={crashed ? "#ef4444" : "#8b5cf6"}>
        {!crashed && <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />}
      </circle>
      <circle cx="58" cy="48" r="4" fill={crashed ? "#ef4444" : "#8b5cf6"}>
        {!crashed && <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />}
      </circle>
      <path d="M40 30L35 20M60 30L65 20" stroke="#6366f1" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="35" cy="18" r="3" fill="#8b5cf6"/>
      <circle cx="65" cy="18" r="3" fill="#8b5cf6"/>
      <rect x="42" y="75" width="16" height="5" rx="2" fill="#4338ca"/>
      <defs>
        <radialGradient id="bot_glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 50) rotate(90) scale(45)">
          <stop stopColor="#8b5cf6"/>
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  );
};

// 3D Data Portal SVG for goal
const DataPortalSVG = ({ className = "" }: { className?: string }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="40" fill="none" stroke="#8b5cf6" strokeWidth="4" strokeDasharray="10 5">
      <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="4s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="50" r="30" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="5 5">
      <animateTransform attributeName="transform" type="rotate" from="360 50 50" to="0 50 50" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="50" r="20" fill="#6366f1" fillOpacity="0.2">
      <animate attributeName="r" values="15;22;15" dur="1s" repeatCount="indefinite" />
    </circle>
  </svg>
);

// Neural Wall (Obstacle) - Spatial Glass
const NeuralWall = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`w-full h-full ${className}`} style={{ filter: 'drop-shadow(0 0 15px rgba(99,102,241,0.5))' }}>
    <defs>
      <linearGradient id="wallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3" />
      </linearGradient>
    </defs>
    <rect x="10" y="10" width="80" height="80" rx="12" fill="url(#wallGrad)" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
    <path d="M30 30 L70 70 M30 70 L70 30" stroke="white" strokeWidth="1" strokeOpacity="0.2" />
    <circle cx="50" cy="50" r="5" fill="#6366f1">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

// ============================================
// 3D Sprout-E + Isometric Grid
// ============================================

const TILE_SIZE = 1;

const directionToRotation = (direction: Direction) => {
  switch (direction) {
    case "up":
      return Math.PI;
    case "down":
      return 0;
    case "left":
      return Math.PI / 2;
    case "right":
    default:
      return -Math.PI / 2;
  }
};

const gridToWorld = (x: number, y: number, grid: GridConfig) => {
  const centerX = (grid.width - 1) / 2;
  const centerZ = (grid.height - 1) / 2;
  const worldX = (x - centerX) * TILE_SIZE;
  const worldZ = ((grid.height - 1 - y) - centerZ) * TILE_SIZE;
  return [worldX, 0, worldZ] as [number, number, number];
};

const SproutE3D = ({ position, direction, crashed }: { position: [number, number, number]; direction: Direction; crashed: boolean }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 2) * 0.08;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={[0, directionToRotation(direction), 0]}>
      <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color={crashed ? "#ef4444" : "#4f46e5"} emissive={crashed ? "#7f1d1d" : "#4338ca"} emissiveIntensity={0.25} />
      </RoundedBox>
      <mesh position={[0, 0, 0.41]}>
        <planeGeometry args={[0.6, 0.6]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh position={[-0.16, 0, 0.42]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.16, 0, 0.42]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2} />
      </mesh>
    </group>
  );
};

const GridTile3D = ({ position, isEven }: { position: [number, number, number]; isEven: boolean }) => (
  <mesh position={[position[0], -0.05, position[2]]}>
    <boxGeometry args={[TILE_SIZE, 0.1, TILE_SIZE]} />
    <meshStandardMaterial color={isEven ? "#111827" : "#0f172a"} />
  </mesh>
);

const Obstacle3D = ({ position }: { position: [number, number, number] }) => (
  <mesh position={[position[0], 0.35, position[2]]}>
    <boxGeometry args={[0.9, 0.7, 0.9]} />
    <meshStandardMaterial color="#1e1b4b" emissive="#4338ca" emissiveIntensity={0.35} />
  </mesh>
);

const GoalNode3D = ({ position }: { position: [number, number, number] }) => (
  <mesh position={[position[0], 0.05, position[2]]}>
    <cylinderGeometry args={[0.35, 0.35, 0.1, 24]} />
    <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.8} />
  </mesh>
);

const Collectible3D = ({ position }: { position: [number, number, number] }) => (
  <mesh position={[position[0], 0.2, position[2]]}>
    <sphereGeometry args={[0.18, 16, 16]} />
    <meshStandardMaterial color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.2} />
  </mesh>
);

const GameStage3D = ({ grid, characterState }: { grid: GridConfig; characterState: CharacterState }) => {
  const robotWorld = gridToWorld(characterState.position.x, characterState.position.y, grid);

  return (
    <div className="w-full h-[300px] sm:h-[420px]">
      <Canvas>
        <PerspectiveCamera makeDefault position={[6, 7, 6]} fov={45} />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.2} minPolarAngle={Math.PI / 3} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[6, 10, 6]} intensity={0.9} castShadow={false} />

        {/* Grid */}
        {Array.from({ length: grid.height }, (_, y) =>
          Array.from({ length: grid.width }, (_, x) => {
            const position = gridToWorld(x, y, grid);
            return <GridTile3D key={`tile-${x}-${y}`} position={position} isEven={(x + y) % 2 === 0} />;
          })
        )}

        {/* Obstacles */}
        {grid.obstacles.map((obstacle, index) => {
          const position = gridToWorld(obstacle.x, obstacle.y, grid);
          return <Obstacle3D key={`obstacle-${index}`} position={position} />;
        })}

        {/* Goals */}
        {grid.goals.map((goal, index) => {
          const position = gridToWorld(goal.x, goal.y, grid);
          return <GoalNode3D key={`goal-${index}`} position={position} />;
        })}

        {/* Collectibles */}
        {grid.collectibles?.map((collectible, index) => {
          const position = gridToWorld(collectible.x, collectible.y, grid);
          return <Collectible3D key={`collectible-${index}`} position={position} />;
        })}

        {/* Sprout-E */}
        <SproutE3D position={[robotWorld[0], 0.45, robotWorld[2]]} direction={characterState.direction} crashed={characterState.crashed} />
      </Canvas>
    </div>
  );
};

// Data Shard (Collectible) - 3D Diamond
const DataShard = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`w-full h-full ${className}`}>
    <path d="M50 5 L85 50 L50 95 L15 50 Z" fill="#6366f1" fillOpacity="0.6" stroke="#fff" strokeWidth="2" />
    <path d="M50 5 L50 95 M15 50 L85 50" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
    <circle cx="50" cy="50" r="10" fill="white">
      <animate attributeName="r" values="8;12;8" dur="1.5s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.4;0.8;0.4" dur="1.5s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const CHARACTER_EMOJIS: Record<string, { up: string; down: string; left: string; right: string; celebrate: string }> = {
  robot: { up: "🤖", down: "🤖", left: "🤖", right: "🤖", celebrate: "🎉" },
  astronaut: { up: "👨‍🚀", down: "👨‍🚀", left: "👨‍🚀", right: "👨‍🚀", celebrate: "🚀" },
  wizard: { up: "🧙", down: "🧙", left: "🧙", right: "🧙", celebrate: "✨" },
  explorer: { up: "🧑‍🔬", down: "🧑‍🔬", left: "🧑‍🔬", right: "🧑‍🔬", celebrate: "🎊" },
};

const THEME_COLORS: Record<string, { bg: string; cell: string; accent: string; border: string }> = {
  forest: { bg: "from-emerald-900 to-green-950", cell: "bg-emerald-800/50", accent: "emerald", border: "border-emerald-600/30" },
  space: { bg: "from-indigo-900 to-purple-950", cell: "bg-indigo-800/50", accent: "indigo", border: "border-indigo-600/30" },
  dungeon: { bg: "from-slate-900 to-zinc-950", cell: "bg-slate-800/50", accent: "amber", border: "border-slate-600/30" },
  ocean: { bg: "from-cyan-900 to-blue-950", cell: "bg-cyan-800/50", accent: "cyan", border: "border-cyan-600/30" },
};

const OBSTACLE_VISUALS: Record<string, string> = {
  wall: "🧱",
  water: "🌊",
  fire: "🔥",
  rock: "🪨",
  tree: "🌲",
  ice: "🧊",
  lava: "🌋",
};

const COLLECTIBLE_VISUALS: Record<string, string> = {
  coin: "🪙",
  key: "🔑",
  star: "⭐",
  gem: "💎",
  heart: "❤️",
  apple: "🍎",
  book: "📖",
};

const GOAL_VISUALS: Record<string, string> = {
  flag: "🚩",
  star: "⭐",
  gem: "💎",
  door: "🚪",
  chest: "🎁",
  home: "🏠",
};

// ============================================
// Main Component
// ============================================

export function CodePlaygroundGame({
  title,
  description,
  grid,
  steps,
  availableCommands,
  successConditions,
  xpReward,
  language,
  characterSprite = "robot",
  theme = "forest",
  levelNumber = 1,
  unitName = "Basic Movement",
  categoryName = "Movement",
  onComplete,
  onNextLevel,
  onReplay,
  onBack,
  isEmbedded = false
}: CodePlaygroundGameProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [code, setCode] = useState(steps[0]?.starterCode || "# Write your code here!\n");
  const [showHint, setShowHint] = useState(false);
  const [showAIExplain, setShowAIExplain] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState<"slow" | "normal" | "fast">("normal");
  const [showSettings, setShowSettings] = useState(false);
  const [showVictoryModal, setShowVictoryModal] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  
  const [characterState, setCharacterState] = useState<CharacterState>({
    position: { ...grid.characterStart },
    direction: grid.characterDirection,
    collected: [],
    steps: 0,
    goalReached: false,
    crashed: false,
    isMoving: false,
    currentAnimation: "idle",
  });
  
  const [executionLog, setExecutionLog] = useState<Array<{ type: "info" | "success" | "error"; message: string }>>([]);
  const [stepValidation, setStepValidation] = useState<"idle" | "correct" | "incorrect">("idle");
  const [starsEarned, setStarsEarned] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  
  const animationRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pauseRef = useRef(false);
  const codeEditorRef = useRef<HTMLTextAreaElement>(null);

  const themeColors = THEME_COLORS[theme];
  const characterEmoji = CHARACTER_EMOJIS[characterSprite];
  
  // Animation speeds
  const ANIMATION_DELAYS = { slow: 800, normal: 400, fast: 200 };

  // Get localized text
  const getText = useCallback(
    (obj: { en: string; vi: string; pl: string }) => obj[language] || obj.en,
    [language]
  );

  // AI Explanations for commands - Safe, pre-written content
  const getAIExplanation = useCallback(() => {
    const commandExplanations: Record<string, { en: string; vi: string; pl: string }> = {
      up: {
        en: "🔼 **up(n)** - Moves the character UP by n steps. Example: `up(3)` moves 3 steps up.",
        vi: "🔼 **up(n)** - Di chuyển nhân vật LÊN n bước. Ví dụ: `up(3)` di chuyển 3 bước lên.",
        pl: "🔼 **up(n)** - Przesuwa postać W GÓRĘ o n kroków. Przykład: `up(3)` przesuwa 3 kroki w górę."
      },
      down: {
        en: "🔽 **down(n)** - Moves the character DOWN by n steps. Example: `down(2)` moves 2 steps down.",
        vi: "🔽 **down(n)** - Di chuyển nhân vật XUỐNG n bước. Ví dụ: `down(2)` di chuyển 2 bước xuống.",
        pl: "🔽 **down(n)** - Przesuwa postać W DÓŁ o n kroków. Przykład: `down(2)` przesuwa 2 kroki w dół."
      },
      left: {
        en: "◀️ **left(n)** - Moves the character LEFT by n steps. Example: `left(4)` moves 4 steps left.",
        vi: "◀️ **left(n)** - Di chuyển nhân vật TRÁI n bước. Ví dụ: `left(4)` di chuyển 4 bước trái.",
        pl: "◀️ **left(n)** - Przesuwa postać W LEWO o n kroków. Przykład: `left(4)` przesuwa 4 kroki w lewo."
      },
      right: {
        en: "▶️ **right(n)** - Moves the character RIGHT by n steps. Example: `right(5)` moves 5 steps right.",
        vi: "▶️ **right(n)** - Di chuyển nhân vật PHẢI n bước. Ví dụ: `right(5)` di chuyển 5 bước phải.",
        pl: "▶️ **right(n)** - Przesuwa postać W PRAWO o n kroków. Przykład: `right(5)` przesuwa 5 kroki w prawo."
      },
      collect: {
        en: "🎯 **collect()** - Collects an item at the current position. Use when standing on a collectible!",
        vi: "🎯 **collect()** - Thu thập vật phẩm tại vị trí hiện tại. Sử dụng khi đứng trên vật phẩm!",
        pl: "🎯 **collect()** - Zbiera przedmiot na bieżącej pozycji. Użyj, gdy stoisz na przedmiocie!"
      },
      repeat: {
        en: "🔄 **for i in range(n):** - Repeats commands n times. Great for repetitive movements!",
        vi: "🔄 **for i in range(n):** - Lặp lại các lệnh n lần. Tuyệt vời cho các di chuyển lặp đi lặp lại!",
        pl: "🔄 **for i in range(n):** - Powtarza komendy n razy. Świetne dla powtarzalnych ruchów!"
      }
    };

    const tips: { en: string; vi: string; pl: string } = {
      en: "💡 **Tips:**\n• Count the grid squares to know how many steps!\n• Obstacles (🧱) block your path - go around them!\n• Reach the goal (🚩) to complete the level.",
      vi: "💡 **Mẹo:**\n• Đếm ô lưới để biết cần bao nhiêu bước!\n• Chướng ngại vật (🧱) chặn đường - hãy đi vòng!\n• Đến đích (🚩) để hoàn thành màn chơi.",
      pl: "💡 **Wskazówki:**\n• Policz kratki siatki, aby wiedzieć ile kroków!\n• Przeszkody (🧱) blokują drogę - obejdź je!\n• Dotrzyj do celu (🚩), aby ukończyć poziom."
    };

    const relevantCommands = availableCommands
      .filter(cmd => commandExplanations[cmd])
      .map(cmd => commandExplanations[cmd][language])
      .join('\n\n');

    return `${relevantCommands}\n\n${tips[language]}`;
  }, [availableCommands, language]);

  // Play sound effect (placeholder - you can add actual sound files)
  const playSound = useCallback((type: "move" | "collect" | "goal" | "crash" | "success") => {
    if (!soundEnabled) return;
    // Sound implementation would go here - debug logging removed for production
  }, [soundEnabled]);

  // Reset character to initial state
  const resetCharacter = useCallback(() => {
    setCharacterState({
      position: { ...grid.characterStart },
      direction: grid.characterDirection,
      collected: [],
      steps: 0,
      goalReached: false,
      crashed: false,
      isMoving: false,
      currentAnimation: "idle",
    });
    setExecutionLog([]);
    setIsRunning(false);
    setIsExecuting(false);
    setIsPaused(false);
    setShowCelebration(false);
    setStepValidation("idle");
    pauseRef.current = false;
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
  }, [grid]);

  // Parse and execute code
  const executeCode = useCallback(async () => {
    if (isExecuting) return;
    
    resetCharacter();
    setIsRunning(true);
    setIsExecuting(true);
    setExecutionLog([]);

    const states: CharacterState[] = [];
    const currentState: CharacterState = {
      position: { ...grid.characterStart },
      direction: grid.characterDirection,
      collected: [],
      steps: 0,
      goalReached: false,
      crashed: false,
      isMoving: false,
      currentAnimation: "idle",
    };
    states.push({ ...currentState, collected: [...currentState.collected] });

    const log: Array<{ type: "info" | "success" | "error"; message: string }> = [];

    // Parse code
    const lines = code.split("\n").filter((line) => line.trim() && !line.trim().startsWith("#"));

    const moveForward = () => {
      const { x, y } = currentState.position;
      let newX = x, newY = y;

      switch (currentState.direction) {
        case "up": newY = y - 1; break;
        case "down": newY = y + 1; break;
        case "left": newX = x - 1; break;
        case "right": newX = x + 1; break;
      }

      // Check bounds
      if (newX < 0 || newX >= grid.width || newY < 0 || newY >= grid.height) {
        currentState.crashed = true;
        currentState.crashReason = "Oops! Hit the edge of the world!";
        currentState.currentAnimation = "crashed";
        log.push({ type: "error", message: "💥 Crashed into boundary!" });
        return;
      }

      // Check obstacles
      const obstacle = grid.obstacles.find((o) => o.x === newX && o.y === newY);
      if (obstacle) {
        currentState.crashed = true;
        currentState.crashReason = `Oops! Bumped into ${obstacle.type}!`;
        currentState.currentAnimation = "crashed";
        log.push({ type: "error", message: `💥 Crashed into ${OBSTACLE_VISUALS[obstacle.type] || obstacle.type}!` });
        return;
      }

      currentState.position = { x: newX, y: newY };
      currentState.steps++;
      currentState.currentAnimation = "walking";
      log.push({ type: "info", message: `➡️ Moved forward to (${newX}, ${newY})` });

      // Check collectibles
      const collectible = grid.collectibles?.find((c) => c.x === newX && c.y === newY);
      if (collectible && !currentState.collected.includes(`${newX},${newY}`)) {
        currentState.collected.push(`${newX},${newY}`);
        currentState.currentAnimation = "collecting";
        log.push({ type: "success", message: `✨ Collected ${COLLECTIBLE_VISUALS[collectible.type] || collectible.type}!` });
        playSound("collect");
      }

      // Check goals
      const goal = grid.goals.find((g) => g.x === newX && g.y === newY);
      if (goal) {
        currentState.goalReached = true;
        currentState.currentAnimation = "celebrating";
        log.push({ type: "success", message: `🎯 Reached the goal! ${GOAL_VISUALS[goal.type] || "🏁"}` });
        playSound("goal");
      }
    };

    const turnLeft = () => {
      const directions: Direction[] = ["up", "left", "down", "right"];
      const currentIndex = directions.indexOf(currentState.direction);
      currentState.direction = directions[(currentIndex + 1) % 4];
      currentState.currentAnimation = "turning";
      log.push({ type: "info", message: `↺ Turned left, now facing ${currentState.direction}` });
    };

    const turnRight = () => {
      const directions: Direction[] = ["up", "right", "down", "left"];
      const currentIndex = directions.indexOf(currentState.direction);
      currentState.direction = directions[(currentIndex + 1) % 4];
      currentState.currentAnimation = "turning";
      log.push({ type: "info", message: `↻ Turned right, now facing ${currentState.direction}` });
    };

    const pickUp = () => {
      const { x, y } = currentState.position;
      const collectible = grid.collectibles?.find((c) => c.x === x && c.y === y);
      if (collectible && !currentState.collected.includes(`${x},${y}`)) {
        currentState.collected.push(`${x},${y}`);
        currentState.currentAnimation = "collecting";
        log.push({ type: "success", message: `✋ Picked up ${COLLECTIBLE_VISUALS[collectible.type] || collectible.type}!` });
        playSound("collect");
      } else {
        log.push({ type: "info", message: `Nothing to pick up here` });
      }
    };

    // Execute each line
    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
      if (currentState.crashed) break;
      const line = lines[lineIdx];
      const trimmedLine = line.trim();

      // Handle for loops
      const forMatch = trimmedLine.match(/for\s+\w+\s+in\s+range\((\d+)\):/);
      if (forMatch) {
        const iterations = parseInt(forMatch[1]);
        const loopBody: string[] = [];
        
        // Collect indented lines
        for (let i = lineIdx + 1; i < lines.length; i++) {
          if (lines[i].startsWith("    ") || lines[i].startsWith("\t")) {
            loopBody.push(lines[i].trim());
          } else {
            break;
          }
        }

        // Execute loop body
        for (let i = 0; i < iterations && !currentState.crashed; i++) {
          for (const bodyLine of loopBody) {
            if (currentState.crashed) break;
            
            if (bodyLine.includes("move_forward()")) {
              moveForward();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("turn_left()")) {
              turnLeft();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("turn_right()")) {
              turnRight();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("pick_up()")) {
              pickUp();
              states.push({ ...currentState, collected: [...currentState.collected] });
            }
          }
        }
        // Skip loop body lines
        while (lineIdx + 1 < lines.length && (lines[lineIdx + 1].startsWith("    ") || lines[lineIdx + 1].startsWith("\t"))) {
          lineIdx++;
        }
        continue;
      }

      // Handle simple commands
      if (trimmedLine.includes("move_forward()")) {
        moveForward();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("turn_left()")) {
        turnLeft();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("turn_right()")) {
        turnRight();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("pick_up()") || trimmedLine.includes("collect()")) {
        pickUp();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("print(")) {
        const match = trimmedLine.match(/print\(["'](.*)["']\)/);
        if (match) {
          log.push({ type: "info", message: `📢 ${match[1]}` });
        }
      }
    }

    setExecutionLog(log);

    // Animate through states
    let index = 0;
    const animate = () => {
      if (pauseRef.current) {
        animationRef.current = setTimeout(animate, 100);
        return;
      }
      
      if (index < states.length) {
        setCharacterState(states[index]);
        index++;
        animationRef.current = setTimeout(animate, ANIMATION_DELAYS[animationSpeed]);
      } else {
        setIsRunning(false);
        setIsExecuting(false);
        
        // Check success
        const finalState = states[states.length - 1];
        const success =
          !finalState.crashed &&
          (!successConditions.reachGoal || finalState.goalReached) &&
          (!successConditions.collectAll ||
            finalState.collected.length === (grid.collectibles?.length || 0));

        if (success) {
          setStepValidation("correct");
          playSound("success");
          
          // Calculate stars
          let stars = 3;
          if (successConditions.maxSteps && finalState.steps > successConditions.maxSteps) {
            stars = Math.max(1, stars - 1);
          }
          if (successConditions.maxLines && code.split("\n").filter(l => l.trim()).length > successConditions.maxLines) {
            stars = Math.max(1, stars - 1);
          }
          setStarsEarned(stars);
          
          // Show Victory Modal - NO auto-advance
          setShowVictoryModal(true);
          
          if (currentStep === steps.length - 1) {
            onComplete?.(true, code, stars, finalState.steps);
          }
        } else {
          setStepValidation("incorrect");
          playSound("crash");
        }
      }
    };

    animate();
  }, [code, grid, resetCharacter, successConditions, currentStep, steps.length, onComplete, animationSpeed, playSound]);

  // Toggle pause
  const togglePause = useCallback(() => {
    pauseRef.current = !pauseRef.current;
    setIsPaused(!isPaused);
  }, [isPaused]);

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && e.ctrlKey) {
        e.preventDefault();
        executeCode();
      }
      if (e.key === "r" && e.ctrlKey) {
        e.preventDefault();
        resetCharacter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [executeCode, resetCharacter]);

  // Render grid cell
  const renderCell = (x: number, y: number) => {
    const isCharacter = characterState.position.x === x && characterState.position.y === y;
    const obstacle = grid.obstacles.find((o) => o.x === x && o.y === y);
    const goal = grid.goals.find((g) => g.x === x && g.y === y);
    const collectible = grid.collectibles?.find((c) => c.x === x && c.y === y);
    const decoration = grid.decorations?.find((d) => d.x === x && d.y === y);
    const isCollected = characterState.collected.includes(`${x},${y}`);

    let cellContent = null;
    let bgClass = themeColors.cell;

    if (obstacle) {
      bgClass = "bg-transparent";
      cellContent = (
        <div className="absolute inset-0 p-1">
          <NeuralWall />
        </div>
      );
    } else if (goal && !isCharacter) {
      bgClass = "bg-purple-500/5";
      cellContent = (
        <div className="absolute inset-0 p-2">
          <DataPortalSVG />
        </div>
      );
    } else if (collectible && !isCollected) {
      cellContent = (
        <div className="absolute inset-0 p-2 animate-bounce">
          <DataShard />
        </div>
      );
    } else if (decoration) {
      cellContent = (
        <span className="text-sm opacity-50">{decoration.type}</span>
      );
    }

    if (isCharacter) {
      const directionRotation: Record<Direction, string> = {
        up: "rotate-0",
        right: "rotate-90",
        down: "rotate-180",
        left: "-rotate-90",
      };

      cellContent = (
        <motion.div
          className="absolute inset-0 flex items-center justify-center p-1"
          initial={{ scale: 0 }}
          animate={{ 
            scale: characterState.crashed ? [1, 1.2, 0.9, 1] : 1,
            rotate: characterState.currentAnimation === "celebrating" ? [0, -10, 10, -10, 10, 0] : 0
          }}
          transition={{ 
            type: "spring", 
            stiffness: characterState.crashed ? 200 : 100,
            damping: 12
          }}
        >
          {characterSprite === "robot" ? (
            <SproutlyBotSVG 
              crashed={characterState.crashed} 
              direction={characterState.direction}
              className="drop-shadow-lg" 
            />
          ) : (
            <span className="text-2xl sm:text-3xl">
              {characterState.crashed 
                ? "😵" 
                : characterState.goalReached 
                ? characterEmoji.celebrate 
                : characterEmoji[characterState.direction]}
            </span>
          )}
        </motion.div>
      );
    }

    return (
      <motion.div
        key={`${x}-${y}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: (x + y) * 0.02 }}
        className={`
          w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center
          border border-indigo-500/10 ${bgClass}
          transition-all duration-200 relative
          ${isCharacter ? "z-10" : ""}
        `}
      >
        {cellContent}
        {/* Grid coordinate for debugging */}
        {/* <span className="absolute bottom-0 right-0 text-[8px] text-slate-600">{x},{y}</span> */}
      </motion.div>
    );
  };

  const currentStepData = steps[currentStep];

  // Handle Replay
  const handleReplay = () => {
    setShowVictoryModal(false);
    resetCharacter();
    setCode(steps[0]?.starterCode || "# Write your code here!\n");
    onReplay?.();
  };

  // Handle Next Level
  const handleNextLevel = () => {
    setShowVictoryModal(false);
    onNextLevel?.();
  };

  return (
    <div className="h-full w-full flex flex-col bg-slate-900 overflow-hidden">
      {/* Victory Modal Overlay */}
      <AnimatePresence>
        {showVictoryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className="relative bg-linear-to-br from-slate-900 via-indigo-900/50 to-purple-900/50 border border-white/20 rounded-3xl p-8 sm:p-12 max-w-md mx-4 shadow-2xl shadow-purple-500/30"
            >
              {/* Particle Effects Background */}
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                    initial={{ 
                      x: Math.random() * 400 - 200, 
                      y: Math.random() * 400 - 200,
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{ 
                      y: [null, -100 - Math.random() * 100],
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0]
                    }}
                    transition={{ 
                      duration: 2 + Math.random() * 2,
                      delay: Math.random() * 0.5,
                      repeat: Infinity,
                      repeatDelay: Math.random() * 2
                    }}
                  />
                ))}
              </div>

              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Celebration Emoji */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="text-6xl sm:text-7xl mb-4"
                >
                  🎉
                </motion.div>

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl sm:text-4xl font-black text-white mb-2 tracking-tight"
                >
                  Amazing!
                </motion.h2>

                {/* Level Completed */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-slate-400 text-sm mb-6"
                >
                  Level {levelNumber} Complete
                </motion.p>

                {/* Stars */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="flex justify-center gap-2 mb-6"
                >
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 200 }}
                    >
                      <Star
                        className={`w-12 h-12 sm:w-14 sm:h-14 drop-shadow-lg ${
                          i <= starsEarned
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-slate-600/50"
                        }`}
                        style={i <= starsEarned ? { filter: 'drop-shadow(0 0 10px rgba(250, 204, 21, 0.7))' } : {}}
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* XP Reward */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 rounded-full text-emerald-400 border border-emerald-500/30 mb-8"
                >
                  <Zap className="w-5 h-5" />
                  <span className="font-bold text-lg">+{xpReward} XP</span>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 }}
                  className="flex flex-col sm:flex-row gap-3 justify-center"
                >
                  <Button
                    onClick={handleReplay}
                    variant="outline"
                    className="px-6 py-3 bg-slate-800/50 hover:bg-slate-700 border-slate-600 text-white rounded-xl flex items-center justify-center gap-2 font-semibold transition-all hover:scale-105"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Replay
                  </Button>
                  <Button
                    onClick={handleNextLevel}
                    className="px-8 py-3 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white rounded-xl flex items-center justify-center gap-2 font-bold transition-all hover:scale-105 shadow-lg shadow-indigo-500/30"
                  >
                    Next Mission
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Consolidated Header - Glassmorphism Mission HUD (No Blue Stripe) */}
      {!isEmbedded && (
      <header className="shrink-0 bg-slate-900/90 backdrop-blur-xl border-b border-white/10">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          {/* Left: Back Button + Bot Icon + Level Info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {onBack && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="shrink-0 text-slate-400 hover:text-white hover:bg-white/10"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            )}
            <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-linear-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 border border-white/20">
              <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                <span className="text-cyan-400 font-medium">{unitName}</span>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span>{categoryName}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-indigo-400 font-semibold bg-indigo-500/20 px-2 py-0.5 rounded">Level {levelNumber}</span>
                <h3 className="text-base sm:text-lg font-bold text-white truncate">{title}</h3>
              </div>
            </div>
          </div>
          
          {/* Right: XP Badge + Settings */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 rounded-full text-amber-400 border border-amber-500/30 shadow-lg shadow-amber-500/10">
              <Zap className="w-4 h-4" />
              <span className="font-bold text-sm">{xpReward} XP</span>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>
        
        {/* Description Bar */}
        <div className="px-4 sm:px-6 pb-3">
          <p className="text-xs sm:text-sm text-slate-400">{description}</p>
        </div>

        {/* Settings Panel */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mx-4 sm:mx-6 mb-3 overflow-hidden"
            >
              <div className="p-3 bg-slate-800/50 backdrop-blur-sm rounded-lg flex flex-wrap items-center gap-4 border border-slate-700/30">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400">Sound:</span>
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`p-2 rounded-lg transition-colors ${soundEnabled ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-700 text-slate-400 hover:bg-slate-600"}`}
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400">Speed:</span>
                  {(["slow", "normal", "fast"] as const).map((speed) => (
                    <button
                      key={speed}
                      onClick={() => setAnimationSpeed(speed)}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                        animationSpeed === speed
                          ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                          : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                      }`}
                    >
                      {speed}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      )}

      {/* Main Content - True Full-Screen Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-0 overflow-hidden">
        {/* Left Side - Code Editor */}
        <div className="bg-slate-900/50 lg:border-r border-slate-700/50 flex flex-col order-2 lg:order-1 overflow-hidden min-h-0">
          {/* Step Progress */}
          <div className="p-4 sm:p-6 border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-md">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 sm:h-2.5 flex-1 rounded-full transition-all duration-500 ${
                    index < currentStep
                      ? "bg-linear-to-r from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/50"
                      : index === currentStep
                      ? "bg-linear-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/50 animate-pulse"
                      : "bg-slate-700/50"
                  }`}
                />
              ))}
            </div>
            
            {/* Current Step Instruction - Holographic HUD */}
            {currentStepData && (
              <div className="relative bg-linear-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg overflow-hidden">
                {/* Scanline effect */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/5 to-transparent animate-scan" />
                </div>
                <div className="flex items-start gap-2 sm:gap-3 relative z-10">
                  <span className="bg-linear-to-br from-blue-500 to-purple-600 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg shrink-0 shadow-md">
                    Step {currentStep + 1}
                  </span>
                  <p className="text-white text-xs sm:text-sm leading-relaxed pt-0.5">{getText(currentStepData.instruction)}</p>
                </div>
              </div>
            )}
          </div>

          {/* Available Commands - Enhanced pills */}
          <div className="p-4 sm:p-6 border-b border-slate-700/50 bg-slate-900/30 backdrop-blur-md">
            <p className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-2 sm:mb-3 flex items-center gap-2">
              Available Commands
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {availableCommands.map((cmd, i) => (
                <div
                  key={i}
                  className="px-2 sm:px-3 py-1.5 sm:py-2 bg-slate-800/80 text-emerald-400 text-[10px] sm:text-xs rounded-lg font-mono border border-slate-700/50"
                >
                  {cmd}
                </div>
              ))}
            </div>
          </div>

          {/* Code Editor - Enhanced Monaco-style */}
          <div className="flex-1 p-4 sm:p-6 flex flex-col bg-slate-900/30 backdrop-blur-md">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
                Your Code
              </span>
              <span className="hidden sm:block text-slate-500 text-xs bg-slate-800/60 px-2 py-1 rounded-md">Ctrl+Enter to run</span>
            </div>
            
            <div className="relative flex-1 min-h-[150px]">
              <div className="absolute left-0 top-0 w-8 sm:w-10 bg-slate-800/80 backdrop-blur-sm h-full rounded-l-xl sm:rounded-l-2xl flex flex-col items-center pt-3 sm:pt-5 text-slate-500 text-[10px] sm:text-xs font-mono border-r border-slate-700/50">
                {code.split("\n").map((_, i) => (
                  <div key={i} className="h-6 flex items-center">{i + 1}</div>
                ))}
              </div>
              <textarea
                ref={codeEditorRef}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setStepValidation("idle");
                }}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                translate="no"
                onKeyDown={(e) => {
                  // Handle Tab key for 4-space indentation
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const target = e.target as HTMLTextAreaElement;
                    const start = target.selectionStart;
                    const end = target.selectionEnd;
                    const spaces = '    '; // 4 spaces
                    
                    // Insert 4 spaces at cursor position
                    const newCode = code.substring(0, start) + spaces + code.substring(end);
                    setCode(newCode);
                    setStepValidation("idle");
                    
                    // Move cursor after the inserted spaces
                    setTimeout(() => {
                      target.selectionStart = target.selectionEnd = start + spaces.length;
                    }, 0);
                  }
                  // Handle Enter key after for loops to auto-indent
                  else if (e.key === 'Enter') {
                    const target = e.target as HTMLTextAreaElement;
                    const start = target.selectionStart;
                    const currentLine = code.substring(0, start).split('\n').pop() || '';
                    
                    // Check if current line ends with ':' (for loops, if statements, etc.)
                    if (currentLine.trim().endsWith(':')) {
                      e.preventDefault();
                      const spaces = '    '; // 4 spaces for indentation
                      const newCode = code.substring(0, start) + '\n' + spaces + code.substring(start);
                      setCode(newCode);
                      setStepValidation("idle");
                      
                      // Move cursor after the indentation
                      setTimeout(() => {
                        target.selectionStart = target.selectionEnd = start + 1 + spaces.length;
                      }, 0);
                    }
                  }
                }}
                placeholder="# Write your Python code here..."
                className="w-full h-full min-h-[150px] sm:min-h-[200px] bg-slate-950/80 backdrop-blur-sm text-emerald-400 font-mono text-xs sm:text-sm p-3 sm:p-5 pl-10 sm:pl-14 rounded-xl sm:rounded-2xl border border-slate-700/50 focus:outline-none focus:border-emerald-500/50 focus:shadow-lg focus:shadow-emerald-500/10 resize-none transition-all duration-200"
                spellCheck={false}
              />
              
              {/* Validation Icon - Enhanced with backdrop */}
              {stepValidation === "correct" && (
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 text-emerald-400 animate-bounce bg-emerald-500/20 backdrop-blur-sm rounded-full p-1.5 sm:p-2 border border-emerald-500/30">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
              {stepValidation === "incorrect" && (
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 text-red-400 animate-shake bg-red-500/20 backdrop-blur-sm rounded-full p-1.5 sm:p-2 border border-red-500/30">
                  <XCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
            </div>
          </div>

          {/* Controls - Enhanced buttons */}
          <div className="p-4 sm:p-6 border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-md space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={resetCharacter}
                  className="px-2.5 sm:px-4 py-2 sm:py-2.5 bg-slate-800/80 hover:bg-slate-700 hover:shadow-lg hover:shadow-slate-500/20 text-white rounded-lg sm:rounded-xl flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm transition-all duration-200 border border-slate-700/50 hover:border-slate-600 font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="hidden xs:inline">Reset</span>
                </button>
                
                {isRunning && (
                  <button
                    onClick={togglePause}
                    className="px-2.5 sm:px-4 py-2 sm:py-2.5 bg-yellow-500/20 hover:bg-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/20 text-yellow-400 rounded-lg sm:rounded-xl flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm transition-all duration-200 border border-yellow-500/30 hover:border-yellow-500/50 font-medium"
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                    <span className="hidden xs:inline">{isPaused ? "Resume" : "Pause"}</span>
                  </button>
                )}
              </div>

              <motion.div
                whileHover={!isExecuting ? { scale: 1.05, boxShadow: "0 0 40px rgba(99, 102, 241, 0.6)" } : {}}
                whileTap={!isExecuting ? { scale: 0.95 } : {}}
                className={`rounded-xl sm:rounded-2xl overflow-hidden transition-opacity duration-300 ${isExecuting ? 'opacity-50' : 'opacity-100'}`}
                style={{ boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)" }}
              >
                <Button
                  onClick={executeCode}
                  disabled={isExecuting}
                  className="relative px-6 sm:px-8 py-3 sm:py-4 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 disabled:from-indigo-500/50 disabled:to-purple-500/50 text-white flex items-center gap-2 sm:gap-3 text-sm sm:text-base font-black tracking-tight transition-all duration-200 border border-white/30 backdrop-blur-md disabled:cursor-not-allowed overflow-hidden"
                >
                  {/* Intensified pulsing glow effect */}
                  <div className="absolute inset-0 bg-linear-to-r from-indigo-400 to-purple-500 opacity-0 hover:opacity-30 animate-pulse" />
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" fill="currentColor" />
                  <span className="relative z-10">{isExecuting ? "Running..." : "EXECUTE"}</span>
                </Button>
              </motion.div>
            </div>

            {/* Intelligence Bar - Floating style */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-1.5 shadow-lg">
                <motion.button
                  onClick={() => {
                    setShowHint(!showHint);
                    setShowAIExplain(false);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2.5 sm:p-3 rounded-xl transition-all group relative ${showHint ? "bg-yellow-500/30 text-yellow-300" : "hover:bg-yellow-500/20 text-yellow-400"}`}
                  title="Get a Hint"
                >
                  <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Hint</span>
                </motion.button>
                
                <motion.button
                  onClick={() => {
                    setShowAIExplain(!showAIExplain);
                    setShowHint(false);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2.5 sm:p-3 rounded-xl transition-all group relative ${showAIExplain ? "bg-purple-500/30 text-purple-300" : "hover:bg-purple-500/20 text-purple-400"}`}
                  title="AI Explanation"
                >
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Explain</span>
                </motion.button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="p-2.5 bg-slate-800/80 hover:bg-slate-700 disabled:bg-slate-800/40 disabled:text-slate-600 text-white rounded-xl transition-all duration-200 border border-slate-700/50 hover:border-slate-600 hover:shadow-lg disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-slate-400 text-sm px-2 font-medium">
                  {currentStep + 1} / {steps.length}
                </span>
                <button
                  onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  disabled={currentStep === steps.length - 1}
                  className="p-2.5 bg-slate-800/80 hover:bg-slate-700 disabled:bg-slate-800/40 disabled:text-slate-600 text-white rounded-xl transition-all duration-200 border border-slate-700/50 hover:border-slate-600 hover:shadow-lg disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Hint Display - Enhanced card */}
            {showHint && currentStepData && currentStepData.hints.length > 0 && (
              <div className="bg-yellow-500/15 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-4 shadow-lg">
                <p className="text-yellow-300 text-sm leading-relaxed">
                  💡 {getText(currentStepData.hints[0])}
                </p>
              </div>
            )}

            {/* AI Explain Panel - Safe, contextual explanations */}
            {showAIExplain && (
              <div className="bg-purple-500/15 backdrop-blur-sm border border-purple-500/30 rounded-xl p-4 shadow-lg relative">
                <button
                  onClick={() => setShowAIExplain(false)}
                  className="absolute top-2 right-2 p-1 text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-300 font-semibold text-sm">
                    {language === 'en' ? 'Command Guide' : language === 'vi' ? 'Hướng dẫn lệnh' : 'Przewodnik po komendach'}
                  </span>
                </div>
                <div className="text-purple-200 text-sm leading-relaxed whitespace-pre-line space-y-2">
                  {getAIExplanation().split('\n').map((line, i) => (
                    <p key={i} className={line.startsWith('💡') || line.startsWith('🔼') || line.startsWith('🔽') || line.startsWith('◀️') || line.startsWith('▶️') || line.startsWith('🎯') || line.startsWith('🔄') ? '' : 'pl-4'}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Game Canvas */}
        <div className="flex flex-col order-1 lg:order-2 border-b lg:border-b-0 border-slate-700/50 overflow-hidden min-h-0 bg-linear-to-br from-slate-900 via-indigo-950/30 to-slate-900">
          {/* Game Grid - Dynamic Resize Container */}
          <div className="flex-1 flex items-center justify-center p-4 sm:p-6 relative min-h-0 overflow-hidden" style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(79, 70, 229, 0.15) 0%, transparent 70%)'
          }}>
            {/* Quick Success Indicator (Victory Modal handles full celebration) */}
            {showCelebration && !showVictoryModal && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20 pointer-events-none"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ type: "spring" }}
                  className="text-4xl"
                >
                  ✨
                </motion.div>
              </motion.div>
            )}

            <GameBoardSpatial>
              <GameStage3D grid={grid} characterState={characterState} />
            </GameBoardSpatial>
          </div>

          {/* Status Bar - Bento Glass HUD */}
          <div className="p-3 sm:p-6 bg-linear-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl border-t border-white/10">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
              <motion.div layout className="bg-white/5 backdrop-blur-xl rounded-2xl p-2 sm:p-4 border border-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-indigo-500/20 transition-all">
                <p className="text-slate-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">Steps</p>
                <motion.p layout className="text-white text-lg sm:text-2xl font-black tracking-tighter">{characterState.steps}</motion.p>
                {successConditions.maxSteps && (
                  <p className="text-slate-400 text-[10px] sm:text-xs mt-0.5 sm:mt-1">/ {successConditions.maxSteps}</p>
                )}
              </motion.div>
              <motion.div layout className="bg-white/5 backdrop-blur-xl rounded-2xl p-2 sm:p-4 border border-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-purple-500/20 transition-all">
                <p className="text-slate-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">Collected</p>
                <motion.p layout className="text-white text-lg sm:text-2xl font-black tracking-tighter">
                  {characterState.collected.length}
                  {grid.collectibles && (
                    <span className="text-slate-400 text-sm sm:text-base">/{grid.collectibles.length}</span>
                  )}
                </motion.p>
              </motion.div>
              <motion.div layout className="bg-white/5 backdrop-blur-xl rounded-2xl p-2 sm:p-4 border border-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-emerald-500/20 transition-all">
                <p className="text-slate-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">Status</p>
                <div className="flex items-center justify-center gap-2">
                  {characterState.crashed ? (
                    <>
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="text-red-400 font-bold text-xs sm:text-sm">Crashed</span>
                    </>
                  ) : characterState.goalReached ? (
                    <>
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-emerald-400 font-bold text-xs sm:text-sm">Goal!</span>
                    </>
                  ) : isRunning ? (
                    <>
                      <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" style={{ animation: 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
                      <span className="text-amber-400 font-bold text-xs sm:text-sm">Running</span>
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-emerald-400 font-bold text-xs sm:text-sm">Ready</span>
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Execution Log - Enhanced */}
          {executionLog.length > 0 && (
            <div className="p-6 bg-slate-900/50 backdrop-blur-sm border-t border-slate-700/50 max-h-40 overflow-y-auto">
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="text-base">📋</span> Execution Log
              </p>
              <div className="space-y-1">
                {executionLog.map((log, i) => (
                  <p
                    key={i}
                    className={`text-xs font-mono ${
                      log.type === "error"
                        ? "text-red-400"
                        : log.type === "success"
                        ? "text-emerald-400"
                        : "text-slate-300"
                    }`}
                  >
                    {log.message}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Success/Failure Messages - Enhanced cards */}
          {stepValidation === "correct" && !showCelebration && (
            <div className="p-6 bg-linear-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm border-t border-emerald-500/40 flex items-center gap-4 shadow-inner">
              <div className="w-12 h-12 bg-emerald-500/30 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0 border border-emerald-500/50">
                <CheckCircle className="w-7 h-7 text-emerald-300" />
              </div>
              <div>
                <p className="text-emerald-300 font-bold text-base">🎉 Great job!</p>
                <p className="text-emerald-200 text-sm">
                  {currentStep === steps.length - 1
                    ? `You've completed the challenge! +${xpReward} XP`
                    : "Move to the next step to continue."}
                </p>
              </div>
            </div>
          )}

          {stepValidation === "incorrect" && (
            <div className="p-6 bg-linear-to-r from-red-500/20 to-orange-500/20 backdrop-blur-sm border-t border-red-500/40 flex items-center gap-4 shadow-inner">
              <div className="w-12 h-12 bg-red-500/30 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0 border border-red-500/50">
                <XCircle className="w-7 h-7 text-red-300" />
              </div>
              <div>
                <p className="text-red-300 font-bold text-base">Oops!</p>
                <p className="text-red-200 text-sm">{characterState.crashReason || "Try again! Check your code and the grid."}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
