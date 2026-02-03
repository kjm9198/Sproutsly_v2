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
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Matrix Rain Background */}
      <MatrixRain />
      
      {/* Terminal Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.02)_1px,transparent_1px)] bg-size-[60px_60px] pointer-events-none" />
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-150 h-150 bg-cyan-400/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-100 h-100 bg-emerald-400/5 blur-[100px] rounded-full pointer-events-none" />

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
            <h1 className="text-4xl lg:text-5xl font-black uppercase text-slate-200 mb-4">
              Unlock <span className="text-cyan-400">Full Access</span>
            </h1>
            <p className="text-slate-500 text-sm uppercase tracking-wider max-w-lg mx-auto">
              Choose your subscription period and gain access to all missions, features, and future content.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {PRICING_PLANS.map((plan) => (
              <motion.button
                key={plan.period}
                onClick={() => setSelectedPlan(plan.period)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative p-6 rounded-sm border transition-all text-left ${
                  selectedPlan === plan.period
                    ? 'bg-cyan-400/10 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.2)]'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-sm text-[9px] font-black uppercase tracking-wider ${
                    plan.badge === 'BEST VALUE' 
                      ? 'bg-emerald-400 text-slate-950' 
                      : 'bg-cyan-400 text-slate-950'
                  }`}>
                    {plan.badge}
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    {plan.label}
                  </span>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    selectedPlan === plan.period 
                      ? 'border-cyan-400 bg-cyan-400/20' 
                      : 'border-slate-700'
                  }`}>
                    {selectedPlan === plan.period && (
                      <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    )}
                  </div>
                </div>
                
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-black text-slate-200">${plan.price}</span>
                  {plan.savings > 0 && (
                    <span className="text-sm line-through text-slate-600">${plan.originalPrice}</span>
                  )}
                </div>
                
                {plan.savings > 0 && (
                  <div className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                    Save {plan.savings}%
                  </div>
                )}
                
                <div className="mt-4 pt-4 border-t border-slate-800/50">
                  <span className="text-[10px] text-slate-500 font-mono">
                    ${(plan.price / plan.period).toFixed(2)}/month
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Feature Comparison */}
          <div className="bg-slate-900/30 border border-slate-800/50 rounded-sm p-8 mb-12">
            <h3 className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em] mb-6">
              FEATURE COMPARISON
            </h3>
            
            <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-slate-800/50">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Feature</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center">Free</span>
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider text-center">Pro</span>
            </div>
            
            <div className="space-y-3">
              {FEATURES.map((feature, i) => (
                <div key={i} className="grid grid-cols-3 gap-4 items-center">
                  <span className="text-sm text-slate-300">{feature.name}</span>
                  <div className="flex justify-center">
                    {feature.basic ? (
                      <Check size={16} className="text-emerald-400" />
                    ) : (
                      <X size={16} className="text-slate-700" />
                    )}
                  </div>
                  <div className="flex justify-center">
                    <Check size={16} className="text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          {!hasAccess && (
            <div className="bg-slate-900/30 border border-slate-800/50 rounded-sm p-8">
              <div className="text-center mb-8">
                <h3 className="text-lg font-black text-slate-200 uppercase tracking-wider mb-2">
                  Ready to Upgrade?
                </h3>
                <p className="text-slate-500 text-sm">
                  Contact us to activate your {currentPlan.label.toLowerCase()} subscription
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <a
                  href={`tel:${phoneNumber.replace(/\s/g, '')}`}
                  className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-emerald-400 text-slate-950 rounded-sm font-black uppercase tracking-wider hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] transition-all"
                >
                  <Phone size={18} />
                  <span className="text-sm">Call Us</span>
                </a>
                
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-cyan-400 text-slate-950 rounded-sm font-black uppercase tracking-wider hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all"
                >
                  <MessageCircle size={18} />
                  <span className="text-sm">Message</span>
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

