"use client";

import React, { useState, useEffect } from 'react';
import { useCurrentUser } from "@/hooks/use-current-user";
import { useI18n } from "@/providers/i18n-provider";
import { useUI } from "@/context/UIContext";
import { Locale, AVAILABLE_LOCALES } from "@/lib/i18n";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Settings, User, Monitor, Globe, Save, Terminal, Shield, Zap, Eye, EyeOff } from 'lucide-react';

const TRACK_PREFERENCE_KEY = "sproutly-track-preference";

export default function UnifiedSettings() {
  const { user, isLoading } = useCurrentUser();
  const { locale, setLocale, t } = useI18n();
  const { 
    neonVFX, setNeonVFX, 
    scanlineEffect, setScanlineEffect, 
    reducedMotion, setReducedMotion, 
    focusMode, setFocusMode 
  } = useUI();
  const [trackPreference, setTrackPreference] = useState<"python" | "sql" | "none">("none");
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Load track preference (not in UIContext)
      const savedTrack = localStorage.getItem(TRACK_PREFERENCE_KEY);
      if (savedTrack === 'python' || savedTrack === 'sql') {
        setTrackPreference(savedTrack);
      }
      
      setNotifications(localStorage.getItem('sproutly-notifications') !== 'false');
    }
  }, []);

  const saveSettings = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('sproutly-notifications', String(notifications));
      // Other settings are saved automatically by UIContext
    }
  };

  const handleTrackChange = (track: "python" | "sql" | "none") => {
    setTrackPreference(track);
    if (typeof window !== 'undefined') {
      track === "none" ? localStorage.removeItem(TRACK_PREFERENCE_KEY) : localStorage.setItem(TRACK_PREFERENCE_KEY, track);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <Settings className="w-6 h-6 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full p-6 lg:p-10 flex flex-col gap-8 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', 
            backgroundSize: '30px 30px',
            opacity: 0.1
          }} 
        />
      </div>

      {/* Integrated Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-white/5 pb-6 relative z-10"
      >
        <div>
          <h1 className="text-3xl lg:text-4xl font-black italic tracking-tighter text-white uppercase">
            {t.sidebar.system} <span className="text-purple-500">Config</span>
          </h1>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] mt-1">
            Console_ID: {user?.username || 'agent'} // Status: Ready
          </p>
        </div>
        <button 
          onClick={saveSettings}
          className="px-6 py-2.5 bg-purple-600 rounded-xl text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2 hover:bg-purple-500 transition-all shadow-lg shadow-purple-500/20 active:scale-95 group"
        >
          <Save size={14} className="group-hover:rotate-12 transition-transform" /> {t.common.save}
        </button>
      </motion.header>

      {/* Unified Grid Layout */}
      <div className="grid grid-cols-12 gap-6 relative z-10">
        
        {/* Left Column: Identity & Language */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-12 lg:col-span-5 space-y-6"
        >
          {/* Neural Identity */}
          <GlassCard>
            <SectionLabel title={t.sidebar.neuralData} icon={<User size={14}/>} />
            <div className="space-y-4 mt-5">
              <SimpleInput label="Email" value={user?.email || 'Not set'} />
              <SimpleInput label={t.profile.myProfile} value={user?.displayName || 'Agent'} />
              <SimpleInput label="Neural_ID" value={`@${user?.username || 'agent'}`} />
            </div>
          </GlassCard>

          {/* System Language */}
          <GlassCard>
            <SectionLabel title={t.settings.interfaceLanguage} icon={<Globe size={14}/>} />
            <div className="flex flex-col sm:flex-row gap-2 mt-5">
              {AVAILABLE_LOCALES.map((lang) => (
                <button 
                  key={lang.code} 
                  onClick={() => setLocale(lang.code)}
                  className={`flex-1 py-3 px-4 rounded-xl text-[10px] font-bold uppercase border transition-all ${
                    locale === lang.code 
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/20' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {lang.flag} {lang.nativeName}
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Learning Track */}
          <GlassCard>
            <SectionLabel title={t.nav.learningTrack} icon={<Terminal size={14}/>} />
            <div className="flex gap-2 mt-5">
              {[
                { id: 'none', label: 'Auto', icon: '🎯' },
                { id: 'python', label: 'Python', icon: '🐍' },
                { id: 'sql', label: 'SQL', icon: '📊' },
              ].map((track) => (
                <button 
                  key={track.id} 
                  onClick={() => handleTrackChange(track.id as "python" | "sql" | "none")}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase border transition-all ${
                    trackPreference === track.id 
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/20' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {track.icon} {track.label}
                </button>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Right Column: Preferences & Security */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-12 lg:col-span-7 space-y-6"
        >
          {/* Interface Preferences */}
          <GlassCard accentColor="purple">
            <SectionLabel title={t.settings.preferences} icon={<Monitor size={14}/>} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              <ToggleOption 
                label="Neon VFX" 
                desc="High-fidelity pulse and glow effects" 
                active={neonVFX} 
                onChange={setNeonVFX}
                icon={<Zap size={12} />}
              />
              <ToggleOption 
                label={t.settings.scanlineEffect} 
                desc="Retro CRT scanline overlay" 
                active={scanlineEffect} 
                onChange={setScanlineEffect}
                icon={<Terminal size={12} />}
              />
              <ToggleOption 
                label={t.settings.notifications} 
                desc={t.dashboard.keepItUp}
                active={notifications} 
                onChange={setNotifications} 
              />
              <ToggleOption 
                label={t.settings.reducedMotion} 
                desc="Disable heavy animations" 
                active={reducedMotion} 
                onChange={setReducedMotion}
              />
              <ToggleOption 
                label={t.settings.focusMode} 
                desc="Minimal UI during missions" 
                active={focusMode} 
                onChange={setFocusMode}
                icon={focusMode ? <EyeOff size={12} /> : <Eye size={12} />}
              />
              <ToggleOption 
                label={t.settings.dailyGoal} 
                desc={t.dashboard.startYourStreak}
                active={true} 
                onChange={() => {}} 
              />
            </div>

            {/* Sub-Pref Section */}
            <div className="mt-6 pt-6 border-t border-white/5">
               <div className="flex items-center gap-2 mb-2">
                 <Shield size={10} className="text-slate-500"/>
                 <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Experimental Neural Filters</span>
               </div>
               <div className="flex gap-2">
                  <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-purple-500" 
                      animate={{ width: ["20%", "80%", "20%"] }} 
                      transition={{ duration: 5, repeat: Infinity }}
                    />
                  </div>
               </div>
            </div>
          </GlassCard>
          
          {/* Security Status */}
          <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-[2rem] p-6 lg:p-8 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield size={80} className="text-emerald-400" />
            </div>
            <SectionLabel title="Security Status" icon={<Shield size={14} className="text-emerald-400" />} color="emerald" />
            <p className="text-[10px] font-mono text-slate-400 leading-relaxed mt-4 max-w-md">
              All neural data transmissions encrypted. Identity matrix secured with biometric verification. SSL/TLS 1.3 Active.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-tighter font-bold">Systems Optimal // No Breaches Detected</span>
            </div>
          </div>

          {/* Build Info */}
          <div className="p-5 border border-dashed border-white/10 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 opacity-60 hover:opacity-100 transition-opacity group">
             <span className="text-[9px] font-mono text-slate-500">BUILD_VERSION: 2.0.1-STABLE // UNIT_ID: {user?._id?.toString().slice(-8) || 'SYSTEM'}</span>
             <span className="text-[9px] font-mono text-slate-500 uppercase cursor-pointer hover:text-purple-400 transition-colors flex items-center gap-1">
               <Zap size={10} className="group-hover:animate-bounce" /> Request Neural Support
             </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Sub-components
const GlassCard = ({ children, accentColor = "purple" }: { children: React.ReactNode; accentColor?: string }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-white/5 border border-white/10 rounded-[2rem] p-6 lg:p-8 backdrop-blur-md relative overflow-hidden active:scale-[0.99] transition-transform"
  >
    {/* Side accent like HUD */}
    <div className={`absolute left-0 top-1/4 bottom-1/4 w-1 rounded-r-full ${accentColor === 'purple' ? 'bg-purple-500 shadow-[0_0_8px_#a855f7]' : 'bg-blue-500 shadow-[0_0_8px_#3b82f6]'}`} />
    {children}
  </motion.div>
);

const SectionLabel = ({ title, icon, color = "purple" }: { title: string; icon: React.ReactNode; color?: string }) => (
  <div className={`flex items-center gap-3 ${color === "emerald" ? "text-emerald-400" : "text-purple-400"}`}>
    <div className={`p-1.5 rounded-lg ${color === "emerald" ? "bg-emerald-500/10" : "bg-purple-500/10"}`}>
      {icon}
    </div>
    <h3 className="text-xs font-black italic uppercase tracking-[0.2em]">{title}</h3>
  </div>
);

const SimpleInput = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-1 group">
    <label className="text-[9px] font-mono text-slate-500 uppercase ml-1 group-hover:text-slate-400 transition-colors uppercase tracking-widest">{label}</label>
    <div className="bg-white/5 border border-white/5 p-4 rounded-xl text-xs font-bold text-slate-300 italic truncate group-hover:bg-white/[0.07] transition-all">
      {value}
    </div>
  </div>
);

const ToggleOption = ({ label, desc, active, onChange, icon }: { label: string; desc: string; active: boolean; onChange: (val: boolean) => void; icon?: React.ReactNode }) => (
  <div 
    className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all cursor-pointer group" 
    onClick={() => onChange(!active)}
  >
    <div className="flex gap-3 items-start">
      {icon && <div className={`mt-0.5 ${active ? 'text-purple-400' : 'text-slate-600'}`}>{icon}</div>}
      <div>
        <p className={`text-[10px] font-black italic uppercase transition-colors ${active ? 'text-white' : 'text-slate-400'}`}>{label}</p>
        <p className="text-[8px] font-mono text-slate-500 uppercase leading-none mt-1">{desc}</p>
      </div>
    </div>
    <button 
      className={`w-10 h-5 rounded-full relative transition-all ${active ? 'bg-purple-600 shadow-[0_0_10px_rgba(168,85,247,0.4)]' : 'bg-slate-800'}`}
    >
      <motion.div 
        animate={{ x: active ? 22 : 4 }}
        className="absolute top-1 w-3 h-3 rounded-full bg-white shadow-sm"
      />
    </button>
  </div>
);
