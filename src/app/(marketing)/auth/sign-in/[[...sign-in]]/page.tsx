// FILE: src/app/(marketing)/auth/sign-in/[[...sign-in]]/page.tsx
// UPDATED: 2026-02-04 - Auth Masterpiece - Neural Ritual Edition
// CHANGES: Algorithm snippets rotation, Neural Certification Status,
//          Magnetic Data Shards, Card-hover Neural Core expansion,
//          Sector Alpha tactical integration - Maximum fidelity

'use client';

import { SignIn } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';
import { LANGUAGES } from '@/lib/language-config';
import { Locale } from '@/lib/i18n';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import anime from 'animejs';

// ============================================
// ALGORITHM SNIPPETS - Real code from curriculum
// ============================================
const ALGORITHM_SNIPPETS = [
  {
    name: 'QuickSort',
    code: `def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)`,
  },
  {
    name: 'RSA_Encrypt',
    code: `def rsa_encrypt(message, e, n):
    # Convert message to integer
    m = int.from_bytes(message.encode(), 'big')
    # c = m^e mod n
    cipher = pow(m, e, n)
    return cipher

# Public key: (e, n) | Private key: (d, n)`,
  },
  {
    name: 'Dijkstra',
    code: `def dijkstra(graph, start):
    distances = {node: float('inf') for node in graph}
    distances[start] = 0
    visited = set()
    
    while len(visited) < len(graph):
        current = min(
            (n for n in graph if n not in visited),
            key=lambda n: distances[n]
        )
        visited.add(current)`,
  },
];

// ============================================
// GLOBAL STYLES FOR NEURAL GATEWAY
// ============================================
function NeuralGatewayStyles() {
  return (
    <style jsx global>{`
      @keyframes neural-pulse {
        0%, 100% { transform: scale(1); opacity: 0.6; }
        50% { transform: scale(1.15); opacity: 0.9; }
      }
      @keyframes neural-pulse-fast {
        0%, 100% { transform: scale(1); opacity: 0.7; }
        50% { transform: scale(1.2); opacity: 1; }
      }
      @keyframes neural-core-hover {
        0%, 100% { transform: scale(1.15); opacity: 0.85; }
        50% { transform: scale(1.25); opacity: 1; }
      }
      @keyframes float-shard {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
      }
      @keyframes magnetic-orbit {
        0% { transform: rotate(0deg) translateX(var(--orbit-radius)) rotate(0deg); }
        100% { transform: rotate(360deg) translateX(var(--orbit-radius)) rotate(-360deg); }
      }
      @keyframes pulse-readout {
        0%, 100% { opacity: 0.04; }
        50% { opacity: 0.08; }
      }
      @keyframes shimmer-cta {
        0% { transform: translateX(-100%) rotate(25deg); }
        100% { transform: translateX(200%) rotate(25deg); }
      }
      @keyframes scanline-sweep {
        0% { top: 0%; }
        100% { top: 100%; }
      }
      @keyframes typing-cursor {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
      }
      @keyframes progress-pulse {
        0%, 100% { box-shadow: 0 0 10px rgba(139, 92, 246, 0.5); }
        50% { box-shadow: 0 0 25px rgba(139, 92, 246, 0.8), 0 0 40px rgba(16, 185, 129, 0.3); }
      }
      .neural-core-slow { animation: neural-pulse 4s ease-in-out infinite; }
      .neural-core-fast { animation: neural-pulse-fast 1.5s ease-in-out infinite; }
      .neural-core-hover { animation: neural-core-hover 1.2s ease-in-out infinite; }
    `}</style>
  );
}

// ============================================
// NEURAL CORE - Massive Pulsing Purple Orb with Hover Expansion
// ============================================
function NeuralCore({ isFocused, isHovered }: { isFocused: boolean; isHovered: boolean }) {
  const getAnimationClass = () => {
    if (isHovered) return 'neural-core-hover';
    if (isFocused) return 'neural-core-fast';
    return 'neural-core-slow';
  };

  // Scale multiplier: 1.15 = 15% expansion on hover
  const scaleMultiplier = isHovered ? 1.15 : 1;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden transition-all duration-500">
      {/* Outer glow ring */}
      <div 
        className={`absolute rounded-full bg-gradient-radial from-violet-500/20 via-purple-600/10 to-transparent blur-[100px] ${getAnimationClass()}`}
        style={{ 
          width: `${800 * scaleMultiplier}px`, 
          height: `${800 * scaleMultiplier}px`,
          transition: 'width 0.5s ease-out, height 0.5s ease-out',
        }}
      />
      {/* Middle glow ring */}
      <div 
        className={`absolute rounded-full bg-gradient-radial from-violet-500/30 via-purple-600/15 to-transparent blur-[60px] ${getAnimationClass()}`}
        style={{ 
          width: `${500 * scaleMultiplier}px`, 
          height: `${500 * scaleMultiplier}px`,
          animationDelay: '0.5s',
          transition: 'width 0.5s ease-out, height 0.5s ease-out',
        }}
      />
      {/* Inner core */}
      <div 
        className={`absolute rounded-full bg-gradient-radial from-violet-400/50 via-purple-500/30 to-transparent blur-[30px] ${getAnimationClass()}`}
        style={{ 
          width: `${250 * scaleMultiplier}px`, 
          height: `${250 * scaleMultiplier}px`,
          animationDelay: '1s',
          transition: 'width 0.5s ease-out, height 0.5s ease-out',
        }}
      />
      {/* Bright center point */}
      <div 
        className={`absolute rounded-full blur-[15px] ${getAnimationClass()}`}
        style={{ 
          width: `${80 * scaleMultiplier}px`, 
          height: `${80 * scaleMultiplier}px`,
          backgroundColor: isHovered ? 'rgba(167, 139, 250, 0.8)' : 'rgba(167, 139, 250, 0.6)',
          transition: 'width 0.5s ease-out, height 0.5s ease-out, background-color 0.3s',
        }}
      />
    </div>
  );
}

// ============================================
// NEURAL FIRING CANVAS - Magnetic Orbiting Particles
// ============================================
function NeuralFiringCanvas({ isFocused }: { isFocused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isFocusedRef = useRef(isFocused);

  useEffect(() => {
    isFocusedRef.current = isFocused;
  }, [isFocused]);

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

    interface Particle {
      angle: number;
      baseRadius: number;
      targetRadius: number;
      currentRadius: number;
      speed: number;
      baseSpeed: number;
      size: number;
      opacity: number;
      trail: { x: number; y: number }[];
    }

    const particles: Particle[] = [];
    const particleCount = 35;
    const centerX = () => canvas.width / 2;
    const centerY = () => canvas.height / 2;

    // Initialize orbiting particles with magnetic properties
    for (let i = 0; i < particleCount; i++) {
      const baseRadius = 150 + Math.random() * 200;
      particles.push({
        angle: (Math.PI * 2 / particleCount) * i,
        baseRadius,
        targetRadius: baseRadius,
        currentRadius: baseRadius,
        speed: 0.002 + Math.random() * 0.003,
        baseSpeed: 0.002 + Math.random() * 0.003,
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.4,
        trail: []
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const focused = isFocusedRef.current;
      const cx = centerX();
      const cy = centerY();

      particles.forEach((p) => {
        // Magnetic effect: when focused, particles orbit tighter and faster
        if (focused) {
          p.targetRadius = p.baseRadius * 0.5; // 50% closer orbit
          p.speed = p.baseSpeed * 4; // 4x faster
        } else {
          p.targetRadius = p.baseRadius;
          p.speed = p.baseSpeed;
        }
        
        // Smooth interpolation to target radius
        p.currentRadius += (p.targetRadius - p.currentRadius) * 0.03;
        
        // Update angle
        p.angle += p.speed;
        
        // Calculate position
        const x = cx + Math.cos(p.angle) * p.currentRadius;
        const y = cy + Math.sin(p.angle) * p.currentRadius;
        
        // Store trail
        p.trail.push({ x, y });
        if (p.trail.length > (focused ? 25 : 15)) p.trail.shift();
        
        // Draw trail with enhanced glow when focused
        p.trail.forEach((point, idx) => {
          const trailOpacity = (idx / p.trail.length) * p.opacity * (focused ? 0.7 : 0.5);
          ctx.beginPath();
          ctx.arc(point.x, point.y, p.size * (focused ? 0.7 : 0.5), 0, Math.PI * 2);
          ctx.fillStyle = focused 
            ? `rgba(16, 185, 129, ${trailOpacity})` // Emerald when focused
            : `rgba(139, 92, 246, ${trailOpacity})`; // Purple idle
          ctx.fill();
        });
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(x, y, p.size * (focused ? 1.2 : 1), 0, Math.PI * 2);
        ctx.fillStyle = focused
          ? `rgba(16, 185, 129, ${p.opacity * 1.2})`
          : `rgba(139, 92, 246, ${p.opacity})`;
        ctx.fill();
        
        // Draw glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, p.size * 5);
        gradient.addColorStop(0, focused 
          ? `rgba(16, 185, 129, ${p.opacity * 0.5})`
          : `rgba(139, 92, 246, ${p.opacity * 0.3})`);
        gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
        ctx.beginPath();
        ctx.arc(x, y, p.size * 5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw connections to nearby particles (brighter when focused)
        particles.forEach((p2) => {
          const x2 = cx + Math.cos(p2.angle) * p2.currentRadius;
          const y2 = cy + Math.sin(p2.angle) * p2.currentRadius;
          const dist = Math.hypot(x - x2, y - y2);
          const connectionDist = focused ? 150 : 100;
          if (dist < connectionDist && dist > 0) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = focused
              ? `rgba(16, 185, 129, ${(1 - dist / connectionDist) * 0.25})`
              : `rgba(139, 92, 246, ${(1 - dist / connectionDist) * 0.15})`;
            ctx.lineWidth = focused ? 0.8 : 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />;
}

// ============================================
// DATA SHARDS - Magnetic pixels with focus-based orbit
// ============================================
function DataShards({ isFocused }: { isFocused: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shardsRef = useRef<HTMLDivElement[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isFocusedRef = useRef(isFocused);

  useEffect(() => {
    isFocusedRef.current = isFocused;
  }, [isFocused]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    let animationId: number;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const animate = () => {
      const focused = isFocusedRef.current;
      
      shardsRef.current.forEach((shard, i) => {
        if (!shard) return;
        const rect = shard.getBoundingClientRect();
        const shardX = rect.left + rect.width / 2;
        const shardY = rect.top + rect.height / 2;
        
        if (focused) {
          // Magnetic pull toward center when focused
          const dx = centerX - shardX;
          const dy = centerY - shardY;
          const dist = Math.hypot(dx, dy);
          
          // Move toward center but maintain orbit
          const targetDist = 100 + (i % 5) * 30; // Varying orbit distances
          const pullStrength = Math.max(0, (dist - targetDist) / dist) * 0.15;
          const moveX = dx * pullStrength + Math.cos(Date.now() / 1000 + i) * 5;
          const moveY = dy * pullStrength + Math.sin(Date.now() / 1000 + i) * 5;
          
          shard.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.2)`;
          shard.style.opacity = '0.7';
        } else {
          // Mouse repulsion when not focused
          const dx = mouseRef.current.x - shardX;
          const dy = mouseRef.current.y - shardY;
          const dist = Math.hypot(dx, dy);
          
          if (dist < 200) {
            const force = (200 - dist) / 200;
            const moveX = -(dx / dist) * force * 30;
            const moveY = -(dy / dist) * force * 30;
            shard.style.transform = `translate(${moveX}px, ${moveY}px)`;
          } else {
            shard.style.transform = 'translate(0, 0)';
          }
          shard.style.opacity = '';
        }
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Pre-generate shard positions using useMemo to avoid impure render
  const shards = useMemo(() => {
    // Seed-based pseudo-random for deterministic values
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed * 9999) * 10000;
      return x - Math.floor(x);
    };
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      size: 1 + seededRandom(i * 1) * 2,
      left: seededRandom(i * 2) * 100,
      top: seededRandom(i * 3) * 100,
      delay: seededRandom(i * 4) * 5,
      duration: 8 + seededRandom(i * 5) * 6,
      opacity: 0.2 + seededRandom(i * 6) * 0.4,
    }));
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-5">
      {shards.map((shard) => (
        <div
          key={shard.id}
          ref={(el) => { if (el) shardsRef.current[shard.id] = el; }}
          className="absolute transition-all duration-500 ease-out"
          style={{
            width: shard.size,
            height: shard.size,
            left: `${shard.left}%`,
            top: `${shard.top}%`,
            backgroundColor: isFocused 
              ? `rgba(16, 185, 129, ${shard.opacity})`  // Emerald when focused
              : `rgba(139, 92, 246, ${shard.opacity})`, // Purple idle
            boxShadow: isFocused
              ? `0 0 ${shard.size * 3}px rgba(16, 185, 129, ${shard.opacity * 0.7})`
              : `0 0 ${shard.size * 2}px rgba(139, 92, 246, ${shard.opacity * 0.5})`,
            animation: `float-shard ${shard.duration}s ease-in-out infinite`,
            animationDelay: `${shard.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// ============================================
// GHOST READOUTS - Technical corner overlays
// ============================================
function GhostReadouts() {
  const [values, setValues] = useState({
    authLevel: 'ALPHA',
    neuralLink: 'PENDING',
    encryption: 'AES-256',
    syncRate: '98.2%',
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setValues({
        authLevel: ['ALPHA', 'BETA', 'GAMMA', 'DELTA'][Math.floor(Math.random() * 4)],
        neuralLink: ['PENDING', 'SYNCING', 'ACTIVE', 'VERIFIED'][Math.floor(Math.random() * 4)],
        encryption: ['AES-256', 'RSA-4096', 'QUANTUM-512'][Math.floor(Math.random() * 3)],
        syncRate: `${(95 + Math.random() * 4.9).toFixed(1)}%`,
      });
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top Left */}
      <div 
        className="absolute top-6 left-6 font-mono text-[9px] text-purple-400/5 uppercase tracking-widest pointer-events-none z-20"
        style={{ animation: 'pulse-readout 8s ease-in-out infinite' }}
      >
        <div>AUTHORIZATION_LEVEL: {values.authLevel}</div>
        <div>NEURAL_LINK: {values.neuralLink}</div>
      </div>
      {/* Top Right */}
      <div 
        className="absolute top-6 right-24 font-mono text-[9px] text-purple-400/5 uppercase tracking-widest pointer-events-none z-20 text-right"
        style={{ animation: 'pulse-readout 8s ease-in-out infinite', animationDelay: '2s' }}
      >
        <div>ENCRYPTION: {values.encryption}</div>
        <div>SYNC_RATE: {values.syncRate}</div>
      </div>
      {/* Bottom Left */}
      <div 
        className="absolute bottom-6 left-6 font-mono text-[9px] text-purple-400/5 uppercase tracking-widest pointer-events-none z-20"
        style={{ animation: 'pulse-readout 8s ease-in-out infinite', animationDelay: '4s' }}
      >
        <div>GATEWAY: NEURAL_AUTH_v3.1</div>
        <div>SESSION: SECURE_TUNNEL</div>
      </div>
    </>
  );
}

// ============================================
// ALGORITHM SNIPPET DISPLAY - Rotating code preview
// ============================================
function AlgorithmSnippetDisplay() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ALGORITHM_SNIPPETS.length);
        setIsTransitioning(false);
      }, 400);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const snippet = ALGORITHM_SNIPPETS[currentIndex];

  return (
    <div className="relative bg-slate-900/30 border border-slate-800/50 rounded-sm p-4 overflow-hidden backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800/50">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-purple-500/50" />
          <div className="w-2 h-2 rounded-full bg-violet-500/50" />
          <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
        </div>
        <span className="text-[8px] font-mono text-purple-400/60 uppercase tracking-widest">
          CURRICULUM_PREVIEW // {snippet.name}
        </span>
      </div>
      
      {/* Code Display */}
      <div 
        className={`transition-opacity duration-400 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
      >
        <pre className="text-[9px] font-mono text-slate-500/70 leading-relaxed overflow-hidden max-h-[140px]">
          {snippet.code}
        </pre>
      </div>

      {/* Scan line overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-purple-500/5 via-transparent to-purple-500/5" />
    </div>
  );
}

// ============================================
// NEURAL CERTIFICATION STATUS - Progress tracker
// ============================================
function NeuralCertificationStatus() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar on mount
    const timer = setTimeout(() => setProgress(75), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-slate-900/30 border border-slate-800/50 rounded-sm p-4 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[9px] font-mono text-purple-400/80 uppercase tracking-widest">
          NEURAL_CERTIFICATION_STATUS
        </span>
        <span className="text-[9px] font-mono text-emerald-400/80 uppercase tracking-widest animate-pulse">
          ONLINE
        </span>
      </div>

      {/* Certification Track */}
      <div className="mb-3">
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
          CERTIFICATION_TRACK:
        </div>
        <div className="text-sm font-black text-purple-400 uppercase tracking-wider">
          ALGORITHMIC_EXPERT
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2 bg-slate-800/50 rounded-sm overflow-hidden mb-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-600 via-violet-500 to-emerald-500 rounded-sm"
          style={{ animation: 'progress-pulse 2s ease-in-out infinite' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)]" />
      </div>

      {/* Status Line */}
      <div className="flex items-center justify-between">
        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
          STATUS: <span className="text-emerald-400">READY_FOR_ENROLLMENT</span>
        </div>
        <div className="text-[9px] font-mono text-purple-400/60">
          {progress}%
        </div>
      </div>

      {/* Blinking cursor line */}
      <div className="mt-3 pt-3 border-t border-slate-800/50">
        <span className="text-[9px] font-mono text-slate-600 uppercase tracking-wider">
          IDENTITY_SYNC_PENDING
          <span className="inline-block w-2 h-3 bg-purple-400/60 ml-1" style={{ animation: 'typing-cursor 1s ease-in-out infinite' }} />
        </span>
      </div>
    </div>
  );
}

// ============================================
// FULL PAGE SCANLINE REVEAL - 1.5s dramatic entry
// ============================================
function FullPageScanlineReveal({ children, onComplete }: { children: React.ReactNode; onComplete: () => void }) {
  const [phase, setPhase] = useState<'scanning' | 'revealed'>('scanning');
  const scanlineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scanlineRef.current || !contentRef.current) return;

    const timeline = anime.timeline({
      easing: 'easeOutExpo',
      complete: () => {
        setPhase('revealed');
        onComplete();
      }
    });

    // Scanline sweep from top to bottom
    timeline.add({
      targets: scanlineRef.current,
      top: ['0%', '100%'],
      duration: 1500,
      easing: 'linear',
    });

    // Reveal content behind scanline
    timeline.add({
      targets: contentRef.current,
      clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'],
      duration: 1500,
      easing: 'linear',
    }, 0);

  }, [onComplete]);

  return (
    <div className="relative min-h-screen">
      {/* Scanline */}
      {phase === 'scanning' && (
        <div 
          ref={scanlineRef}
          className="fixed left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-violet-500 to-transparent z-[100] pointer-events-none"
          style={{ 
            top: '0%',
            boxShadow: '0 0 30px rgba(139, 92, 246, 0.9), 0 0 60px rgba(139, 92, 246, 0.5), 0 0 90px rgba(139, 92, 246, 0.3)',
          }}
        >
          {/* Trailing gradient */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-violet-500/20 to-transparent -translate-y-full" />
        </div>
      )}
      {/* Content */}
      <div 
        ref={contentRef}
        style={{ clipPath: phase === 'revealed' ? 'none' : 'inset(0 0 100% 0)' }}
      >
        {children}
      </div>
    </div>
  );
}

export default function SignInPage() {
  const { t, locale, setLocale } = useI18n();
  const [bootComplete, setBootComplete] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [isFormFocused, setIsFormFocused] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const formContainerRef = useRef<HTMLDivElement>(null);

  // Detect focus within Clerk form container
  useEffect(() => {
    const container = formContainerRef.current;
    if (!container) return;

    const handleFocusIn = () => setIsFormFocused(true);
    const handleFocusOut = (e: FocusEvent) => {
      if (!container.contains(e.relatedTarget as Node)) {
        setIsFormFocused(false);
      }
    };

    container.addEventListener('focusin', handleFocusIn);
    container.addEventListener('focusout', handleFocusOut);

    return () => {
      container.removeEventListener('focusin', handleFocusIn);
      container.removeEventListener('focusout', handleFocusOut);
    };
  }, [scanComplete]);

  const handleScanComplete = useCallback(() => {
    setBootComplete(true);
    setScanComplete(true);
  }, []);

  return (
    <>
      <NeuralGatewayStyles />
      <FullPageScanlineReveal onComplete={handleScanComplete}>
        <div className="min-h-screen flex bg-slate-950 relative overflow-hidden">
          {/* Neural Core - Massive pulsing center with hover expansion */}
          <NeuralCore isFocused={isFormFocused} isHovered={isCardHovered} />
          
          {/* Neural Firing Canvas - Magnetic orbiting particles */}
          <NeuralFiringCanvas isFocused={isFormFocused} />
          
          {/* Data Shards - Magnetic floating pixels */}
          <DataShards isFocused={isFormFocused} />
          
          {/* Ghost Readouts - Technical overlays */}
          <GhostReadouts />
          
          {/* Terminal Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-15" />
          
          {/* Scanline Effect */}
          <div className="absolute inset-0 pointer-events-none opacity-30 z-15">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(139,92,246,0.02)_2px,rgba(139,92,246,0.02)_4px)]" />
          </div>

          {/* Language Switcher */}
          <div className="absolute top-6 right-6 z-50 flex gap-2">
            {Object.values(LANGUAGES).map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLocale(lang.code as Locale)}
                className={`px-3 py-1.5 rounded-sm text-[10px] font-bold uppercase tracking-wider transition-all ${
                  locale === lang.code 
                    ? 'bg-violet-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.6)]' 
                    : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-violet-400 hover:border-violet-400/30'
                }`}
              >
                {lang.shortName}
              </button>
            ))}
          </div>

          {/* Left Panel - Branding & Data Content */}
          <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-30">
            {/* Back to Home */}
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-violet-400 transition-colors w-fit group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] font-bold uppercase tracking-widest">{t.auth?.backToHome || 'Back to Base'}</span>
            </Link>
            
            {/* Center Content */}
            <div className="flex-1 flex flex-col justify-center max-w-lg">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: bootComplete ? 1 : 0, y: bootComplete ? 0 : 20 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Link href="/" className="text-3xl font-black tracking-tighter text-slate-200 mb-8 block">
                  SPROUTLY<span className="text-violet-400">.</span>
                </Link>
                
                {/* Updated Header: "WELCOME BACK, AGENT." */}
                <h1 className="text-4xl xl:text-5xl font-black uppercase leading-[0.95] text-slate-200 mb-4">
                  Welcome Back, <span className="text-violet-400">Agent</span>.
                </h1>
                
                {/* Updated Subtext */}
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
                  <p className="text-slate-500 font-mono text-xs uppercase tracking-wider">
                    [SYSTEM_STATUS]: SECURE_LINK_ACTIVE
                  </p>
                </div>

                {/* Neural Certification Status */}
                <div className="mb-6">
                  <NeuralCertificationStatus />
                </div>

                {/* Algorithm Snippet Display */}
                <div className="mb-6">
                  <AlgorithmSnippetDisplay />
                </div>

              </motion.div>
            </div>

            {/* Footer */}
            <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">
              © 2026 SPROUTLY // NEURAL_LINK_v3.0.1
            </div>
          </div>

          {/* Right Panel - Sign In Form */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-30">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: bootComplete ? 1 : 0, scale: bootComplete ? 1 : 0.95 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="w-full max-w-md"
              ref={formContainerRef}
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
            >
              {/* Mobile Logo */}
              <div className="lg:hidden text-center mb-8">
                <Link href="/" className="text-2xl font-black tracking-tighter text-slate-200 inline-block mb-4">
                  SPROUTLY<span className="text-violet-400">.</span>
                </Link>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full shadow-[0_0_10px_rgba(139,92,246,1)] ${isFormFocused ? 'bg-emerald-400 animate-pulse' : 'bg-violet-500'}`} />
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                    {isFormFocused ? 'NEURAL SYNC IN PROGRESS' : 'AGENT LOGIN TERMINAL'}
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
                  {isFormFocused ? 'NEURAL_SYNC // IN_PROGRESS' : 'AGENT_AUTH_TERMINAL // SECURE_SESSION'}
                </span>
                {isFormFocused && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="ml-auto flex items-center gap-2"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] font-mono text-emerald-400">SYNCING</span>
                  </motion.div>
                )}
              </div>

              <SignIn 
                appearance={{
                  baseTheme: dark,
                  variables: {
                    colorPrimary: '#8b5cf6',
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
                    socialButtonsBlockButton: 'bg-slate-800/50 border border-slate-700 hover:bg-slate-800 hover:border-violet-400/30 transition-all rounded-sm',
                    socialButtonsBlockButtonText: 'text-slate-300 font-bold text-[10px] uppercase tracking-wider',
                    dividerLine: 'bg-slate-800',
                    dividerText: 'text-slate-600 font-mono text-[10px] uppercase',
                    formFieldLabel: 'text-slate-400 font-bold text-[10px] uppercase tracking-widest',
                    formFieldInput: 'bg-slate-800/50 border-slate-700 focus:border-violet-400 focus:shadow-[0_0_15px_rgba(139,92,246,0.3)] rounded-sm text-slate-200 font-mono transition-shadow',
                    formButtonPrimary: 'bg-gradient-to-r from-violet-600 via-purple-500 to-emerald-500 hover:from-violet-500 hover:via-purple-400 hover:to-emerald-400 text-white rounded-sm font-black uppercase tracking-widest shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:shadow-[0_0_50px_rgba(139,92,246,0.6)] transition-all',
                    footerActionLink: 'text-violet-400 hover:text-violet-300 font-bold',
                    identityPreviewEditButton: 'text-violet-400',
                    formFieldInputShowPasswordButton: 'text-slate-400 hover:text-violet-400',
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
                  className="inline-flex items-center gap-2 text-slate-500 hover:text-violet-400 transition-colors text-[10px] font-bold uppercase tracking-widest"
                >
                  <ArrowLeft size={14} />
                  {t.auth?.backToHome || 'Back to Base'}
                </Link>
              </div>

              {/* Terminal Status */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isFormFocused ? 'bg-emerald-400' : 'bg-violet-400'}`} />
                  <span className="text-[9px] font-mono text-slate-600 uppercase">SECURE_CONNECTION</span>
                </div>
                <span className="text-[9px] font-mono text-slate-600">TLS 1.3 // AES-256</span>
              </div>
            </motion.div>
          </div>
        </div>
      </FullPageScanlineReveal>
    </>
  );
}

