"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Terminal, 
  Gamepad2, 
  Keyboard, 
  Box, 
  Zap, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';

// ----------------------------------------------------------------------
// TYPES & CONTENT
// ----------------------------------------------------------------------

type Lang = 'en';

const CONTENT = {
  en: {
    hero: {
      title_1: "GROW",
      title_2: "TOGETHER",
      scroll: "SCROLL TO INITIALIZE"
    },
    modules: {
      title: "MASTER THE CODE",
      mission: {
        title: "LEARN PROTOCOLS",
        desc: "Interactive coding missions."
      },
      game: {
        title: "SOLVE LOGIC",
        desc: "Visual puzzle algorithms."
      },
      type: {
        title: "NEURAL SPEED",
        desc: "High-velocity syntax drills."
      },
      lab: {
        title: "SANDBOX LAB",
        desc: "Unrestricted Python environment."
      }
    },
    pricing: {
      title: "UPGRADE SYSTEM",
      free: {
        name: "CADET",
        price: "$0",
        features: ["Access to Sector Alpha", "Basic Missions", "Public Profile"]
      },
      pro: {
        name: "COMMANDER",
        price: "$12",
        features: ["All Sectors Unlocked", "Advanced Game Hub", "Private Sandbox", "Priority Support"]
      },
      cta: "INITIALIZE UPGRADE"
    }
  }
};

// ----------------------------------------------------------------------
// PAGE 3: PRICING / UPGRADE
// ----------------------------------------------------------------------

function PricingPage() {
  const t = CONTENT.en.pricing;

  return (
    <section className="h-screen w-full snap-start flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden p-6 lg:p-12 pt-32">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-slate-200 mb-4">
          {t.title}
        </h2>
        <div className="h-1 w-24 bg-emerald-500 mx-auto rounded-full" />
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 w-full max-w-5xl z-10">
        
        {/* FREE PLAN */}
        <motion.div 
          whileHover={{ y: -8 }}
          className="flex-1 bg-slate-900/40 border border-slate-800 p-8 lg:p-10 rounded-lg backdrop-blur-sm hover:border-slate-700 transition-all group"
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-2">{t.free.name}</h3>
              <div className="text-3xl font-black text-slate-200">{t.free.price}</div>
            </div>
            <div className="p-3 bg-slate-800 rounded-lg">
              <Zap className="w-6 h-6 text-slate-500" />
            </div>
          </div>
          <ul className="space-y-4 mb-10">
            {t.free.features.map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-400 text-sm font-mono">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                {feat}
              </li>
            ))}
          </ul>
          <Link href="/auth/sign-up?plan=free" className="block w-full py-4 text-center border border-slate-700 text-slate-300 font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition-all rounded-sm">
            ACCESS TERMINAL
          </Link>
        </motion.div>

        {/* PRO PLAN */}
        <motion.div 
           whileHover={{ y: -8 }}
           className="flex-1 bg-slate-900/60 border border-emerald-500/30 p-8 lg:p-10 rounded-lg backdrop-blur-sm relative overflow-hidden group shadow-[0_0_40px_rgba(16,185,129,0.05)] hover:shadow-[0_0_60px_rgba(16,185,129,0.1)] transition-all"
        >
          <div className="absolute top-0 right-0 p-4">
             <div className="bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
               RECOMMENDED
             </div>
          </div>

          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-xl font-bold text-emerald-400 uppercase tracking-widest mb-2">{t.pro.name}</h3>
              <div className="text-3xl font-black text-white">{t.pro.price}<span className="text-sm text-slate-500 font-normal"> / MO</span></div>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <Zap className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <ul className="space-y-4 mb-10">
            {t.pro.features.map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-emerald-100/80 text-sm font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {feat}
              </li>
            ))}
          </ul>
          <Link href="/auth/sign-up?plan=pro" className="block w-full py-4 text-center bg-emerald-500 text-slate-950 font-black uppercase tracking-widest text-xs hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] transition-all rounded-sm shine-effect">
            {t.cta}
          </Link>
        </motion.div>

      </div>

      {/* FOOTER */}
      <footer className="absolute bottom-6 left-0 right-0 text-center opacity-30">
        <div className="text-[10px] uppercase tracking-widest text-slate-500">
           SECURE CONNECTION // ENCRYPTED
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
  // Removed unused state
  // const [isLevelComplete, setIsLevelComplete] = useState(false);
  const t = CONTENT[lang];
  
  return (
    <div className="relative h-screen w-full bg-slate-950 overflow-hidden text-slate-200 selection:bg-emerald-500/30">
        {/* SCROLL CONTAINER */}
        <main className="relative h-full w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar">
            <Navbar t={t} />
            <HeroSection t={t.hero} />
            <ModulesSection t={t.modules} />
            <PricingPage />
        </main>
    </div>
  );
}

// ----------------------------------------------------------------------
// NAVBAR
// ----------------------------------------------------------------------

function Navbar({ t }: { t: any }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999] flex justify-between items-center px-6 lg:px-12 py-6 bg-slate-950/90 backdrop-blur-xl border-b border-emerald-500/10">
      {/* Logo */}
      <div className="font-black tracking-tighter text-2xl uppercase text-slate-200 flex items-center gap-2">
        <div className="w-3 h-3 bg-emerald-500 rounded-sm animate-pulse" />
        SPROUTLY
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6 lg:gap-8">
        <Link 
          href="/auth/sign-in" 
          className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-emerald-400 transition-colors hidden md:block"
        >
          LOG_IN
        </Link>
        <Link
            href="/subscribe"
            className="px-6 py-2.5 bg-emerald-500 text-slate-950 text-xs font-black uppercase tracking-widest rounded-sm hover:shadow-[0_0_20px_rgba(52,211,153,0.4)] transition-all flex items-center gap-2"
        >
            <Zap className="w-3 h-3 fill-slate-950" />
            UPGRADE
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-[12vw] font-black tracking-tighter text-slate-200 uppercase leading-none text-center z-10"
      >
        {t.title_1} <br/> <span className="text-purple-400 text-[14vw]">{t.title_2}</span>
      </motion.h1>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4"
      >
        <p className="text-[10px] text-slate-500 uppercase tracking-[0.5em]">{t.scroll}</p>
        <div className="h-12 w-px bg-linear-to-b from-purple-400 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}

// ----------------------------------------------------------------------
// PAGE 2: MODULES (THE BIG FOUR)
// ----------------------------------------------------------------------

function ModulesSection({ t }: { t: typeof CONTENT.en.modules }) {
  return (
    <section id="modules-section" className="h-screen w-full snap-start snap-always flex flex-col items-center justify-center p-6 lg:p-12 relative overflow-hidden bg-slate-950">
        
        {/* BIG TITLE */}
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 relative z-10"
        >
            <h2 className="text-[8vw] lg:text-[5vw] font-black uppercase leading-none tracking-tighter text-slate-200">
                {t.title}
            </h2>
            <div className="absolute -inset-10 bg-emerald-500/10 blur-[100px] pointer-events-none rounded-full" />
        </motion.div>

        {/* 2x2 BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 w-full max-w-5xl h-full max-h-[60vh] z-10">
            
            {/* 1. MISSIONS */}
            <ModuleCard 
                icon={Box} 
                title={t.mission.title} 
                desc={t.mission.desc}
                bgClass="bg-emerald-500/5 hover:bg-emerald-500/10"
                borderClass="border-emerald-500/20 hover:border-emerald-500/40"
                iconColor="text-emerald-400"
            />

            {/* 2. GAME HUB */}
            <ModuleCard 
                icon={Gamepad2} 
                title={t.game.title} 
                desc={t.game.desc}
                bgClass="bg-slate-900/40 hover:bg-slate-900/60"
                borderClass="border-slate-800 hover:border-emerald-500/40"
                iconColor="text-purple-400"
            >
                {/* Visual Hint for Game */}
                <div className="absolute right-4 top-4 hidden lg:grid grid-cols-3 gap-1 opacity-20">
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                    <div className="w-2 h-2 bg-slate-700 rounded-full" />
                    <div className="w-2 h-2 bg-slate-700 rounded-full" />
                    <div className="w-2 h-2 bg-slate-700 rounded-full" />
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                    <div className="w-2 h-2 bg-slate-700 rounded-full" />
                </div>
            </ModuleCard>

            {/* 3. TYPEWRITER */}
            <ModuleCard 
                icon={Keyboard} 
                title={t.type.title} 
                desc={t.type.desc}
                bgClass="bg-slate-900/40 hover:bg-slate-900/60"
                borderClass="border-slate-800 hover:border-emerald-500/40"
                iconColor="text-amber-400"
            />

            {/* 4. PLAYGROUND */}
            <ModuleCard 
                icon={Terminal} 
                title={t.lab.title} 
                desc={t.lab.desc}
                bgClass="bg-slate-900/40 hover:bg-slate-900/60"
                borderClass="border-slate-800 hover:border-emerald-500/40"
                iconColor="text-blue-400"
            >
                <div className="absolute right-6 bottom-6 hidden lg:block font-mono text-[10px] text-slate-600">
                    &gt; python3 init.py
                </div>
            </ModuleCard>

        </div>
    </section>
  );
}

function ModuleCard({ 
    icon: Icon, 
    title, 
    desc, 
    bgClass, 
    borderClass, 
    iconColor,
    children
}: { 
    icon: any, 
    title: string, 
    desc: string, 
    bgClass: string, 
    borderClass: string,
    iconColor: string,
    children?: React.ReactNode 
}) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className={`relative p-8 lg:p-10 rounded-lg border backdrop-blur-sm flex flex-col justify-between cursor-pointer group transition-all duration-300 ${bgClass} ${borderClass}`}
        >
            <div className={`p-3 rounded-lg w-fit mb-6 bg-slate-950/50 border border-white/5`}>
                <Icon className={`w-8 h-8 lg:w-10 lg:h-10 ${iconColor}`} />
            </div>

            <div>
                <h3 className="text-xl lg:text-2xl font-black uppercase tracking-widest text-slate-200 mb-2 group-hover:text-white transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-slate-500 font-mono group-hover:text-slate-400 transition-colors">
                    {desc}
                </p>
            </div>

            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-5 h-5 text-slate-400" />
            </div>
            
            {children}
        </motion.div>
    )
}
