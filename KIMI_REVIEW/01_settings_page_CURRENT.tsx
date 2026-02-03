// FILE: src/app/(dashboard)/settings/page.tsx
// STATUS: NEEDS COLOR SCHEME UPDATE (purple → cyan)
// LINES: 313 total

'use client';

import { motion } from 'framer-motion';
import { User, Palette, Shield, Zap, Eye, EyeOff, Volume2, VolumeX, Globe, Languages, ChevronDown, Code } from 'lucide-react';
import { useUIContext } from '@/context/UIContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { trackConfig, type TrackId, getTrackById } from '@/lib/tracks';
import { useI18n } from '@/providers/i18n-provider';
import { LANGUAGES, LANGUAGE_OPTIONS } from '@/lib/language-config';
import { useState } from 'react';

export default function SettingsPage() {
  const { soundEnabled, setSoundEnabled, focusMode, setFocusMode } = useUIContext();
  const user = useQuery(api.functions.getCurrentUser);
  const { t, locale, setLocale } = useI18n();
  const [trackId, setTrackId] = useState<TrackId>("python-foundations");
  const track = getTrackById(trackId);

  return (
    <div className="h-screen w-full bg-slate-950 relative overflow-y-auto">
      {/* Background Terminal Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />
      
      <div className="container mx-auto px-6 py-12 relative z-10 max-w-5xl">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]" />
            <h1 className="text-xl font-black uppercase tracking-[0.3em] text-slate-200">
              {t.settings.title}
            </h1>
          </div>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-5">
            {t.settings.subtitle || "CONFIGURE NEURAL PREFERENCES // USER_PROFILE SETTINGS"}
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Profile Info */}
          <GlassCard>
            <SectionLabel title={t.settings.profile} icon={<User size={14} className="text-cyan-400" />} />
            <div className="mt-6 space-y-4">
              <SimpleInput label={t.settings.username} value={user?.username || "Agent"} />
              <SimpleInput label={t.settings.email} value={user?.email || "secured@system.net"} />
            </div>
          </GlassCard>

          {/* Track Selection */}
          <GlassCard>
            <SectionLabel title="Learning Track" icon={<Code size={14} className="text-cyan-400" />} />
            <p className="text-[9px] font-mono text-slate-500 uppercase mt-2 tracking-widest">
              SELECT PRIMARY NEURAL PATHWAY
            </p>
            
            <ToggleGroup 
              value={trackId}
              onValueChange={(val) => val && setTrackId(val as TrackId)}
              type="single"
              className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6"
            >
              {Object.entries(trackConfig).map(([id, cfg]) => (
                <ToggleGroupItem 
                  key={id} 
                  value={id}
                  className={`p-4 border-2 rounded-2xl transition-all h-auto flex flex-col items-start gap-1 ${
                    trackId === id 
                      ? 'bg-purple-600/10 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className={`text-xl ${trackId === id ? 'text-purple-400' : 'text-slate-500'}`}>
                    {cfg.icon}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${trackId === id ? 'text-white' : 'text-slate-400'}`}>
                    {cfg.label}
                  </span>
                  <span className="text-[8px] font-mono text-slate-500 uppercase">
                    {cfg.description}
                  </span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>

            {track && (
              <div className="mt-6 p-4 bg-purple-950/20 border border-purple-500/20 rounded-xl">
                <p className="text-[9px] font-mono text-purple-400 uppercase tracking-widest mb-2">ACTIVE TRACK STATUS</p>
                <p className="text-[10px] text-slate-300 leading-relaxed">
                  {track.description}
                </p>
              </div>
            )}
          </GlassCard>

          {/* Language Selection */}
          <GlassCard accentColor="blue">
            <SectionLabel title={t.settings.language} icon={<Globe size={14} className="text-blue-400" />} color="blue" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {LANGUAGE_OPTIONS.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLocale(lang.code)}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                    locale === lang.code
                      ? 'bg-blue-600/10 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.2)]'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <span className={`text-[9px] font-black uppercase tracking-wider ${locale === lang.code ? 'text-blue-400' : 'text-slate-500'}`}>
                    {lang.name}
                  </span>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Preferences */}
          <GlassCard>
            <SectionLabel title={t.settings.preferences} icon={<Palette size={14} className="text-purple-400" />} />
            
            <div className="mt-6 space-y-3">
              <ToggleOption 
                label={t.settings.soundEffects} 
                desc="Audio feedback for actions" 
                active={soundEnabled} 
                onChange={setSoundEnabled}
                icon={soundEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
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
