// FILE: src/app/(dashboard)/subscribe/page.tsx
// UPDATED: 2026-02-03 - Tech Lead Approved
// CHANGES: Terminal theme, MatrixRain, pricing tiers (1/6/12 months),
//          feature comparison, cyan color scheme

'use client';

import { useCurrentUser } from '@/hooks/use-current-user';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/providers/i18n-provider';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import {
  Check,
  X,
  Shield,
  ArrowLeft,
  Phone,
  MessageCircle,
  Crown,
} from 'lucide-react';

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

    const numDrops = Math.floor(canvas.width / 25);
    dropsRef.current = Array.from({ length: numDrops }, (_, i) => ({
      x: i * 25,
      y: Math.random() * canvas.height,
      char: MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)],
      speed: 0.5 + Math.random() * 1.5,
      opacity: 0.03 + Math.random() * 0.1,
    }));

    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      dropsRef.current.forEach((drop) => {
        ctx.font = '12px JetBrains Mono, monospace';
        ctx.fillStyle = `rgba(34, 211, 238, ${drop.opacity})`;
        ctx.fillText(drop.char, drop.x, drop.y);

        drop.y += drop.speed;
        if (drop.y > canvas.height) {
          drop.y = 0;
          drop.char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
          drop.opacity = 0.03 + Math.random() * 0.1;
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
      className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
    />
  );
}

type PlanPeriod = 1 | 6 | 12;

interface PricingPlan {
  period: PlanPeriod;
  price: number;
  originalPrice: number;
  savings: number;
  label: string;
  badge?: string;
}

const PRICING_PLANS: PricingPlan[] = [
  { period: 1, price: 29, originalPrice: 29, savings: 0, label: '1 MONTH' },
  { period: 6, price: 149, originalPrice: 174, savings: 14, label: '6 MONTHS', badge: 'POPULAR' },
  { period: 12, price: 249, originalPrice: 348, savings: 28, label: '12 MONTHS', badge: 'BEST VALUE' },
];

const FEATURES = [
  { name: 'All Python Missions', basic: false, pro: true },
  { name: 'Code Playground', basic: true, pro: true },
  { name: 'Achievement System', basic: true, pro: true },
  { name: 'XP & Leaderboards', basic: false, pro: true },
  { name: 'Certificate Generation', basic: false, pro: true },
  { name: 'Priority Support', basic: false, pro: true },
  { name: 'New Module Access', basic: false, pro: true },
  { name: 'Offline Mode (Soon)', basic: false, pro: true },
];

export default function SubscribePage() {
  const { user, isLoading: userLoading } = useCurrentUser();
  const router = useRouter();
  // i18n available for future translations
  useI18n();
  const [selectedPlan, setSelectedPlan] = useState<PlanPeriod>(6);
  const [bootComplete, setBootComplete] = useState(false);
  const [bootText, setBootText] = useState<string[]>([]);

  const hasAccess = user?.subscription?.status === 'active' || user?.adminOverride?.hasAccess;

  const phoneNumber = '+48 123 456 789';
  const facebookUrl = 'https://facebook.com/sproutsly';

  const bootLines = [
    '> ACCESSING SUBSCRIPTION MATRIX...',
    '> LOADING PRICING PROTOCOLS...',
    '> VALIDATING USER CLEARANCE...',
    '> SYSTEM READY.',
  ];

  useEffect(() => {
    let lineIndex = 0;
    const interval = setInterval(() => {
      if (lineIndex < bootLines.length) {
        setBootText(prev => [...prev, bootLines[lineIndex]]);
        lineIndex++;
      } else {
        setTimeout(() => setBootComplete(true), 300);
        clearInterval(interval);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  if (userLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]" />
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em]">
            LOADING SUBSCRIPTION DATA...
          </span>
        </div>
      </div>
    );
  }

  const currentPlan = PRICING_PLANS.find(p => p.period === selectedPlan)!;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Matrix Rain Background */}
      <MatrixRain />
      
      {/* Scanlines Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(34,211,238,0.01)_50%)] bg-[size:100%_4px] pointer-events-none opacity-20" />
      
      {/* Terminal Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.02)_1px,transparent_1px)] bg-size-[60px_60px] pointer-events-none" />
      
      {/* Enhanced Glow Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-400/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Boot Sequence Overlay */}
      <AnimatePresence>
        {!bootComplete && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-50 bg-slate-950 flex items-center justify-center"
          >
            <div className="max-w-md w-full px-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_15px_rgba(34,211,238,1)]" />
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em]">
                  SUBSCRIPTION TERMINAL
                </span>
              </div>
              <div className="space-y-2 font-mono text-sm">
                {bootText.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-cyan-400/70"
                  >
                    {line}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: bootComplete ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 min-h-screen flex flex-col"
      >
        {/* Header */}
        <header className="p-6 flex items-center justify-between border-b border-slate-800/50">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-[9px] font-mono text-slate-600 uppercase">SECURE TERMINAL</span>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-6 lg:p-12 max-w-6xl mx-auto w-full">
          {/* Already Has Access */}
          {hasAccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-400/5 border border-emerald-400/30 rounded-sm p-8 mb-8 text-center"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,1)]" />
                <span className="text-emerald-400 font-black uppercase tracking-wider">
                  CLEARANCE LEVEL: ACTIVE
                </span>
              </div>
              <p className="text-slate-400 text-sm mb-6">
                Your subscription is active. You have full access to all missions and features.
              </p>
              <button
                onClick={() => router.push('/courses')}
                className="px-8 py-3 bg-emerald-400 text-slate-950 font-black uppercase tracking-widest rounded-sm hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] transition-all"
              >
                Access Missions
              </button>
            </motion.div>
          )}

          {/* Title Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Crown size={20} className="text-cyan-400" />
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em]">
                UPGRADE YOUR CLEARANCE
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black uppercase text-slate-200 mb-4 font-mono tracking-[0.1em]">
              UNLOCK <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400">FULL ACCESS</span>
            </h1>
            <p className="text-slate-500 text-sm uppercase tracking-wider max-w-lg mx-auto">
              Choose your subscription period and gain access to all missions, features, and future content.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {PRICING_PLANS.map((plan) => (
              <motion.button
                key={plan.period}
                onClick={() => setSelectedPlan(plan.period)}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={`relative p-6 rounded-lg border-2 transition-all text-left backdrop-blur-xl ${
                  selectedPlan === plan.period
                    ? 'bg-white/5 border-purple-500/60 shadow-[0_0_40px_rgba(168,85,247,0.4)]'
                    : 'bg-white/[0.02] border-slate-800 hover:border-slate-700 hover:bg-white/5'
                }`}
              >
                {/* Animated Purple Glow on Selected */}
                {selectedPlan === plan.period && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-purple-500/5 rounded-lg"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
                
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded text-[9px] font-black uppercase tracking-wider shadow-lg ${
                    plan.badge === 'BEST VALUE' 
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950' 
                      : 'bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950'
                  }`}>
                    {plan.badge}
                  </div>
                )}
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      {plan.label}
                    </span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      selectedPlan === plan.period 
                        ? 'border-purple-400 bg-purple-400/20' 
                        : 'border-slate-700'
                    }`}>
                      {selectedPlan === plan.period && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2.5 h-2.5 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                        />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-black text-white">${plan.price}</span>
                    {plan.savings > 0 && (
                      <span className="text-sm line-through text-slate-600">${plan.originalPrice}</span>
                    )}
                  </div>
                  
                  {plan.savings > 0 && (
                    <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                      <div className="w-1 h-1 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,1)]" />
                      Save {plan.savings}%
                    </div>
                  )}
                  
                  <div className="mt-4 pt-4 border-t border-slate-800/50">
                    <span className="text-[10px] text-slate-500 font-mono">
                      ${(plan.price / plan.period).toFixed(2)}/month
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Feature Comparison */}
          <div className="bg-white/[0.02] backdrop-blur-xl border border-slate-800/50 rounded-lg p-8 mb-12">
            <h3 className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
              <div className="w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,1)]" />
              FEATURE COMPARISON
            </h3>
            
            <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-slate-800/50">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Feature</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Free</span>
              <span className="text-[10px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 uppercase tracking-wider text-center">Pro</span>
            </div>
            
            <div className="space-y-3">
              {FEATURES.map((feature, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="grid grid-cols-3 gap-4 items-center hover:bg-white/[0.02] p-2 rounded transition-colors"
                >
                  <span className="text-sm text-slate-300">{feature.name}</span>
                  <div className="flex justify-center">
                    {feature.basic ? (
                      <span className="text-[9px] font-mono font-bold text-emerald-400 px-2 py-1 bg-emerald-400/10 border border-emerald-400/30 rounded">[ SYNCED ]</span>
                    ) : (
                      <span className="text-[9px] font-mono font-bold text-slate-700 px-2 py-1 bg-slate-900/30 border border-slate-800 rounded">[ ENCRYPTED ]</span>
                    )}
                  </div>
                  <div className="flex justify-center">
                    <span className="text-[9px] font-mono font-bold text-cyan-400 px-2 py-1 bg-cyan-400/10 border border-cyan-400/30 rounded shadow-[0_0_10px_rgba(34,211,238,0.2)]">[ DECRYPTED ]</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          {!hasAccess && (
            <div className="bg-white/[0.02] backdrop-blur-xl border border-slate-800/50 rounded-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-lg font-black text-white uppercase tracking-wider mb-2 font-mono">
                  READY TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">UPGRADE</span>?
                </h3>
                <p className="text-slate-500 text-sm">
                  Contact us to activate your {currentPlan.label.toLowerCase()} subscription
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <a
                  href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                  className="group relative flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-br from-emerald-500 to-emerald-600 text-slate-950 font-black uppercase tracking-wider overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(52,211,153,0.6)] before:absolute before:inset-0 before:bg-white/20 before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-500"
                  style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
                >
                  <Phone size={18} className="relative z-10" />
                  <span className="text-sm relative z-10">CALL US</span>
                </a>
                
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-br from-cyan-500 to-cyan-600 text-slate-950 font-black uppercase tracking-wider overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] before:absolute before:inset-0 before:bg-white/20 before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-500"
                  style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
                >
                  <MessageCircle size={18} className="relative z-10" />
                  <span className="text-sm relative z-10">MESSAGE</span>
                </a>
              </div>
              
              {/* Price Summary */}
              <div className="mt-8 pt-8 border-t border-slate-800/50 text-center">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <span className="text-slate-500 text-sm uppercase tracking-wider">Selected Plan:</span>
                  <span className="text-cyan-400 font-black text-xl">${currentPlan.price}</span>
                  <span className="text-slate-600 text-sm">/ {currentPlan.label.toLowerCase()}</span>
                </div>
                
                <div className="flex items-center justify-center gap-2 text-slate-600 text-[10px] uppercase tracking-wider">
                  <Shield size={14} />
                  <span>Secure Payment // Money Back Guarantee</span>
                </div>
              </div>
            </div>
          )}

          {/* FAQ Section */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-900/20 border border-slate-800/50 rounded-sm p-6">
              <h4 className="text-sm font-black text-slate-200 uppercase tracking-wider mb-2">
                Activation Time?
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">
                Your account will be upgraded within 24 hours after payment confirmation.
              </p>
            </div>
            <div className="bg-slate-900/20 border border-slate-800/50 rounded-sm p-6">
              <h4 className="text-sm font-black text-slate-200 uppercase tracking-wider mb-2">
                Can I Try First?
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">
                Yes! Free demo missions are available to test the platform before subscribing.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="p-6 border-t border-slate-800/50 flex justify-between items-center">
          <span className="text-[9px] font-mono text-slate-700 uppercase tracking-widest">
            SPROUTLY // SUBSCRIPTION_TERMINAL_v2
          </span>
          <span className="text-[9px] font-mono text-slate-700">
            © 2026 // ALL RIGHTS RESERVED
          </span>
        </footer>
      </motion.div>
    </div>
  );
}

