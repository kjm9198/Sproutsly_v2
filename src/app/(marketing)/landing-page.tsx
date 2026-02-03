"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { MiniDraggableMission } from '@/components/landing/MiniDraggableMission';

import { SystemIntegratingScanner } from '@/components/landing/SystemScanner';
import { Level4Demo } from '@/components/landing/Level4Demo';

// ----------------------------------------------------------------------
// TYPES & CONTENT
// ----------------------------------------------------------------------

type Lang = 'en' | 'pl' | 'vn';

const CONTENT = {
  en: {
    hero: {
      title_1: "GROW",
      title_2: "TOGETHER",
      scroll: "Scroll to Initialize"
    },
    bento: {
      sub: "Module_02 // Mission_Integration",
      arena: {
        hover: "Connect to Neural Arena",
      },
      mission: {
        title: "Mini Mission",
      },
      levels: {
        status: "STATUS: ACTIVE",
        count: "80",
        desc: "Missions are strictly sequential. Python foundations to Data Engineering."
      },
      auth: {
        signin: "Sign In",
        join: "Join"
      }
    }
  },
  pl: {
    hero: {
      title_1: "ROSNĄĆ",
      title_2: "RAZEM",
      scroll: "Przewiń aby rozpocząć"
    },
    bento: {
      sub: "Moduł_02 // Integracja_Misji",
      arena: {
        hover: "Połącz z Areną Neuralną",
      },
      mission: {
        title: "Mini Misja",
      },
      levels: {
        status: "STATUS: AKTYWNY",
        count: "80",
        desc: "Misje są ściśle sekwencyjne. Od podstaw Pythona do Inżynierii Danych."
      },
      auth: {
        signin: "Zaloguj",
        join: "Dołącz"
      }
    }
  },
  vn: {
    hero: {
      title_1: "PHÁT TRIỂN",
      title_2: "CÙNG NHAU",
      scroll: "Cuộn để Khởi tạo"
    },
    bento: {
      sub: "Mô-đun_02 // Tích_hợp_Nhiệm_vụ",
      arena: {
        hover: "Kết nối Đấu trường",
      },
      mission: {
        title: "Nhiệm vụ Nhỏ",
      },
      levels: {
        status: "TRẠNG THÁI: HOẠT ĐỘNG",
        count: "80",
        desc: "Các nhiệm vụ theo trình tự nghiêm ngặt. Từ cơ bản Python đến Kỹ thuật Dữ liệu."
      },
      auth: {
        signin: "Đăng Nhập",
        join: "Tham Gia"
      }
    }
  }
};

// ----------------------------------------------------------------------
// PAGE 3: LEGAL & ROADMAP
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
// PAGE 3: FINAL CONVERSION (UNIFIED TERMINAL)
// ----------------------------------------------------------------------

interface Page3Props {
  isLevelComplete: boolean;
  onBackToGame: () => void;
}

function FinalConversionPage({ isLevelComplete, onBackToGame }: Page3Props) {
  return (
    <section className="h-screen w-full snap-start flex flex-col items-center justify-center bg-background relative overflow-hidden p-6 lg:p-12 pt-32">
      
      {/* Dynamic Background Glow: Cyan if success, Dimmed if pending */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-125 blur-[150px] rounded-full pointer-events-none transition-colors duration-1000 ${isLevelComplete ? 'bg-cyan-400/20' : 'bg-slate-800/20'}`} />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center z-10">
        
        {/* LEFT COLUMN: Mission Status / Context */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {isLevelComplete ? (
              <div className="space-y-4">
                <span className="text-emerald-400 text-xs tracking-[0.4em] uppercase">SECTOR GAMMA // STATUS: VERIFIED</span>
                <h2 className="text-[6vw] font-black uppercase leading-[0.85] text-slate-200">
                  LEVEL 04 <br/> <span className="text-cyan-400">COMPLETE</span>
                </h2>
                <p className="text-slate-500 text-xs uppercase tracking-widest max-w-sm">
                  Your progress is cached. Establish your Neural Link to save 450 XP and unlock the next module.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="text-slate-700 text-xs tracking-[0.4em] uppercase">STATUS: GUEST_ACCESS</span>
                <h2 className="text-[6vw] font-black uppercase leading-[0.85] text-slate-800">
                  GROW <br/> TOGETHER
                </h2>
                <p className="text-slate-500 text-xs uppercase tracking-widest max-w-sm">
                  Join the SPROUTSLY sequence. You can complete your missions at any time from your dashboard.
                </p>
              </div>
            )}
          </motion.div>

          {/* Mission Stats (Fills the "Missing" space) */}
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-slate-900/30 border border-slate-800/50 p-6 rounded-sm">
                <div className="text-[10px] text-slate-500 uppercase mb-2">Current XP</div>
                <div className={`text-3xl font-black ${isLevelComplete ? 'text-cyan-400' : 'text-slate-800'}`}>
                  {isLevelComplete ? '450' : '000'}
                </div>
             </div>
             <div className="bg-slate-900/30 border border-slate-800/50 p-6 rounded-sm">
                <div className="text-[10px] text-slate-500 uppercase mb-2">Total Modules</div>
                <div className="text-3xl font-black text-slate-400">80</div>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: The Registration Terminal (Always Available) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-slate-900/20 border border-slate-800/50 backdrop-blur-3xl rounded-sm p-10 lg:p-12 shadow-2xl relative"
        >
          {/* Header for the Terminal */}
          <div className="flex items-center justify-between mb-10 border-b border-slate-800 pb-6">
            <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <div className="w-2 h-2 rounded-full bg-green-500/50" />
            </div>
            <span className="text-[10px] text-slate-700 uppercase tracking-widest">PROFILE_INIT</span>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] text-cyan-400 uppercase tracking-widest ml-2 block">ACCESS_ID</label>
              <input 
                type="text" 
                placeholder="choose_username" 
                className="w-full bg-slate-900/40 border border-slate-800 rounded-sm px-6 py-4 focus:border-cyan-400/50 focus:bg-cyan-400/5 outline-none transition-all text-sm text-slate-200 placeholder:text-slate-700" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-cyan-400 uppercase tracking-widest ml-2 block">NEURAL_LINK</label>
              <input 
                type="email" 
                placeholder="email@address.com" 
                className="w-full bg-slate-900/40 border border-slate-800 rounded-sm px-6 py-4 focus:border-cyan-400/50 focus:bg-cyan-400/5 outline-none transition-all text-sm text-slate-200 placeholder:text-slate-700" 
              />
            </div>

            <button className="w-full py-5 bg-cyan-400 text-slate-950 font-black uppercase tracking-[0.2em] rounded-sm hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all mt-4 cursor-pointer">
              INITIALIZE PROFILE
            </button>
          </form>

          {isLevelComplete && (
            <div className="mt-6 flex items-center justify-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shadow-[0_0_10px_rgba(52,211,153,1)]" />
               <span className="text-[10px] text-emerald-400 uppercase tracking-widest">BONUS PROGRESS DETECTED</span>
            </div>
          )}
        </motion.div>

      </div>

      {/* FOOTER */}
      <footer className="absolute bottom-10 left-12 right-12 flex justify-between items-center border-t border-slate-800 pt-8 opacity-40">
        <div className="text-[10px] uppercase tracking-widest text-slate-500">SPROUTSLY // GROW TOGETHER</div>
        <div className="flex gap-6 text-[10px] uppercase tracking-widest text-slate-500">
            <span>© 2026</span>
            <Link href="/tos" className="hover:text-cyan-400 transition-colors">Terms</Link>
        </div>
      </footer>
    </section>
  );
}

// ----------------------------------------------------------------------
// MAIN LAYOUT
// ----------------------------------------------------------------------

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const t = CONTENT[lang];

  const handleBackToGame = () => {
    document.getElementById('bento-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className="relative h-screen w-full bg-background overflow-hidden">
        {/* SCROLL CONTAINER */}
        <main className="relative h-full w-full overflow-y-scroll snap-y snap-mandatory text-foreground scroll-smooth">
            <Navbar lang={lang} setLang={setLang} t={t} />
            <HeroSection t={t.hero} />
            <BentoSection t={t.bento} onLevelSuccess={() => setIsLevelComplete(true)} />
            <FinalConversionPage isLevelComplete={isLevelComplete} onBackToGame={handleBackToGame} />
        </main>
    </div>
  );
}

// ----------------------------------------------------------------------
// NAVBAR
// ----------------------------------------------------------------------

function Navbar({ lang, setLang, t }: { lang: Lang, setLang: (l: Lang) => void, t: any }) {
  const toggleLang = () => {
     if (lang === 'en') setLang('pl');
     else if (lang === 'pl') setLang('vn');
     else setLang('en');
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999] flex justify-between items-center px-8 py-6 bg-slate-950/80 backdrop-blur-xl border-b border-cyan-400/20">
      {/* Logo */}
      <div className="font-black tracking-tighter text-2xl uppercase text-slate-200">
        SPROUTLY<span className="text-cyan-400">.</span>
      </div>

      {/* Funnel Actions */}
      <div className="flex items-center gap-8">
        {/* Language Cycler */}
        <button 
          onClick={toggleLang}
          className="text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors cursor-pointer w-12 text-center"
        >
          [{lang.toUpperCase()}]
        </button>

        <Link 
          href="/auth/sign-in" 
          className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-cyan-400 transition-colors px-2"
        >
          {t.bento.auth.signin}
        </Link>
        <Link
            href="/auth/sign-up"
            className="px-8 py-3 bg-cyan-400 text-slate-950 text-sm font-black uppercase tracking-widest rounded-sm hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all"
        >
            {t.bento.auth.join}
        </Link>
      </div>
    </nav>
  )
}

// ----------------------------------------------------------------------
// PAGE 1: HERO
// ----------------------------------------------------------------------

function HeroSection({ t }: { t: typeof CONTENT.en.hero }) {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative snap-start snap-always pt-20">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-cyan-400/10 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-[12vw] font-black tracking-tighter text-slate-200 uppercase leading-none text-center z-10"
      >
        {t.title_1} <br/> <span className="text-cyan-400 text-[14vw]">{t.title_2}</span>
      </motion.h1>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4"
      >
        <p className="text-[10px] text-slate-500 uppercase tracking-[0.5em]">{t.scroll}</p>
        <div className="h-12 w-px bg-linear-to-b from-cyan-400 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}

// ----------------------------------------------------------------------
// PAGE 2: BENTO GRID
// ----------------------------------------------------------------------

function BentoSection({ t, onLevelSuccess }: { t: typeof CONTENT.en.bento, onLevelSuccess: () => void }) {
  // Added pt-28 to clear fixed navbar
  return (
    <section id="bento-section" className="h-screen w-full p-6 pt-32 lg:p-12 lg:pt-36 flex flex-col snap-start snap-always overflow-hidden relative">
        <div className="absolute inset-0 bg-linear-to-tr from-slate-950 via-slate-950/95 to-cyan-400/5 pointer-events-none -z-10" />

        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 h-full w-full max-w-400 mx-auto pb-4">
            
            {/* BIG BOX A: THE GAME DEMO (Hover to Activate) */}
            <BentoBox className="md:col-span-4 md:row-span-3 bg-slate-900/20 border-slate-800/50 relative group overflow-hidden flex flex-col items-center justify-center p-0 cursor-crosshair">
                 
                 {/* Hover Overlay State */}
                 <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-0 group-hover:pointer-events-none">
                     <div className="w-12 h-12 mb-4 border border-cyan-400/30 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,1)]" />
                     </div>
                     <p className="text-[10px] text-cyan-400 uppercase tracking-[0.4em]">
                        SECTOR ALPHA // HOVER TO ACTIVATE
                     </p>
                </div>
                
                {/* The Actual Game Component */}
                <div className="w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                    <Level4Demo /> 
                </div>
            </BentoBox>

            {/* BIG BOX B: MAIN MISSION EDITOR (Playable) */}
            <BentoBox className="md:col-span-8 md:row-span-4 bg-slate-900/20 border-slate-800/50 p-0 flex flex-col relative overflow-hidden group cursor-crosshair">
                 {/* Hover Overlay State */}
                 <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-0 group-hover:pointer-events-none">
                     <div className="w-12 h-12 mb-4 border border-cyan-400/30 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,1)]" />
                     </div>
                     <p className="text-[10px] text-cyan-400 uppercase tracking-[0.4em]">
                        SECTOR BETA // HOVER TO ACTIVATE
                     </p>
                </div>

                <div className="absolute top-6 left-8 z-10 flex items-center gap-3 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,1)]" />
                    <h4 className="text-xs font-black uppercase text-slate-500 flex items-center gap-2">
                        {t.mission.title} <span className="text-slate-800">{'//'}</span> LIVE DEMO
                    </h4>
                </div>
                
                <div className="flex-1 w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                    <MiniDraggableMission onSuccess={onLevelSuccess} />
                </div>
            </BentoBox>

            {/* BIG BOX C: 80 LEVELS */}
            <BentoBox className="md:col-span-4 md:row-span-3 bg-cyan-400/5 border-cyan-400/20 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <span className="text-[10px] text-cyan-400 uppercase tracking-widest">{t.levels.status}</span>
                    <span className="text-5xl font-black text-slate-200">{t.levels.count}</span>
                </div>
                
                <p className="text-xs text-slate-500 uppercase leading-relaxed max-w-50">
                    {t.levels.desc}
                </p>

                {/* Minimalist 80-dot progress bar */}
                <div className="flex flex-wrap gap-1 content-end opacity-30 mt-4">
                    {[...Array(80)].map((_, i) => (
                        <div 
                            key={i} 
                            className={`h-1 w-1 rounded-full shrink-0 ${i < 20 ? 'bg-cyan-400 shadow-[0_0_5px_rgba(34,211,238,0.5)]' : 'bg-slate-700'}`} 
                        />
                    ))}
                </div>
            </BentoBox>

             {/* STATS FILLER (bottom row) */}
            <BentoBox className="md:col-span-8 md:row-span-2 bg-slate-900/20 border-slate-800/50 p-8 flex items-center justify-between">
                <StatBit label="Students" value="1.2k" />
                <StatBit label="Uptime" value="99.9%" />
                <StatBit label="Global Rank" value="#42" />
            </BentoBox>

        </div>
    </section>
  );
}

function BentoBox({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-sm border hover:border-cyan-400/30 transition-colors duration-500 overflow-hidden ${className}`}
        >
            {children}
        </motion.div>
    )
}

function StatBit({ label, value }: { label: string, value: string }) {
    return (
        <div className="text-center px-10 border-r border-slate-800 last:border-0 w-full">
            <div className="text-3xl font-black tracking-tighter text-slate-200 mb-1">{value}</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-500">{label}</div>
        </div>
    )
}
