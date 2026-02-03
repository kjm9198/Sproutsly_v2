// FILE: src/app/(marketing)/landing-page.tsx
// STATUS: Already updated with cyan/emerald scheme - ENHANCE WITH MORE EFFECTS
// LINES: 437 total (showing key sections)

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// NAVBAR (already cyan)
function Navbar({ lang, setLang, t }: { lang: Lang, setLang: (l: Lang) => void, t: any }) {
  const toggleLang = () => {
     if (lang === 'en') setLang('pl');
     else if (lang === 'pl') setLang('vn');
     else setLang('en');
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999] flex justify-between items-center px-8 py-6 bg-slate-950/80 backdrop-blur-xl border-b border-cyan-400/20">
      <div className="font-black tracking-tighter text-2xl uppercase text-slate-200">
        SPROUTLY<span className="text-cyan-400">.</span>
      </div>

      <div className="flex items-center gap-8">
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

// HERO SECTION (already cyan)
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

// BENTO SECTION (already cyan with SECTOR labels)
function BentoSection({ t, onLevelSuccess }: { t: typeof CONTENT.en.bento, onLevelSuccess: () => void }) {
  return (
    <section id="bento-section" className="h-screen w-full p-6 pt-32 lg:p-12 lg:pt-36 flex flex-col snap-start snap-always overflow-hidden relative">
        <div className="absolute inset-0 bg-linear-to-tr from-slate-950 via-slate-950/95 to-cyan-400/5 pointer-events-none -z-10" />

        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 h-full w-full max-w-400 mx-auto pb-4">
            
            {/* BIG BOX A: THE GAME DEMO */}
            <BentoBox className="md:col-span-4 md:row-span-3 bg-slate-900/20 border-slate-800/50 relative group overflow-hidden flex flex-col items-center justify-center p-0 cursor-crosshair">
                 <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-0 group-hover:pointer-events-none">
                     <div className="w-12 h-12 mb-4 border border-cyan-400/30 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,1)]" />
                     </div>
                     <p className="text-[10px] text-cyan-400 uppercase tracking-[0.4em]">
                        SECTOR ALPHA // HOVER TO ACTIVATE
                     </p>
                </div>
                
                <div className="w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                    <Level4Demo /> 
                </div>
            </BentoBox>

            {/* BIG BOX B: MAIN MISSION EDITOR */}
            <BentoBox className="md:col-span-8 md:row-span-4 bg-slate-900/20 border-slate-800/50 p-0 flex flex-col relative overflow-hidden group cursor-crosshair">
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

// NOTE: Full file is 437 lines with more sections including:
// - FinalConversionPage with registration form
// - Mini game demos (Level4Demo, MiniDraggableMission)
// - Multi-language content (CONTENT object)
