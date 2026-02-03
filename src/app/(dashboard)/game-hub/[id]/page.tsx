"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { Shield } from "lucide-react";
import { api } from "../../../../../convex/_generated/api";
import MissionPreview from "@/components/game/MissionPreview";
import CommandCenter from "@/components/game/CommandCenter";
import { useCurrentUser } from "@/hooks/use-current-user";

// Level data mapping
const LEVEL_DATA: Record<string, { title: string; sector: string; xp: number; difficulty: string; optimalMoves: number; levelNumber: number }> = {
  // SECTOR ALPHA (1-10)
  "a-1": { title: "SYSTEM IGNITION", sector: "Logic Core", xp: 50, difficulty: "INTRO", optimalMoves: 2, levelNumber: 1 },
  "a-2": { title: "NEURAL DATA STREAM", sector: "Logic Core", xp: 30, difficulty: "INTRO", optimalMoves: 4, levelNumber: 2 },
  "a-3": { title: "ORIENTATION PROTOCOL", sector: "Logic Core", xp: 40, difficulty: "BEGINNER", optimalMoves: 5, levelNumber: 3 },
  "a-4": { title: "THE MINI-MAZE", sector: "Logic Core", xp: 70, difficulty: "INTERMEDIATE", optimalMoves: 10, levelNumber: 4 },
  "a-5": { title: "THE S-CURVE", sector: "Logic Core", xp: 60, difficulty: "INTERMEDIATE", optimalMoves: 4, levelNumber: 5 },
  "a-6": { title: "NEURAL ZIG-ZAG", sector: "Logic Core", xp: 75, difficulty: "ADVANCED", optimalMoves: 8, levelNumber: 6 },
  "a-7": { title: "ENCLOSURE ESCAPE", sector: "Logic Core", xp: 75, difficulty: "ADVANCED", optimalMoves: 6, levelNumber: 7 },
  "a-8": { title: "THE BLOCKAGE", sector: "Logic Core", xp: 80, difficulty: "ADVANCED", optimalMoves: 8, levelNumber: 8 },
  "a-9": { title: "DIAGONAL CROSS", sector: "Logic Core", xp: 85, difficulty: "ADVANCED", optimalMoves: 6, levelNumber: 9 },
  "a-10": { title: "FINAL EXAM A", sector: "Logic Core", xp: 100, difficulty: "EXPERT", optimalMoves: 12, levelNumber: 10 },
  
  // SECTOR BETA (11-20) - Moved/Renumbered
  "b-1": { title: "CIRCLE ROUTE", sector: "Loops & Patterns", xp: 110, difficulty: "INTERMEDIATE", optimalMoves: 5, levelNumber: 11 },
  "b-2": { title: "SPIRAL PATH", sector: "Loops & Patterns", xp: 120, difficulty: "INTERMEDIATE", optimalMoves: 8, levelNumber: 12 },
  "b-3": { title: "DIAMOND GRID", sector: "Loops & Patterns", xp: 130, difficulty: "INTERMEDIATE", optimalMoves: 10, levelNumber: 13 },
  "b-4": { title: "STAIRWAY TO CODE", sector: "Loops & Patterns", xp: 135, difficulty: "INTERMEDIATE", optimalMoves: 7, levelNumber: 14 },
  "b-5": { title: "RING NAVIGATOR", sector: "Loops & Patterns", xp: 140, difficulty: "ADVANCED", optimalMoves: 12, levelNumber: 15 },
  "b-6": { title: "GAP JUMPER", sector: "Loops & Patterns", xp: 145, difficulty: "ADVANCED", optimalMoves: 6, levelNumber: 16 },
  "b-7": { title: "FOUR CORNERS", sector: "Loops & Patterns", xp: 150, difficulty: "ADVANCED", optimalMoves: 10, levelNumber: 17 },
  "b-8": { title: "MAZE RUNNER", sector: "Loops & Patterns", xp: 155, difficulty: "ADVANCED", optimalMoves: 15, levelNumber: 18 },
  "b-9": { title: "STAR COLLECTOR", sector: "Loops & Patterns", xp: 160, difficulty: "EXPERT", optimalMoves: 12, levelNumber: 19 },
  "b-10": { title: "FINAL EXAM B", sector: "Loops & Patterns", xp: 200, difficulty: "GRANDMASTER", optimalMoves: 20, levelNumber: 20 },
  
  // SECTOR GAMMA (21-30)
  "c-1": { title: "SENSOR CHECK", sector: "Conditionals", xp: 80, difficulty: "INTERMEDIATE", optimalMoves: 4, levelNumber: 21 },
  "c-2": { title: "HAZARD AVOID", sector: "Conditionals", xp: 90, difficulty: "INTERMEDIATE", optimalMoves: 5, levelNumber: 22 },
  "c-3": { title: "ADAPTIVE PATH", sector: "Conditionals", xp: 100, difficulty: "ADVANCED", optimalMoves: 7, levelNumber: 23 },
  
  // SECTOR DELTA (31-40)
  "d-1": { title: "SUBROUTINE A", sector: "Functions", xp: 110, difficulty: "ADVANCED", optimalMoves: 8, levelNumber: 31 },
  "d-2": { title: "NESTED CALLS", sector: "Functions", xp: 120, difficulty: "ADVANCED", optimalMoves: 9, levelNumber: 32 },
  "d-3": { title: "RECURSION", sector: "Functions", xp: 150, difficulty: "ADVANCED", optimalMoves: 10, levelNumber: 33 },
  
  // SECTOR EPSILON (41-50)
  "e-1": { title: "ARRAY INIT", sector: "Data Structures", xp: 130, difficulty: "ADVANCED", optimalMoves: 6, levelNumber: 41 },
  "e-2": { title: "LIST OPS", sector: "Data Structures", xp: 140, difficulty: "ADVANCED", optimalMoves: 7, levelNumber: 42 },
  "e-3": { title: "DICTIONARY", sector: "Data Structures", xp: 160, difficulty: "ADVANCED", optimalMoves: 8, levelNumber: 43 },
  
  // SECTOR ZETA (51-60)
  "f-1": { title: "SEARCH", sector: "Algorithms", xp: 170, difficulty: "ADVANCED", optimalMoves: 10, levelNumber: 51 },
  "f-2": { title: "SORT", sector: "Algorithms", xp: 180, difficulty: "ADVANCED", optimalMoves: 12, levelNumber: 52 },
  "f-3": { title: "PATHFINDING", sector: "Algorithms", xp: 200, difficulty: "ADVANCED", optimalMoves: 15, levelNumber: 53 },
};

export default function LevelPage() {
  const params = useParams();
  const router = useRouter();
  const levelId = params.id as string;
  const { user, isLoading: userLoading } = useCurrentUser();
  const gameProgressionQuery = useQuery(api.functions.getGameProgression);
  const gameProgression = useMemo(() => gameProgressionQuery || [], [gameProgressionQuery]);
  
  const [isPlaying, setIsPlaying] = useState(false);

  // Unified locking logic
  const { isLocked, isPremiumRequired, isLoading: logicLoading } = useMemo(() => {
    if (userLoading || gameProgressionQuery === undefined) {
      return { isLocked: true, isPremiumRequired: false, isLoading: true };
    }
    
    if (!user) return { isLocked: true, isPremiumRequired: false, isLoading: false };
    if (user.role === "admin") return { isLocked: false, isPremiumRequired: false, isLoading: false };

    const parts = levelId.split("-");
    const sectorKey = parts[0];
    const levelNum = Number.parseInt(parts[1]);
    const sectorIndex = ["a", "b", "c", "d", "e", "f"].indexOf(sectorKey);

    // 1. Premium Check
    const isPremium = user.subscription?.status === "active";
    const isFreeLevel = sectorIndex === 0 || (sectorIndex === 1 && levelNum <= 10);
    const premiumLock = !isFreeLevel && !isPremium;

    // 2. Progression Check
    let progressionLock = false;
    if (sectorIndex === 0 && levelNum === 1) {
        progressionLock = false;
    } else {
        let prevId = "";
        if (levelNum > 1) {
            prevId = `${sectorKey}-${levelNum - 1}`;
        } else if (sectorIndex > 0) {
            const prevSectorKey = ["a", "b", "c", "d", "e", "f"][sectorIndex - 1];
            // 10 levels per sector now
            prevId = `${prevSectorKey}-10`;
        }

        if (prevId && !gameProgression.some(p => p.gameId === "basic-movement" && p.levelId === prevId && p.completed)) {
            progressionLock = true;
        }
    }

    return { 
      isLocked: progressionLock || premiumLock, 
      isPremiumRequired: premiumLock,
      isLoading: false 
    };
  }, [user, userLoading, levelId, gameProgressionQuery, gameProgression]);

  // Handle unauthorized access redirect
  useEffect(() => {
    if (!logicLoading && user && isLocked && !isPlaying) {
      const timer = setTimeout(() => {
        router.push("/game-hub");
      }, 2000); // 2 second delay to show the locked message
      return () => clearTimeout(timer);
    }
  }, [user, isLocked, router, isPlaying, logicLoading]);

  // Loading State
  if (userLoading || (gameProgressionQuery === undefined && !user)) {
    return (
      <div className="h-screen w-full bg-[#020617] flex items-center justify-center">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-r-2 border-purple-500 animate-spin flex items-center justify-center"></div>
        </div>
      </div>
    );
  }

  // Restricted Access UI (Prevents split-second preview)
  if (isLocked) {
    return (
      <div className="h-screen w-full bg-[#020617] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 mb-8 bg-red-500/10 border-2 border-red-500/20 flex items-center justify-center rounded-xl shadow-[0_0_50px_rgba(239,68,68,0.1)]">
          <Shield className="w-12 h-12 text-red-500" />
        </div>
        <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">
          {isPremiumRequired ? "Premium Protocol Required" : "Sector Lock Active"}
        </h1>
        <p className="text-slate-400 max-w-md mb-8 font-light leading-relaxed">
          {isPremiumRequired 
            ? "Access to Sector B level 11 and beyond is restricted to Premium Cadets. Upgrade your neural link to proceed." 
            : "This tactical environment is currently offline. Synchronize with previous mission nodes to unlock this sector."}
        </p>
        <div className="flex gap-4">
          <button 
            onClick={() => router.push("/game-hub")}
            className="px-8 py-3 bg-white/5 border border-white/10 text-white rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
          >
            Return to Hub
          </button>
          {isPremiumRequired && (
            <button 
              onClick={() => router.push("/subscribe")}
              className="px-8 py-3 bg-indigo-600 text-white rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all"
            >
              Upgrade Now
            </button>
          )}
        </div>
      </div>
    );
  }

  // Get mission data for this level
  const missionData = LEVEL_DATA[levelId]
    ? { id: levelId, ...LEVEL_DATA[levelId] }
    : {
        id: levelId,
        title: `MISSION ${levelId.toUpperCase()}`,
        sector: "Tactical Training",
        xp: 50,
        difficulty: "TRAINING",
        optimalMoves: 5,
        levelNumber: 0, // Default level number
      };

  if (isPlaying) {
    return (
      <CommandCenter 
        levelId={levelId} 
        onExit={() => setIsPlaying(false)}
        onLifeLoss={() => router.refresh()} 
      />
    );
  }

  return (
    <MissionPreview 
      missionData={missionData} 
      onStart={() => setIsPlaying(true)} 
    />
  );
}
