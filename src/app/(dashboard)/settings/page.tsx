// FILE: src/app/(dashboard)/settings/page.tsx
// UPDATED: 2026-02-04 - Unified Cyber-Obsidian Theme
// CHANGES: Purple primary color, unified CyberCard components, DashboardShell wrapper

'use client';

import { 
  User, Shield, Eye, EyeOff, Volume2, VolumeX, 
  Globe, Terminal, Activity, FileText, Scale, ExternalLink
} from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { TRACKS, type Track } from '@/lib/tracks';
import { useI18n } from '@/providers/i18n-provider';
import { LANGUAGES, type InterfaceLanguage } from '@/lib/language-config';
import { useState, useCallback } from 'react';
import Link from 'next/link';
import { DashboardShell, PageHeader, SystemFooter } from '@/components/layout/dashboard-shell';
import { CyberCard, SectionLabel, StatusIndicator, CyberInput, CyberToggle } from '@/components/ui/cyber-card';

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
    <DashboardShell maxWidth="5xl">
      <PageHeader 
        title="SYSTEM CONFIG"
        subtitle={`CONFIGURE NEURAL PREFERENCES // USER_ID: ${user?._id?.toString().slice(-8) || 'SYSTEM'}`}
        statusText={t.settings?.title || 'SYSTEM CONFIG'}
        statusColor="purple"
      />

      {/* Content Grid */}
      <div className="space-y-6">
        {/* Profile Info Card */}
        <CyberCard>
          <SectionLabel title="Agent Profile" icon={<User size={14} />} color="purple" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <CyberInput label="Callsign" value={user?.username || "Agent"} readOnly />
            <CyberInput label="Secure Channel" value={user?.email || "encrypted@system.net"} readOnly />
          </div>
          <div className="mt-4 flex items-center gap-6">
            <StatusIndicator label="STATUS" value="ACTIVE" color="emerald" />
            <StatusIndicator label="CLEARANCE" value="LEVEL 3" color="purple" />
            <StatusIndicator label="MISSIONS" value={(user?.progress as { lessonsCompleted?: number } | undefined)?.lessonsCompleted?.toString() || "0"} color="purple" />
          </div>
        </CyberCard>

        {/* Learning Track Selection */}
        <CyberCard>
          <SectionLabel title="Training Track" icon={<Terminal size={14} />} color="purple" />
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
                    ? 'bg-purple-400/10 border-purple-400/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className={`text-xl mb-2 ${trackId === id ? 'text-purple-400' : 'text-slate-500'}`}>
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
            <div className="mt-6 p-4 bg-purple-400/5 border border-purple-400/20 rounded-sm">
              <div className="flex items-center gap-2 mb-2">
                <Terminal size={12} className="text-purple-400" />
                <p className="text-[9px] font-mono text-purple-400 uppercase tracking-widest">ACTIVE TRACK STATUS</p>
              </div>
              <p className="text-[10px] text-slate-300 leading-relaxed">
                {track.description}
              </p>
            </div>
          )}
        </CyberCard>

        {/* Language Selection */}
        <CyberCard>
          <SectionLabel title="Interface Language" icon={<Globe size={14} />} color="purple" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
            {Object.values(LANGUAGES).map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLocale(lang.code as InterfaceLanguage)}
                className={`p-4 rounded-sm border transition-all flex flex-col items-center gap-2 ${
                  locale === lang.code
                    ? 'bg-purple-400/10 border-purple-400/50 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <span className={`text-[9px] font-black uppercase tracking-wider ${locale === lang.code ? 'text-purple-400' : 'text-slate-500'}`}>
                  {lang.nativeName}
                </span>
              </button>
            ))}
          </div>
        </CyberCard>

        {/* Preferences */}
        <CyberCard>
          <SectionLabel title="Neural Preferences" icon={<Activity size={14} />} color="purple" />
          <div className="mt-6 space-y-4">
            <CyberToggle
              label="Sound FX"
              description="Enable audio feedback during training"
              enabled={settings.soundEnabled}
              onToggle={() => updateSetting('soundEnabled', !settings.soundEnabled)}
              iconOn={<Volume2 size={14} />}
              iconOff={<VolumeX size={14} />}
            />
            <CyberToggle
              label="Focus Mode"
              description="Minimize distractions during missions"
              enabled={settings.focusMode}
              onToggle={() => updateSetting('focusMode', !settings.focusMode)}
              iconOn={<Eye size={14} />}
              iconOff={<EyeOff size={14} />}
            />
            <CyberToggle
              label="Neon VFX"
              description="Enable glow effects and terminal aesthetics"
              enabled={settings.neonVFX}
              onToggle={() => updateSetting('neonVFX', !settings.neonVFX)}
              iconOn={<Shield size={14} />}
              iconOff={<Shield size={14} />}
            />
            <CyberToggle
              label="Scanline Effect"
              description="CRT terminal overlay effect"
              enabled={settings.scanlineEffect}
              onToggle={() => updateSetting('scanlineEffect', !settings.scanlineEffect)}
              iconOn={<Terminal size={14} />}
              iconOff={<Terminal size={14} />}
            />
          </div>
        </CyberCard>

        {/* Danger Zone */}
        <CyberCard variant="danger">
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
        </CyberCard>

        {/* Legal Section */}
        <CyberCard>
          <SectionLabel title="Legal & Compliance" icon={<Scale size={14} />} color="purple" />
          <p className="text-[9px] font-mono text-slate-500 uppercase mt-2 tracking-widest">
            SYSTEM PROTOCOLS // TERMS OF ENGAGEMENT
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { href: '/legal/privacy', icon: Shield, label: 'Privacy Policy', desc: 'Data handling protocols' },
              { href: '/legal/terms', icon: FileText, label: 'Terms of Service', desc: 'Usage agreements' },
              { href: '/legal/cookies', icon: Globe, label: 'Cookie Policy', desc: 'Tracking transparency' },
              { href: '/legal/acceptable-use', icon: Scale, label: 'Acceptable Use', desc: 'Community standards' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between p-4 border border-slate-800 rounded-sm bg-slate-900/50 hover:border-purple-400/30 hover:bg-purple-400/5 transition-all"
              >
                <div className="flex items-center gap-3">
                  <item.icon size={16} className="text-slate-500 group-hover:text-purple-400 transition-colors" />
                  <div>
                    <p className="text-[10px] font-black text-slate-200 uppercase tracking-wider group-hover:text-purple-400 transition-colors">
                      {item.label}
                    </p>
                    <p className="text-[8px] font-mono text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
                <ExternalLink size={12} className="text-slate-600 group-hover:text-purple-400 transition-colors" />
              </Link>
            ))}
          </div>
        </CyberCard>

        <SystemFooter />
      </div>
    </DashboardShell>
  );
}
