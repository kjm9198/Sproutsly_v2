// FILE: src/app/(dashboard)/settings/page.tsx
// UPDATED: 2026-02-03 - Tech Lead Approved
// CHANGES: Full terminal aesthetic with cyan-400 primary, emerald-400 success,
//          scanline effects, matrix grid background, glow utilities

'use client';

import { motion } from 'framer-motion';
import { 
  User, Shield, Eye, EyeOff, Volume2, VolumeX, 
  Globe, Terminal, Activity
} from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { TRACKS, type Track } from '@/lib/tracks';
import { useI18n } from '@/providers/i18n-provider';
import { LANGUAGES, type InterfaceLanguage } from '@/lib/language-config';
import { useState, useCallback } from 'react';

// Local storage key for settings
const SETTINGS_KEY = 'sproutly-settings';

interface SettingsState {
  soundEnabled: boolean;
  focusMode: boolean;
  neonVFX: boolean;
  scanlineEffect: boolean;
}

const defaultSettings: SettingsState = {
  soundEnabled: true,
  focusMode: false,
  neonVFX: true,
  scanlineEffect: true,
};

// Load settings from localStorage (outside component to avoid setState in useEffect)
function loadSettings(): SettingsState {
  if (typeof window === 'undefined') return defaultSettings;
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // Ignore errors
  }
  return defaultSettings;
}

export default function SettingsPage() {
  const user = useQuery(api.functions.getCurrentUser);
  const { t, locale, setLocale } = useI18n();
  const [trackId, setTrackId] = useState<Track>("cs");
  const track = TRACKS[trackId];
  
  // Initialize settings synchronously
  const [settings, setSettings] = useState<SettingsState>(loadSettings);

  // Save settings to localStorage
  const updateSetting = useCallback(<K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings(prev => {
      const newSettings = { ...prev, [key]: value };
      if (typeof window !== 'undefined') {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
      }
      return newSettings;
    });
  }, []);

  return (
    <div className="h-screen w-full bg-slate-950 relative overflow-y-auto">
      {/* Terminal Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-30 z-50">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(34,211,238,0.015)_2px,rgba(34,211,238,0.015)_4px)]" />
      </div>

      {/* Background Terminal Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.02)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none opacity-60" />
      
      {/* Ambient Glow Effects */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-cyan-400/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-100 h-100 bg-emerald-400/5 blur-[120px] rounded-full pointer-events-none" />
      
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
              {t.settings?.title || 'SYSTEM CONFIG'}
            </h1>
          </div>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-5">
            CONFIGURE NEURAL PREFERENCES // USER_ID: {user?._id?.toString().slice(-8) || 'SYSTEM'}
          </p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Profile Info Card */}
          <GlassCard>
            <SectionLabel title="Agent Profile" icon={<User size={14} />} />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <SimpleInput label="Callsign" value={user?.username || "Agent"} />
              <SimpleInput label="Secure Channel" value={user?.email || "encrypted@system.net"} />
            </div>
            <div className="mt-4 flex items-center gap-6">
              <StatusBit label="STATUS" value="ACTIVE" color="emerald" />
              <StatusBit label="CLEARANCE" value="LEVEL 3" color="cyan" />
              <StatusBit label="MISSIONS" value={(user?.progress as { lessonsCompleted?: number } | undefined)?.lessonsCompleted?.toString() || "0"} color="cyan" />
            </div>
          </GlassCard>

          {/* Learning Track Selection */}
          <GlassCard>
            <SectionLabel title="Training Track" icon={<Terminal size={14} />} />
            <p className="text-[9px] font-mono text-slate-500 uppercase mt-2 tracking-widest">
              SELECT PRIMARY NEURAL PATHWAY // SECTOR ASSIGNMENT
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
              {Object.entries(TRACKS).map(([id, cfg]) => (
                <button
                  key={id}
                  onClick={() => setTrackId(id as Track)}
                  className={`p-4 border rounded-sm transition-all text-left ${
                    trackId === id 
                      ? 'bg-cyan-400/10 border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.2)]' 
                      : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className={`text-xl mb-2 ${trackId === id ? 'text-cyan-400' : 'text-slate-500'}`}>
                    {cfg.icon}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest block ${trackId === id ? 'text-slate-200' : 'text-slate-400'}`}>
                    {cfg.name}
                  </span>
                  <span className="text-[8px] font-mono text-slate-500 uppercase block mt-1">
                    {cfg.description}
                  </span>
                </button>
              ))}
            </div>

            {track && (
              <div className="mt-6 p-4 bg-cyan-400/5 border border-cyan-400/20 rounded-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Terminal size={12} className="text-cyan-400" />
                  <p className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest">ACTIVE TRACK STATUS</p>
                </div>
                <p className="text-[10px] text-slate-300 leading-relaxed">
                  {track.description}
                </p>
              </div>
            )}
          </GlassCard>

          {/* Language Selection */}
          <GlassCard>
            <SectionLabel title="Interface Language" icon={<Globe size={14} />} />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
              {Object.values(LANGUAGES).map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLocale(lang.code as InterfaceLanguage)}
                  className={`p-4 rounded-sm border transition-all flex flex-col items-center gap-2 ${
                    locale === lang.code
                      ? 'bg-cyan-400/10 border-cyan-400/50 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                      : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <span className={`text-[9px] font-black uppercase tracking-wider ${locale === lang.code ? 'text-cyan-400' : 'text-slate-500'}`}>
                    {lang.nativeName}
                  </span>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Preferences */}
          <GlassCard>
            <SectionLabel title="Neural Preferences" icon={<Activity size={14} />} />
            <div className="mt-6 space-y-4">
              <ToggleOption
                label="Sound FX"
                description="Enable audio feedback during training"
                enabled={settings.soundEnabled}
                onToggle={() => updateSetting('soundEnabled', !settings.soundEnabled)}
                iconOn={<Volume2 size={14} />}
                iconOff={<VolumeX size={14} />}
              />
              <ToggleOption
                label="Focus Mode"
                description="Minimize distractions during missions"
                enabled={settings.focusMode}
                onToggle={() => updateSetting('focusMode', !settings.focusMode)}
                iconOn={<Eye size={14} />}
                iconOff={<EyeOff size={14} />}
              />
              <ToggleOption
                label="Neon VFX"
                description="Enable glow effects and terminal aesthetics"
                enabled={settings.neonVFX}
                onToggle={() => updateSetting('neonVFX', !settings.neonVFX)}
                iconOn={<Shield size={14} />}
                iconOff={<Shield size={14} />}
              />
              <ToggleOption
                label="Scanline Effect"
                description="CRT terminal overlay effect"
                enabled={settings.scanlineEffect}
                onToggle={() => updateSetting('scanlineEffect', !settings.scanlineEffect)}
                iconOn={<Terminal size={14} />}
                iconOff={<Terminal size={14} />}
              />
            </div>
          </GlassCard>

          {/* Danger Zone */}
          <GlassCard variant="danger">
            <SectionLabel title="Danger Zone" icon={<Shield size={14} />} color="red" />
            <p className="text-[9px] font-mono text-slate-500 uppercase mt-2 tracking-widest">
              CAUTION // IRREVERSIBLE ACTIONS
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between p-4 border border-red-500/20 rounded-sm bg-red-500/5">
                <div>
                  <p className="text-[10px] font-black text-slate-200 uppercase tracking-wider">Reset Progress</p>
                  <p className="text-[9px] font-mono text-slate-500 mt-1">Clear all mission completion data</p>
                </div>
                <button className="px-4 py-2 bg-red-500/20 border border-red-500/30 text-red-400 text-[9px] font-black uppercase tracking-wider rounded-sm hover:bg-red-500/30 transition-all">
                  Reset
                </button>
              </div>
            </div>
          </GlassCard>

          {/* System Info Footer */}
          <div className="pt-6 border-t border-slate-800/50 flex items-center justify-between text-[9px] font-mono text-slate-600 uppercase tracking-widest">
            <span>SPROUTLY_SYSTEM_v2.0.26</span>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              <span>ALL SYSTEMS NOMINAL</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// =====================
// UI Components
// =====================

function GlassCard({ 
  children, 
  variant = 'default' 
}: { 
  children: React.ReactNode; 
  variant?: 'default' | 'danger' 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`p-6 rounded-sm border backdrop-blur-xl ${
        variant === 'danger' 
          ? 'bg-red-500/5 border-red-500/20' 
          : 'bg-slate-900/50 border-slate-800/50'
      }`}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ 
  title, 
  icon, 
  color = 'cyan' 
}: { 
  title: string; 
  icon: React.ReactNode; 
  color?: 'cyan' | 'red' 
}) {
  const colorClass = color === 'red' ? 'text-red-400' : 'text-cyan-400';
  return (
    <div className="flex items-center gap-2">
      <span className={colorClass}>{icon}</span>
      <h2 className={`text-[11px] font-black uppercase tracking-[0.2em] ${colorClass}`}>
        {title}
      </h2>
    </div>
  );
}

function SimpleInput({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-2">
      <label className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">
        {label}
      </label>
      <input
        type="text"
        value={value}
        readOnly
        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-sm text-slate-300 text-sm font-mono focus:border-cyan-400/50 focus:outline-none transition-colors"
      />
    </div>
  );
}

function StatusBit({ 
  label, 
  value, 
  color 
}: { 
  label: string; 
  value: string; 
  color: 'cyan' | 'emerald' 
}) {
  const colorClasses = {
    cyan: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
    emerald: 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400',
  };
  
  return (
    <div className={`px-4 py-2 rounded-sm border ${colorClasses[color]}`}>
      <span className="text-[8px] font-mono uppercase tracking-widest opacity-60 block">{label}</span>
      <span className="text-[11px] font-black uppercase tracking-wider">{value}</span>
    </div>
  );
}

function ToggleOption({
  label,
  description,
  enabled,
  onToggle,
  iconOn,
  iconOff,
}: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  iconOn: React.ReactNode;
  iconOff: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between p-4 border border-slate-800 rounded-sm bg-slate-900/30 hover:border-slate-700 transition-colors">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-sm border ${enabled ? 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400' : 'bg-slate-800/50 border-slate-700 text-slate-500'}`}>
          {enabled ? iconOn : iconOff}
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-200 uppercase tracking-wider">{label}</p>
          <p className="text-[9px] font-mono text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>
      <button
        onClick={onToggle}
        className={`w-12 h-6 rounded-sm relative transition-all ${
          enabled 
            ? 'bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)]' 
            : 'bg-slate-800 border border-slate-700'
        }`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-slate-950 rounded-sm transition-transform ${enabled ? 'left-7' : 'left-1'}`} />
      </button>
    </div>
  );
}
