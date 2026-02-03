// FILE: src/app/(marketing)/auth/sign-up/[[...sign-up]]/page.tsx
// UPDATED: 2026-02-03 - Tech Lead Approved
// CHANGES: Terminal theme matching sign-in, matrix rain effect,
//          boot sequence animation, "NEW AGENT REGISTRATION TERMINAL" aesthetic

'use client';

import { SignUp } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Trophy, Users, ArrowLeft } from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';
import { LANGUAGES } from '@/lib/language-config';
import { Locale } from '@/lib/i18n';
import { useState, useEffect, useRef } from 'react';

// Matrix rain character set
const MATRIX_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>[]{}|/=+-';

interface RainDrop {
  x: number;
  y: number;
  char: string;
  speed: number;
  opacity: number;
}

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropsRef = useRef<RainDrop[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize drops
    const numDrops = Math.floor(canvas.width / 20);
    dropsRef.current = Array.from({ length: numDrops }, (_, i) => ({
      x: i * 20,
      y: Math.random() * canvas.height,
      char: MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)],
      speed: 1 + Math.random() * 2,
      opacity: 0.05 + Math.random() * 0.15,
    }));

    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      dropsRef.current.forEach((drop) => {
        ctx.font = '14px JetBrains Mono, monospace';
        ctx.fillStyle = `rgba(168, 85, 247, ${drop.opacity})`;
        ctx.fillText(drop.char, drop.x, drop.y);

        drop.y += drop.speed;
        if (drop.y > canvas.height) {
          drop.y = 0;
          drop.char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
          drop.opacity = 0.05 + Math.random() * 0.15;
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
    />
  );
}

export default function SignUpPage() {
  const { locale, setLocale } = useI18n();
  const [bootSequence, setBootSequence] = useState(true);
  const [bootText, setBootText] = useState<string[]>([]);

  const bootLines = [
    '> INITIALIZING NEW AGENT PROTOCOL...',
    '> ALLOCATING NEURAL RESOURCES...',
    '> PREPARING TRAINING MATRIX...',
    '> ACCESSING RECRUITMENT DATABASE...',
    '> SYSTEM READY. AWAITING REGISTRATION.',
  ];

  useEffect(() => {
    let lineIndex = 0;
    const lines = bootLines;
    const interval = setInterval(() => {
      if (lineIndex < lines.length) {
        setBootText(prev => [...prev, lines[lineIndex]]);
        lineIndex++;
      } else {
        setTimeout(() => setBootSequence(false), 400);
        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex bg-slate-950 relative overflow-hidden">
      {/* Matrix Rain Background */}
      <MatrixRain />
      
      {/* Terminal Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.02)_1px,transparent_1px)] bg-size-[60px_60px] pointer-events-none" />
      
      {/* Purple Glow Effects */}
      <div className="absolute top-0 left-0 w-150 h-150 bg-purple-500/8 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(168,85,247,0.02)_2px,rgba(168,85,247,0.02)_4px)]" />
      </div>

      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-50 flex gap-2">
        {Object.values(LANGUAGES).map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLocale(lang.code as Locale)}
            className={`px-3 py-1.5 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all ${
              locale === lang.code 
                ? 'bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' 
                : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-purple-400 hover:border-purple-400/30'
            }`}
          >
            {lang.shortName}
          </button>
        ))}
      </div>

      {/* Boot Sequence Overlay */}
      <AnimatePresence>
        {bootSequence && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-40 bg-slate-950 flex items-center justify-center"
          >
            <div className="max-w-md w-full px-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(168,85,247,1)]" />
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-[0.3em]">
                  NEW AGENT REGISTRATION
                </span>
              </div>
              <div className="space-y-2 font-mono text-sm">
                {bootText.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`${
                      i === bootText.length - 1 && i === bootLines.length - 1
                        ? 'text-emerald-400'
                        : 'text-purple-400/70'
                    }`}
                  >
                    {line}
                  </motion.div>
                ))}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-purple-500 ml-1"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left Panel - Sign Up Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-10 order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: bootSequence ? 0 : 1, scale: bootSequence ? 0.95 : 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="text-2xl font-black tracking-tighter text-slate-200 inline-block mb-4">
              SPROUTLY<span className="text-purple-400">.</span>
            </Link>
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(168,85,247,1)]" />
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                NEW AGENT REGISTRATION
              </h2>
            </div>
          </div>

          {/* Terminal Header */}
          <div className="hidden lg:flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
            </div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              AGENT_RECRUITMENT // NEW_SESSION
            </span>
          </div>

          <SignUp 
            appearance={{
              baseTheme: dark,
              variables: {
                colorPrimary: '#a855f7',
                colorBackground: '#0f172a',
                colorInputBackground: '#1e293b',
                colorInputText: '#e2e8f0',
                colorText: '#e2e8f0',
                colorTextSecondary: '#64748b',
                borderRadius: '0.125rem',
                fontFamily: '"JetBrains Mono", monospace',
              },
              elements: {
                rootBox: 'mx-auto w-full',
                card: 'bg-slate-900/80 backdrop-blur-xl border border-slate-800 shadow-2xl rounded-sm p-2',
                headerTitle: 'text-slate-200 font-black uppercase tracking-wider text-sm',
                headerSubtitle: 'text-slate-500 font-mono text-[10px] uppercase tracking-widest',
                socialButtonsBlockButton: 'bg-slate-800/50 border border-slate-700 hover:bg-slate-800 hover:border-purple-400/30 transition-all rounded-sm',
                socialButtonsBlockButtonText: 'text-slate-300 font-bold text-[10px] uppercase tracking-wider',
                dividerLine: 'bg-slate-800',
                dividerText: 'text-slate-600 font-mono text-[10px] uppercase',
                formFieldLabel: 'text-slate-400 font-bold text-[10px] uppercase tracking-widest',
                formFieldInput: 'bg-slate-800/50 border-slate-700 focus:border-purple-400 rounded-sm text-slate-200 font-mono',
                formButtonPrimary: 'bg-purple-500 hover:bg-purple-400 text-white rounded-sm font-black uppercase tracking-widest shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]',
                footerActionLink: 'text-purple-400 hover:text-purple-300 font-bold',
                identityPreviewEditButton: 'text-purple-400',
                formFieldInputShowPasswordButton: 'text-slate-400 hover:text-purple-400',
                otpCodeFieldInput: 'bg-slate-800/50 border-slate-700 text-slate-200 rounded-sm',
                alert: 'bg-red-500/10 border-red-500/30 text-red-400 rounded-sm',
                alertText: 'text-red-400 text-[10px] font-mono',
              }
            }}
            forceRedirectUrl="/dashboard"
          />

          {/* Mobile Back Link */}
          <div className="lg:hidden mt-6 text-center">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors text-[10px] font-bold uppercase tracking-widest"
            >
              <ArrowLeft size={14} />
              Back to Base
            </Link>
          </div>

          {/* Terminal Status */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[9px] font-mono text-slate-600 uppercase">SECURE CONNECTION</span>
            </div>
            <span className="text-[9px] font-mono text-slate-600">TLS 1.3 // AES-256</span>
          </div>
        </motion.div>
      </div>

      {/* Right Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-10 order-1 lg:order-2">
        {/* Back to Home */}
        <div className="flex justify-end">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors group"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest">Home Base</span>
            <ArrowLeft size={16} className="rotate-180 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Center Content */}
        <div className="flex-1 flex flex-col justify-center max-w-lg ml-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: bootSequence ? 0 : 1, y: bootSequence ? 20 : 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/" className="text-3xl font-black tracking-tighter text-slate-200 mb-8 block text-right">
              SPROUTLY<span className="text-purple-400">.</span>
            </Link>
            
            <h1 className="text-4xl xl:text-5xl font-black uppercase leading-[0.95] text-slate-200 mb-6 text-right">
              Begin Your <span className="text-purple-400">Mission</span>
            </h1>
            
            <p className="text-slate-500 font-mono text-xs uppercase tracking-wider leading-relaxed mb-10 text-right">
              Create your agent profile and join thousands of operatives mastering the neural training program.
            </p>

            {/* Feature Pills - Reversed for right panel */}
            <div className="space-y-3">
              <FeaturePill 
                icon={<Rocket size={16} />}
                title="Start Free"
                desc="No credit card required"
                reversed
              />
              <FeaturePill 
                icon={<Trophy size={16} />}
                title="Earn Achievements"
                desc="XP, badges & leaderboards"
                reversed
              />
              <FeaturePill 
                icon={<Users size={16} />}
                title="Join Community"
                desc="10,000+ active agents"
                reversed
              />
            </div>

            {/* Stats Row */}
            <div className="mt-10 pt-6 border-t border-slate-800 flex justify-end gap-8">
              <StatBit label="Missions" value="80+" />
              <StatBit label="Agents" value="10K+" />
              <StatBit label="Uptime" value="99.9%" />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest text-right">
          © 2026 SPROUTLY // NEW_AGENT_PROTOCOL_v2
        </div>
      </div>
    </div>
  );
}

function FeaturePill({ 
  icon, 
  title, 
  desc, 
  reversed = false 
}: { 
  icon: React.ReactNode; 
  title: string; 
  desc: string; 
  reversed?: boolean 
}) {
  return (
    <div className={`flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-sm hover:border-purple-400/30 transition-all group ${reversed ? 'flex-row-reverse' : ''}`}>
      <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-sm text-purple-400 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] transition-shadow">
        {icon}
      </div>
      <div className={reversed ? 'text-right' : ''}>
        <div className="text-[11px] font-black uppercase text-slate-200 tracking-wider">{title}</div>
        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{desc}</div>
      </div>
    </div>
  );
}

function StatBit({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-right">
      <div className="text-xl font-black text-purple-400">{value}</div>
      <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{label}</div>
    </div>
  );
}
