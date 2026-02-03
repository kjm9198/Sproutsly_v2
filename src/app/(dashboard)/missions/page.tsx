"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FRIENDLY_MISSIONS, MissionIntel, getMissionWithIntel } from "@/data/friendly-missions";
import { motion, AnimatePresence } from "framer-motion";

import { 
  ArrowLeft,
  Sparkles,
  Database,
  Terminal,
  Puzzle,
  Target,
  Search,
  Trophy,
  Zap,
  Star,
  Lock,
  ChevronRight
} from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";
import { useCurrentUser } from "@/hooks/use-current-user";

const PROGRESS_KEY = "sproutly-game-progress";
const TRACK_PREFERENCE_KEY = "sproutly-track-preference";

const UNIT_TITLES = [
  "Unit 1: The Neural Link",
  "Unit 2: The Logic Gate", 
  "Unit 3: The Loop Cycle",
  "Unit 4: Advanced Algorithms"
];

// Mission names for Unit 1
const UNIT_1_MISSIONS = [
  "The Memory Architect",
  "Data Flavors",
  "Math Thrusters",
  "Math Engine: Operators",
  "Capstone: Security Gate"
];

interface IntelProgress {
  readMissions: string[];
  lastIntelViewed: string | null;
}

function MissionsContent() {
  const { t, locale } = useI18n();
  const { user } = useCurrentUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedTrack, setSelectedTrack] = useState<"python" | "sql" | null>(null);
  const [viewState, setViewState] = useState<"tracks" | "directory">("tracks");
  const [selectedUnit, setSelectedUnit] = useState<number>(0); // Unit 0 = Unit 1
  const [intelProgress, setIntelProgress] = useState<IntelProgress>({
    readMissions: [],
    lastIntelViewed: null
  });

  // Load progress & handle URL params
  useEffect(() => {
    // 1. Load saved track preference first
    if (typeof window !== 'undefined') {
      const savedTrack = localStorage.getItem(TRACK_PREFERENCE_KEY) as "python" | "sql" | null;
      
      // 2. Handle URL Query Params for Deep Linking (takes priority)
      const trackParam = searchParams.get('track');
      if (trackParam === 'python' || trackParam === 'sql') {
        setSelectedTrack(trackParam);
        setViewState('directory');
        // Save this as preference
        localStorage.setItem(TRACK_PREFERENCE_KEY, trackParam);
      } else if (savedTrack) {
        // Auto-redirect to saved track preference
        setSelectedTrack(savedTrack);
        setViewState('directory');
        router.push(`/missions?track=${savedTrack}`);
      } else {
        // No saved preference, show track selection
        setViewState('tracks');
      }

      // 3. Load LocalStorage Progress
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.intel) {
            // eslint-disable-next-line
            setIntelProgress(parsed.intel);
          }
        } catch (e) {
          console.error("Failed to load mission progress", e);
        }
      }
    }
  }, [searchParams, router]);

  const saveProgress = (newProgress: IntelProgress) => {
    setIntelProgress(newProgress);
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      let fullProgress = saved ? JSON.parse(saved) : {};
      fullProgress = { ...fullProgress, intel: newProgress };
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(fullProgress));
    }
  };
  
  const filteredMissions = FRIENDLY_MISSIONS.filter(m => {
    if (selectedTrack === 'python') return m.trackId === 'python' || !m.trackId;
    if (selectedTrack === 'sql') return m.trackId === 'sql';
    return false;
  }).map(m => {
    const intel = getMissionWithIntel(m.id, locale);
    if (!intel) return null;
    return {
      ...intel,
      briefing: intel.description,
    };
  }).filter((m): m is NonNullable<typeof m> => !!m);

  // Group missions into Units (Chunks of 4)
  const units = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < filteredMissions.length; i += 4) {
        chunks.push(filteredMissions.slice(i, i + 4));
    }
    // Ensure we have at least 3 units (pad with empty arrays)
    while (chunks.length < 3) {
      chunks.push([]);
    }
    return chunks;
  }, [filteredMissions]);

  // Calculate stats
  const completedCount = intelProgress.readMissions.filter(id => 
    filteredMissions.some(m => m.id === id)
  ).length;
  const totalCount = filteredMissions.length;
  const totalStars = completedCount * 3; // Assume 3 stars per completed mission

  // Get mission status - ALWAYS render missions, just show lock state
  const getMissionStatus = (missionId: string, index: number): 'completed' | 'available' | 'locked' => {
    if (intelProgress.readMissions.includes(missionId)) return 'completed';
    if (isForcedUnlocked(index)) return 'available'; // Force unlock first 5 missions + boss
    if (index === 0) return 'available'; // First mission always available
    const prevMission = filteredMissions[index - 1];
    if (prevMission && intelProgress.readMissions.includes(prevMission.id)) return 'available';
    return 'locked';
  };

  // Check if unit is unlocked (requires previous unit's capstone completed)
  const isUnitUnlocked = (unitIndex: number): boolean => {
    if (unitIndex === 0) return true; // Unit 1 always unlocked
    const prevUnitCapstoneIndex = (unitIndex * 4) - 1; // Last mission of previous unit
    const capstone = filteredMissions[prevUnitCapstoneIndex];
    return capstone ? intelProgress.readMissions.includes(capstone.id) : false;
  };

  // Force unlock first 6 missions for testing (including Mission 1.3: Math Engine)
  const isForcedUnlocked = (index: number): boolean => {
    return index >= 0 && index <= 5; // Missions #1-1 through #1-6
  };

  const handleSelectTrack = (track: "python" | "sql") => {
    setSelectedTrack(track);
    setViewState("directory");
    router.push(`/missions?track=${track}`);
    // Save track preference for future visits
    if (typeof window !== 'undefined') {
      localStorage.setItem(TRACK_PREFERENCE_KEY, track);
    }
  };

  const handleBackToTracks = () => {
    setSelectedTrack(null);
    setViewState("tracks");
    router.push('/missions');
    // Clear track preference to show selection screen next time
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TRACK_PREFERENCE_KEY);
    }
  };

  const handleSelectMission = (mission: MissionIntel) => {
    saveProgress({
      ...intelProgress,
      lastIntelViewed: mission.id
    });
    router.push(`/missions/${mission.id}`);
  };

  // Lock viewport when Mission Hub is active
  useEffect(() => {
    if (viewState === "directory") {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [viewState]);

  return (
      <div className="flex flex-col h-full overflow-hidden relative">
        
        <AnimatePresence mode="wait">
          
          {/* VIEW 0: Track Selection (The Fork) */}
          {viewState === "tracks" && (
            <motion.div
              key="tracks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex-1 overflow-y-auto p-6 lg:p-10 flex flex-col items-center justify-center min-h-0"
            >
              <div className="text-center mb-16 max-w-3xl">
                <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tight">
                  {t.missions.tracks.title}
                </h1>
                <p className="text-slate-400 text-2xl">
                  {t.missions.tracks.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl">
                {/* Python Track Card (World-Builder) */}
                <button
                  onClick={() => handleSelectTrack('python')}
                  className="group relative h-[450px] rounded-3xl bg-slate-900 border border-white/5 p-10 flex flex-col items-center text-center transition-all hover:scale-[1.02] hover:shadow-[0_0_80px_-20px_rgba(99,102,241,0.4)] cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-b from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="w-28 h-28 rounded-3xl bg-slate-950 border border-indigo-500/30 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 shadow-2xl relative z-10">
                    <Terminal className="w-12 h-12 text-indigo-400" />
                  </div>
                  
                  <h2 className="text-4xl font-black text-white mb-6 tracking-tight group-hover:text-indigo-300 transition-colors relative z-10 uppercase">
                    {t.missions.tracks.python.title}
                  </h2>
                  <p className="text-slate-400 text-xl leading-relaxed group-hover:text-slate-300 relative z-10 max-w-sm">
                    {t.missions.tracks.python.desc}
                  </p>
                  
                  {/* Career Intel Tooltip (Mockup) */}
                  <div className="mt-auto relative z-10 opacity-60 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-full px-6 py-2 flex items-center gap-3 text-indigo-300 text-sm font-bold uppercase tracking-widest">
                       <Sparkles className="w-4 h-4" /> Career: AI, Gaming
                    </div>
                  </div>
                </button>

                {/* SQL Track Card (Architect) */}
                <button
                  onClick={() => handleSelectTrack('sql')}
                  className="group relative h-[450px] rounded-3xl bg-slate-900 border border-white/5 p-10 flex flex-col items-center text-center transition-all hover:scale-[1.02] hover:shadow-[0_0_80px_-20px_rgba(16,185,129,0.4)] cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-b from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="w-28 h-28 rounded-3xl bg-slate-950 border border-emerald-500/30 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 shadow-2xl relative z-10">
                    <Database className="w-12 h-12 text-emerald-400" />
                  </div>
                  
                  <h2 className="text-4xl font-black text-white mb-6 tracking-tight group-hover:text-emerald-300 transition-colors relative z-10 uppercase">
                    {t.missions.tracks.sql.title}
                  </h2>
                  <p className="text-slate-400 text-xl leading-relaxed group-hover:text-slate-300 relative z-10 max-w-sm">
                    {t.missions.tracks.sql.desc}
                  </p>

                   {/* Career Intel Tooltip (Mockup) */}
                   <div className="mt-auto relative z-10 opacity-60 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-full px-6 py-2 flex items-center gap-3 text-emerald-300 text-sm font-bold uppercase tracking-widest">
                       <Search className="w-4 h-4" /> Career: Big Data
                    </div>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* VIEW 1: Mission Directory */}
          {viewState === "directory" && (
            <motion.div 
              key="directory"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-screen w-full flex flex-col overflow-hidden"
            >
              {/* Blueprint Grid Background with Parallax Animation */}
              <motion.div 
                className="fixed inset-0 pointer-events-none opacity-[0.02] z-0"
                animate={{
                  backgroundPositionX: `${-selectedUnit * 25}px`,
                  backgroundPositionY: `${-selectedUnit * 15}px`
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                style={{
                  backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
                  backgroundSize: '50px 50px'
                }}
              />
            
              {/* MAIN CONTENT - RESPONSIVE GRID */}
              <main className="flex-1 flex flex-col pt-4 lg:pt-8 pb-24 px-3 lg:px-8 max-w-[1920px] mx-auto w-full overflow-y-auto">

                {/* Top Header Bar - Sticky */}
                <div className="sticky top-0 left-0 right-0 z-50 bg-[#020617]/95 backdrop-blur-sm border-b border-white/5">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-0 py-4 mb-4 lg:mb-8">
                    {/* Left Side: Navigation & Title */}
                    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 lg:items-center">
                      <button
                        onClick={handleBackToTracks}
                        className="text-slate-500 hover:text-slate-300 transition-colors self-start lg:self-auto"
                      >
                        <ArrowLeft className="w-6 h-6" />
                      </button>
                      <h1 className="text-2xl lg:text-4xl font-black tracking-tighter text-white uppercase">
                        MISSION HUB
                      </h1>
                        <div className="hidden lg:block h-10 w-px bg-white/10" />
                        
                        <span className="hidden lg:inline-block text-slate-500 font-mono text-base tracking-widest">
                          SECTOR: {selectedUnit === 0 ? 'ALPHA' : selectedUnit === 1 ? 'BETA' : selectedUnit === 2 ? 'GAMMA' : 'DELTA'}
                        </span>
                    </div>

                    {/* Right Side: Stats */}
                    <div className="flex items-center gap-6 lg:gap-10">
                      <div className="flex items-center gap-2 lg:gap-3 text-sm lg:text-base">
                        <Trophy className="w-4.5 h-4.5 lg:w-6 lg:h-6 text-indigo-400" />
                        <span className="text-slate-400 font-mono font-bold">{completedCount}/{totalCount}</span>
                      </div>
                      <div className="flex items-center gap-2 lg:gap-3 text-sm lg:text-base">
                        <Zap className="w-4.5 h-4.5 lg:w-6 lg:h-6 text-purple-400" />
                        <span className="text-slate-400 font-mono font-bold">{user?.progress?.totalXP || 0} XP</span>
                      </div>
                      <div className="flex items-center gap-2 lg:gap-3 text-sm lg:text-base">
                        <div className="w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                        <span className="text-slate-400 font-mono font-bold">{totalStars} <span className="text-[10px] text-slate-500">NODES</span></span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mission Hub Content - Grid Layout - CENTERING FIX */}
                <section className="flex-1 flex flex-col items-center justify-center px-3 lg:px-6 pb-4 lg:pb-6 relative z-10 w-full min-h-[60vh]">
                  {/* HIGH-DENSITY MISSION GRID - Responsive columns */}
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={selectedUnit}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      className="w-full flex flex-wrap items-center justify-center gap-6 lg:gap-10 xl:gap-16 max-w-[1400px] mx-auto"
                    >
                      {units[selectedUnit]?.map((mission: any, lessonIdx: number) => {
                        const globalIndex = selectedUnit * 4 + lessonIdx;
                        const status = getMissionStatus(mission.id, globalIndex);
                        const stageNumber = `${selectedUnit + 1}-${lessonIdx + 1}`;
                        
                        // Get flat color icon based on unit type
                        const getIconClass = () => {
                          if (selectedUnit === 0) return "fi-rr-arrow-right text-blue-400";
                          if (selectedUnit === 1) return "fi-rr-spinner text-purple-400";
                          if (selectedUnit === 2) return "fi-rr-puzzle-piece text-green-400";
                          if (selectedUnit === 3) return "fi-rr-trophy text-yellow-400";
                          return "fi-rr-user-robot text-indigo-400";
                        };

                        return (
                          <button
                            key={mission.id}
                            onClick={() => handleSelectMission(mission)}
                            disabled={status === 'locked'}
                            className={`
                              w-40 h-52 lg:w-48 lg:h-64 rounded-lg bg-slate-900/80 border border-white/10 
                              flex flex-col items-center justify-center group cursor-pointer relative
                              transition-all duration-300 overflow-hidden backdrop-blur-md
                              ${status === 'locked' 
                                ? 'opacity-40 cursor-not-allowed grayscale' 
                                : 'hover:border-indigo-500 hover:shadow-[0_0_25px_rgba(99,102,241,0.3)] hover:-translate-y-1'
                              }
                            `}
                          >
                            {/* Node Header - Stage Number */}
                            <div className="absolute top-0 inset-x-0 h-10 border-b border-white/5 bg-white/5 flex items-center justify-center">
                                <span className="text-xs text-slate-400 font-mono font-bold tracking-widest uppercase">
                                  Level {stageNumber}
                                </span>
                            </div>

                            {/* Center Icon */}
                            <div className="flex-1 flex flex-col items-center justify-center pt-8 relative w-full group-hover:scale-110 transition-transform duration-500">
                                <div className={`absolute inset-0 bg-radial-gradient from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <i className={`${getIconClass()} text-4xl lg:text-5xl relative z-10 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]`} />
                                
                                <div className="mt-4 px-4 text-center relative z-10">
                                    <span className="text-[10px] font-black text-white/80 uppercase italic tracking-tighter leading-none group-hover:text-white transition-colors">
                                        {mission.title || mission.id}
                                    </span>
                                </div>
                            </div>

                            {/* Nodes Secured indicator (Bottom) */}
                            {status === 'completed' && (
                              <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center gap-1">
                                <div className="flex justify-center gap-1">
                                  {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                                  ))}
                                </div>
                                <span className="text-[8px] font-mono text-emerald-400/80 uppercase tracking-wider">NODES SECURED</span>
                              </div>
                            )}
                            
                            {/* Lock overlay */}
                            {status === 'locked' && (
                              <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                                <Lock className="w-8 h-8 text-slate-500" />
                              </div>
                            )}
                            
                            {/* Active Indicator (Top Right Corner) */}
                            {(status === 'available' || status === 'completed') && (
                              <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${status === 'completed' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.8)]'}`} />
                            )}
                          </button>
                        );
                      })}

                      {/* Empty state if no missions in unit */}
                      {units[selectedUnit]?.length === 0 && (
                        <div className="col-span-full text-center py-20 text-slate-500">
                          No missions available in this unit yet.
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </section>

                {/* SECTOR TOGGLE - Footer with backdrop blur */}
                <footer className="fixed bottom-0 left-0 right-0 h-20 lg:h-24 border-t border-white/5 flex items-center justify-center gap-6 lg:gap-12 z-40 bg-slate-900/80 backdrop-blur-xl overflow-x-auto px-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
                  {/* Sector A Button (Unit 1) */}
                  <button 
                    onClick={() => setSelectedUnit(0)} // Sector A = Unit 1
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all shrink-0 ${
                      selectedUnit === 0
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]' 
                        : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full ${selectedUnit === 0 ? 'bg-indigo-400 animate-pulse' : 'bg-slate-600'}`} />
                    <div className="flex flex-col items-start leading-none">
                      <span className="text-xs lg:text-sm opacity-50 tracking-widest font-mono uppercase">Sector</span>
                      <span className="text-sm lg:text-base font-black tracking-wider uppercase">Alpha</span>
                    </div>
                  </button>
                  
                  {/* Sector B Button (Unit 2) */}
                  <button 
                    disabled={!isUnitUnlocked(1)}
                    onClick={() => isUnitUnlocked(1) && setSelectedUnit(1)} // Sector B = Unit 2
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all shrink-0 ${
                      selectedUnit === 1
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                        : isUnitUnlocked(1) 
                          ? 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                          : 'opacity-30 cursor-not-allowed grayscale text-slate-500' 
                    }`}
                  >
                    <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full ${selectedUnit === 1 ? 'bg-purple-400 animate-pulse' : 'bg-slate-600'}`} />
                    <div className="flex flex-col items-start leading-none">
                      <span className="text-xs lg:text-sm opacity-50 tracking-widest font-mono uppercase">Sector</span>
                      <span className="text-sm lg:text-base font-black tracking-wider uppercase">Beta</span>
                    </div>
                  </button>

                  {/* Sector C Button (Unit 3) */}
                  <button 
                    disabled={!isUnitUnlocked(2)}
                    onClick={() => isUnitUnlocked(2) && setSelectedUnit(2)} // Sector C = Unit 3
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all shrink-0 ${
                      selectedUnit === 2
                        ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.2)]' 
                        : isUnitUnlocked(2) 
                          ? 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                          : 'opacity-30 cursor-not-allowed grayscale text-slate-500'
                    }`}
                  >
                    <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full ${selectedUnit === 2 ? 'bg-orange-400 animate-pulse' : 'bg-slate-600'}`} />
                    <div className="flex flex-col items-start leading-none">
                      <span className="text-xs lg:text-sm opacity-50 tracking-widest font-mono uppercase">Sector</span>
                      <span className="text-sm lg:text-base font-black tracking-wider uppercase">Gamma</span>
                    </div>
                  </button>

                  {/* Sector D Button (Unit 4) */}
                  <button 
                    disabled={!isUnitUnlocked(3)}
                    onClick={() => isUnitUnlocked(3) && setSelectedUnit(3)} // Sector D = Unit 4
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all shrink-0 ${
                      selectedUnit === 3
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
                        : isUnitUnlocked(3) 
                          ? 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                          : 'opacity-30 cursor-not-allowed grayscale text-slate-500'
                    }`}
                  >
                    <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full ${selectedUnit === 3 ? 'bg-amber-400 animate-pulse' : 'bg-slate-600'}`} />
                    <div className="flex flex-col items-start leading-none">
                      <span className="text-xs lg:text-sm opacity-50 tracking-widest font-mono uppercase">Sector</span>
                      <span className="text-sm lg:text-base font-black tracking-wider uppercase">Delta</span>
                    </div>
                  </button>
                </footer>
              </main>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}

export default function MissionsPage() {
  return (
    <div className="bg-slate-950 min-h-screen w-full">
      <Suspense fallback={<div className="flex items-center justify-center h-full text-slate-400">Loading Mission Intel...</div>}>
        <MissionsContent />
      </Suspense>
    </div>
  );
}
