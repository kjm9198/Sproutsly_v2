// FILE: src/app/(marketing)/auth/sign-in/[[...sign-in]]/page.tsx
// UPDATED: 2026-02-03 - Tech Lead Approved
// CHANGES: Terminal theme with purple accents, neural constellation effect,
//          boot sequence animation, scanline reveal, "AGENT LOGIN TERMINAL" aesthetic

'use client';

import { SignIn } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Zap, Shield, ArrowLeft } from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';
import { LANGUAGES } from '@/lib/language-config';
import { Locale } from '@/lib/i18n';
import { useState, useEffect, useRef } from 'react';
import anime from 'animejs';

// Neural Constellation Background - Deep blue/black with connected dots
function NeuralConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Neural nodes
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      pulsePhase: number;
    }

    const nodes: Node[] = [];
    const nodeCount = 45;
    const connectionDistance = 140;

    // Initialize nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        pulsePhase: Math.random() * Math.PI * 2
      });
    }

    let animationId: number;
    const animate = () => {
      // Clear with deep blue/black
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw connections (thin purple lines)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity = (1 - distance / connectionDistance) * 0.2;
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update nodes
      nodes.forEach((node, index) => {
        // Gentle drift
        node.x += node.vx;
        node.y += node.vy;

        // Wrap around edges
        if (node.x < 0) node.x = canvas.width;
        if (node.x > canvas.width) node.x = 0;
        if (node.y < 0) node.y = canvas.height;
        if (node.y > canvas.height) node.y = 0;

        // Pulsing effect
        node.pulsePhase += 0.015;
        const pulse = Math.sin(node.pulsePhase) * 0.3 + 0.7;

        // Draw node glow
        const glowGradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.radius * 6
        );
        glowGradient.addColorStop(0, `rgba(168, 85, 247, ${0.25 * pulse})`);
        glowGradient.addColorStop(1, 'rgba(168, 85, 247, 0)');
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 6, 0, Math.PI * 2);
        ctx.fill();

        // Draw node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${0.5 + pulse * 0.5})`;
        ctx.fill();

        // Brighter core for key nodes
        if (index % 5 === 0) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 0.6 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.4 * pulse})`;
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

// Scanline Reveal Effect - Anime.js powered form reveal
function ScanlineReveal({ children, show }: { children: React.ReactNode; show: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!show || revealed || !containerRef.current || !scanlineRef.current) return;

    const container = containerRef.current;
    const scanline = scanlineRef.current;

    // Initial state - content hidden
    anime.set(container, { clipPath: 'inset(0 0 100% 0)' });

    // Animate scanline + reveal
    const timeline = anime.timeline({
      easing: 'easeOutQuad',
      complete: () => setRevealed(true)
    });

    timeline
      .add({
        targets: scanline,
        translateY: ['0%', '100%'],
        duration: 800,
        easing: 'linear'
      })
      .add({
        targets: container,
        clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'],
        duration: 800,
        easing: 'linear'
      }, 0); // Run simultaneously

  }, [show, revealed]);

  return (
    <div className="relative">
      {/* Scanline */}
      {!revealed && show && (
        <div 
          ref={scanlineRef}
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent z-50 shadow-[0_0_20px_rgba(168,85,247,0.8),0_0_40px_rgba(168,85,247,0.4)]"
        />
      )}
      {/* Content */}
      <div ref={containerRef} className={revealed ? '' : 'opacity-0'} style={revealed ? {} : { clipPath: 'inset(0 0 100% 0)' }}>
        {children}
      </div>
    </div>
  );
}

export default function SignInPage() {
  const { t, locale, setLocale } = useI18n();
  const [bootSequence, setBootSequence] = useState(true);
  const [bootText, setBootText] = useState<string[]>([]);

  const bootLines = [
    '> INITIALIZING NEURAL LINK...',
    '> ESTABLISHING SECURE CONNECTION...',
    '> VERIFYING BIOMETRIC SIGNATURES...',
    '> ACCESSING AGENT DATABASE...',
    '> SYSTEM READY. AWAITING AUTHENTICATION.',
  ];

  useEffect(() => {
    let lineIndex = 0;
    const interval = setInterval(() => {
      if (lineIndex < bootLines.length) {
        setBootText(prev => [...prev, bootLines[lineIndex]]);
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
      {/* Neural Constellation Background */}
      <NeuralConstellation />
      
      {/* Terminal Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.02)_1px,transparent_1px)] bg-size-[60px_60px] pointer-events-none" />
      
      {/* Purple Glow Effects */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-purple-500/8 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-100 h-100 bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />
      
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
                  AGENT LOGIN TERMINAL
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

      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-10">
        {/* Back to Home */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors w-fit group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{t.auth?.backToHome || 'Back to Base'}</span>
        </Link>
        
        {/* Center Content */}
        <div className="flex-1 flex flex-col justify-center max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: bootSequence ? 0 : 1, y: bootSequence ? 20 : 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/" className="text-3xl font-black tracking-tighter text-slate-200 mb-8 block">
              SPROUTLY<span className="text-purple-400">.</span>
            </Link>
            
            <h1 className="text-4xl xl:text-5xl font-black uppercase leading-[0.95] text-slate-200 mb-6">
              {t.auth?.welcome || 'Welcome'}, <span className="text-purple-400">{t.auth?.agent || 'Agent'}</span>
            </h1>
            
            <p className="text-slate-500 font-mono text-xs uppercase tracking-wider leading-relaxed mb-10">
              {t.auth?.subtitle || 'Access your neural training interface. All systems standing by for authentication.'}
            </p>

            {/* Feature Pills */}
            <div className="space-y-3">
              <FeaturePill 
                icon={<Terminal size={16} />}
                title={t.auth?.features?.levels || '80+ Training Missions'}
                desc={t.auth?.features?.levelsDesc || 'From SECTOR ALPHA to GAMMA'}
              />
              <FeaturePill 
                icon={<Zap size={16} />}
                title={t.auth?.features?.feedback || 'Real-time Feedback'}
                desc={t.auth?.features?.feedbackDesc || 'Instant code execution'}
              />
              <FeaturePill 
                icon={<Shield size={16} />}
                title={t.auth?.features?.progress || 'Secure Progress'}
                desc={t.auth?.features?.progressDesc || 'Encrypted cloud sync'}
              />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">
          © 2026 SPROUTLY // NEURAL_LINK_v2.0.1
        </div>
      </div>

      {/* Right Panel - Sign In Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-10">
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
                AGENT LOGIN TERMINAL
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
              AGENT_AUTH_TERMINAL // SECURE_SESSION
            </span>
          </div>

          <ScanlineReveal show={!bootSequence}>
            <SignIn 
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
          </ScanlineReveal>

          {/* Mobile Back Link */}
          <div className="lg:hidden mt-6 text-center">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors text-[10px] font-bold uppercase tracking-widest"
            >
              <ArrowLeft size={14} />
              {t.auth?.backToHome || 'Back to Base'}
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
    </div>
  );
}

function FeaturePill({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-sm hover:border-purple-400/30 transition-all group">
      <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-sm text-purple-400 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] transition-shadow">
        {icon}
      </div>
      <div>
        <div className="text-[11px] font-black uppercase text-slate-200 tracking-wider">{title}</div>
        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{desc}</div>
      </div>
    </div>
  );
}
