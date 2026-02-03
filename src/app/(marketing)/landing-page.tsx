"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import anime from 'animejs';
import { 
  Terminal, 
  Gamepad2, 
  Keyboard, 
  Box, 
  Zap,
  Play,
  ChevronDown,
  Code
} from 'lucide-react';
import { SproutEIcon } from "@/components/game/SproutEIcon";
import { HazardBlock } from "@/components/game/GameEntities";

// ==============================================================================
// PURPLE PROTOCOL - Primary brand color (used throughout components)
// ==============================================================================

// ==============================================================================
// ANIME.JS INTERACTIVE LANDING PAGE - CYBERPUNK EXPERIENCE V2
// Level 5 Intensity | Desktop First | "Drunk Grandma" Safe | AGGRESSIVE MODE
// ==============================================================================

// ------------------------------------------------------------------------------
// GLOBAL ATMOSPHERE OVERLAY - CRT Scanlines + Noise
// ------------------------------------------------------------------------------

function GlobalAtmosphere() {
  return (
    <>
      {/* CRT Scanlines - Horizontal Moving */}
      <div 
        className="fixed inset-0 pointer-events-none z-[9998]"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.03) 2px,
            rgba(0, 0, 0, 0.03) 4px
          )`,
          animation: 'scanlines 8s linear infinite',
        }}
      />
      {/* Noise Texture Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-[9997] opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Inject keyframes */}
      <style jsx global>{`
        @keyframes scanlines {
          0% { transform: translateY(0); }
          100% { transform: translateY(4px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) rotate(25deg); }
          100% { transform: translateX(200%) rotate(25deg); }
        }
        @keyframes float-shard {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
          50% { transform: translateY(-10px) translateX(-5px); opacity: 0.4; }
          75% { transform: translateY(-30px) translateX(15px); opacity: 0.5; }
        }
        @keyframes pulse-readout {
          0%, 100% { opacity: 0.05; }
          50% { opacity: 0.08; }
        }
      `}</style>
    </>
  );
}

// ------------------------------------------------------------------------------
// DIGITAL DUST / DATA SHARDS - Environmental Storytelling
// ------------------------------------------------------------------------------

const DATA_SHARDS = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 20 + 15,
  delay: Math.random() * 10,
}));

function DataShards() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9990] overflow-hidden">
      {DATA_SHARDS.map((shard) => {
        const windowWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
        const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;
        const dx = (mousePos.x / windowWidth - 0.5) * 30;
        const dy = (mousePos.y / windowHeight - 0.5) * 30;
        return (
          <div
            key={shard.id}
            className="absolute bg-violet-500/40 rounded-sm"
            style={{
              left: `${shard.x}%`,
              top: `${shard.y}%`,
              width: `${shard.size}px`,
              height: `${shard.size}px`,
              animation: `float-shard ${shard.duration}s ease-in-out infinite`,
              animationDelay: `${shard.delay}s`,
              transform: `translate(${dx * (shard.id % 3 + 1) * 0.3}px, ${dy * (shard.id % 3 + 1) * 0.3}px)`,
              transition: 'transform 0.3s ease-out',
              boxShadow: '0 0 4px rgba(139, 92, 246, 0.3)',
            }}
          />
        );
      })}
    </div>
  );
}

// ------------------------------------------------------------------------------
// GHOST UI READOUTS - Technical Overlays
// ------------------------------------------------------------------------------

const READOUT_VALUES = [
  ['LINK_STATUS', 'STABLE', 'ACTIVE', 'SYNCED'],
  ['BUFFER_LOAD', '98%', '94%', '99%'],
  ['DECRYPT_LEVEL', '04', '07', '02'],
  ['NEURAL_SYNC', 'ONLINE', 'READY', 'LOCKED'],
];

function GhostReadouts() {
  const [values, setValues] = useState(READOUT_VALUES.map(v => v[1]));

  useEffect(() => {
    const interval = setInterval(() => {
      setValues(prev => prev.map((_, i) => {
        const options = READOUT_VALUES[i];
        return options[Math.floor(Math.random() * (options.length - 1)) + 1];
      }));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top Left */}
      <div className="fixed top-24 left-6 z-[9989] font-mono text-[9px] tracking-widest text-violet-500/[0.05] uppercase animate-[pulse-readout_4s_ease-in-out_infinite]">
        <div>{READOUT_VALUES[0][0]}: {values[0]}</div>
        <div>{READOUT_VALUES[1][0]}: {values[1]}</div>
      </div>
      {/* Top Right */}
      <div className="fixed top-24 right-6 z-[9989] font-mono text-[9px] tracking-widest text-violet-500/[0.05] uppercase text-right animate-[pulse-readout_4s_ease-in-out_infinite]">
        <div>{READOUT_VALUES[2][0]}: {values[2]}</div>
        <div>{READOUT_VALUES[3][0]}: {values[3]}</div>
      </div>
      {/* Bottom Left */}
      <div className="fixed bottom-24 left-6 z-[9989] font-mono text-[9px] tracking-widest text-violet-500/[0.05] uppercase animate-[pulse-readout_4s_ease-in-out_infinite]">
        <div>CORE_TEMP: NOMINAL</div>
        <div>LATENCY: 24MS</div>
      </div>
      {/* Bottom Right */}
      <div className="fixed bottom-24 right-6 z-[9989] font-mono text-[9px] tracking-widest text-violet-500/[0.05] uppercase text-right animate-[pulse-readout_4s_ease-in-out_infinite]">
        <div>BUILD: 2026.02.04</div>
        <div>SPROUTSLY_OS v2.4</div>
      </div>
    </>
  );
}

// ------------------------------------------------------------------------------
// SHIMMER CTA BUTTON - Purple to Emerald gradient with light streak
// ------------------------------------------------------------------------------

function ShimmerCTA({ children, href, variant = 'primary', className = '' }: { 
  children: React.ReactNode; 
  href: string; 
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  const isPrimary = variant === 'primary';
  
  return (
    <Link
      href={href}
      className={`relative overflow-hidden inline-flex items-center gap-3 font-black uppercase tracking-widest rounded-sm transition-all group ${
        isPrimary 
          ? 'px-12 py-5 bg-gradient-to-r from-violet-600 via-purple-500 to-emerald-500 text-white text-sm hover:shadow-[0_0_50px_rgba(139,92,246,0.5)]'
          : 'px-8 py-4 bg-emerald-500 text-slate-950 text-xs hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]'
      } ${className}`}
    >
      {/* Shimmer Effect */}
      <span 
        className="absolute inset-0 w-[200%] bg-gradient-to-r from-transparent via-white/30 to-transparent"
        style={{
          animation: 'shimmer 3s ease-in-out infinite',
          animationDelay: '1s',
        }}
      />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </Link>
  );
}

// ------------------------------------------------------------------------------
// GLITCH BUTTON COMPONENT - RGB Split + Corrupted Pixels
// ------------------------------------------------------------------------------

// Pre-computed pixel positions for glitch effect (pure at module level)
const GLITCH_PIXELS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  width: (i * 7 + 5) % 20 + 5,
  left: (i * 13 + 7) % 100,
  top: (i * 17 + 11) % 100,
  opacity: ((i * 23 + 19) % 80) / 100,
}));

function GlitchButton({ children, href, className = '' }: { children: React.ReactNode; href: string; className?: string }) {
  const [isGlitching, setIsGlitching] = useState(false);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const triggerGlitch = () => {
    setIsGlitching(true);
    
    if (buttonRef.current) {
      anime({
        targets: buttonRef.current,
        translateX: [
          { value: -3, duration: 50 },
          { value: 3, duration: 50 },
          { value: -2, duration: 50 },
          { value: 2, duration: 50 },
          { value: 0, duration: 50 }
        ],
        easing: 'easeInOutQuad'
      });
    }

    setTimeout(() => setIsGlitching(false), 300);
  };

  return (
    <Link
      ref={buttonRef}
      href={href}
      onMouseEnter={triggerGlitch}
      className={`relative overflow-hidden ${className}`}
    >
      {/* RGB Split Layers */}
      {isGlitching && (
        <>
          <span className="absolute inset-0 flex items-center justify-center text-red-500/50 translate-x-[2px] translate-y-[-1px]">
            {children}
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-cyan-500/50 translate-x-[-2px] translate-y-[1px]">
            {children}
          </span>
        </>
      )}
      {/* Main Content */}
      <span className="relative z-10">{children}</span>
      {/* Corrupted Pixels Effect */}
      {isGlitching && (
        <div className="absolute inset-0 pointer-events-none">
          {GLITCH_PIXELS.map((pixel) => (
            <div
              key={pixel.id}
              className="absolute bg-emerald-500"
              style={{
                width: `${pixel.width}px`,
                height: '2px',
                left: `${pixel.left}%`,
                top: `${pixel.top}%`,
                opacity: pixel.opacity,
              }}
            />
          ))}
        </div>
      )}
    </Link>
  );
}

// ==============================================================================
// ANIME.JS INTERACTIVE LANDING PAGE - CYBERPUNK EXPERIENCE
// Level 6 Intensity | Desktop First | "Drunk Grandma" Safe
// ==============================================================================

// ------------------------------------------------------------------------------
// CONTENT
// ------------------------------------------------------------------------------

const CONTENT = {
  hero: {
    subtitle: "NEURAL CODING PROTOCOL",
    title_1: "INITIALIZE",
    title_2: "YOUR MIND",
    cta: "BEGIN TRAINING"
  },
  missions: {
    title: "MISSIONS",
    subtitle: "LEARN PROTOCOLS",
    desc: "Navigate through interactive coding challenges. Each node represents a skill you'll master.",
    cta: "START MISSION"
  },
  gameHub: {
    title: "GAME HUB",
    subtitle: "SOLVE LOGIC",
    desc: "Drag and snap logic blocks to solve visual puzzles. Watch your code come alive.",
    cta: "PLAY NOW"
  },
  typewriter: {
    title: "TYPEWRITER",
    subtitle: "NEURAL SPEED",
    desc: "High-velocity syntax drills. Train your muscle memory to code at the speed of thought.",
    cta: "TEST SPEED"
  },
  playground: {
    title: "SANDBOX",
    subtitle: "EXPERIMENT FREELY",
    desc: "Unrestricted Python environment. Write code, see results, break things, learn.",
    cta: "OPEN LAB"
  }
};

// ------------------------------------------------------------------------------
// MAIN COMPONENT
// ------------------------------------------------------------------------------

export default function LandingPage() {
  const [hasInteracted, setHasInteracted] = useState(false);

  return (
    <div className="relative w-full bg-slate-950 overflow-hidden text-slate-200 selection:bg-violet-500/30">
      {/* Global CRT Atmosphere */}
      <GlobalAtmosphere />
      
      {/* Digital Dust - Environmental Storytelling */}
      <DataShards />
      
      {/* Ghost UI Readouts */}
      <GhostReadouts />
      
      <Navbar />
      <main className="relative w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth h-screen no-scrollbar">
        <HeroSection />
        <MissionsVignette />
        <GameHubVignette onInteract={() => setHasInteracted(true)} />
        <TypewriterVignette onInteract={() => setHasInteracted(true)} />
        <PlaygroundVignette onInteract={() => setHasInteracted(true)} />
      </main>
      
      {/* Floating Shimmer CTA - Appears after ANY interaction */}
      <AnimatePresence>
        {hasInteracted && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-[9995]"
          >
            <ShimmerCTA
              href="/auth/sign-up"
              variant="secondary"
              className="shadow-[0_0_40px_rgba(16,185,129,0.4)]"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              CREATE AGENT PROFILE
            </ShimmerCTA>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ------------------------------------------------------------------------------
// NAVBAR
// ------------------------------------------------------------------------------

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[9999] flex justify-between items-center px-8 lg:px-16 py-5 transition-all duration-500 ${
      scrolled ? 'bg-slate-950/95 backdrop-blur-xl border-b border-violet-500/10' : 'bg-transparent'
    }`}>
      <Link href="/" className="font-black tracking-tighter text-2xl uppercase text-slate-200 flex items-center gap-3 group">
        <div className="w-3 h-3 bg-violet-500 rounded-sm group-hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all" />
        SPROUTSLY
      </Link>

      <div className="flex items-center gap-8">
        <Link 
          href="/auth/sign-in" 
          className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-violet-400 transition-colors hidden md:block"
        >
          LOG_IN
        </Link>
        <ShimmerCTA
          href="/auth/sign-up"
          variant="secondary"
          className="px-6 py-3 text-xs"
        >
          <Zap className="w-4 h-4 fill-slate-950" />
          START FREE
        </ShimmerCTA>
      </div>
    </nav>
  );
}

// ------------------------------------------------------------------------------
// HERO SECTION - Neural Network Animation
// ------------------------------------------------------------------------------

function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Neural Network Nodes
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
      pulsePhase: number;
    }

    const nodes: Node[] = [];
    const nodeCount = 60;
    const connectionDistance = 200;

    // Initialize nodes from center
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: centerX,
        y: centerY,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 3 + 1,
        opacity: 0,
        pulsePhase: Math.random() * Math.PI * 2
      });
    }

    // Animate nodes expanding from center - 2 SECOND RULE
    anime({
      targets: nodes,
      x: () => Math.random() * canvas.width,
      y: () => Math.random() * canvas.height,
      opacity: () => Math.random() * 0.5 + 0.3,
      duration: 1200, // Faster expansion
      easing: 'easeOutExpo', // High-velocity exit
      delay: anime.stagger(15), // Tighter stagger
      complete: () => setIsLoaded(true)
    });

    // Animation loop
    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections - PURPLE PROTOCOL
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.1)';
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity = (1 - distance / connectionDistance) * 0.15;
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`; // PURPLE
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw and update nodes
      nodes.forEach((node, index) => {
        // Gentle floating movement
        node.x += node.vx * 0.3;
        node.y += node.vy * 0.3;

        // Bounce off edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Pulsing effect
        node.pulsePhase += 0.02;
        const pulse = Math.sin(node.pulsePhase) * 0.3 + 0.7;

        // Draw node - PURPLE PROTOCOL
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(139, 92, 246, ${node.opacity * pulse})`;
        ctx.fill();

        // Glow effect for some nodes
        if (index % 5 === 0) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(139, 92, 246, ${node.opacity * 0.1 * pulse})`;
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

  // Text reveal animation - 2 SECOND RULE
  useEffect(() => {
    if (!isLoaded) return;

    const timeline = anime.timeline({
      easing: 'easeOutExpo' // High-velocity easing
    });

    timeline
      .add({
        targets: subtitleRef.current,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 400 // Snappier
      })
      .add({
        targets: titleRef.current?.querySelectorAll('.char'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 300,
        delay: anime.stagger(20) // Tighter stagger
      }, '-=200')
      .add({
        targets: ctaRef.current,
        opacity: [0, 1],
        translateY: [15, 0],
        scale: [0.95, 1],
        duration: 400
      }, '-=100');
  }, [isLoaded]);

  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative snap-start snap-always overflow-hidden">
      {/* Neural Network Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none"
      />

      {/* Central Glow - PURPLE PROTOCOL */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <div 
          ref={subtitleRef}
          className="text-xs font-bold uppercase tracking-[0.5em] text-violet-400 mb-8 opacity-0"
        >
          {CONTENT.hero.subtitle}
        </div>

        <div ref={titleRef} className="overflow-hidden">
          <h1 className="text-[10vw] lg:text-[8vw] font-black tracking-tighter leading-[0.85] mb-12">
            <span className="block text-slate-200">
              {CONTENT.hero.title_1.split('').map((char, i) => (
                <span key={i} className="char inline-block opacity-0">{char}</span>
              ))}
            </span>
            <span className="block text-violet-400">
              {CONTENT.hero.title_2.split('').map((char, i) => (
                <span key={i} className="char inline-block opacity-0">{char === ' ' ? '\u00A0' : char}</span>
              ))}
            </span>
          </h1>
        </div>

        <div ref={ctaRef} className="opacity-0">
          <ShimmerCTA href="/auth/sign-up" variant="primary">
            <Play className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
            {CONTENT.hero.cta}
          </ShimmerCTA>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }} // Faster appearance
        className="absolute bottom-12 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] text-slate-500 uppercase tracking-[0.4em]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-violet-500/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ------------------------------------------------------------------------------
// MISSIONS VIGNETTE - SVG Path Drawing
// ------------------------------------------------------------------------------

function MissionsVignette() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [activeNode, setActiveNode] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible || !pathRef.current) return;

    const path = pathRef.current;
    const pathLength = path.getTotalLength();

    // Set up the path for animation
    path.style.strokeDasharray = `${pathLength}`;
    path.style.strokeDashoffset = `${pathLength}`;

    // Animate path drawing
    anime({
      targets: path,
      strokeDashoffset: [pathLength, 0],
      duration: 2000,
      easing: 'linear',
      complete: () => {
        // Animate nodes appearing sequentially
        anime({
          targets: nodesRef.current,
          scale: [0, 1],
          opacity: [0, 1],
          duration: 400,
          delay: anime.stagger(150),
          easing: 'easeOutElastic(1, 0.5)'
        });
      }
    });
  }, [isVisible]);

  const handleNodeHover = (index: number) => {
    setActiveNode(index);
    if (nodesRef.current[index]) {
      anime({
        targets: nodesRef.current[index],
        scale: 1.3,
        duration: 300,
        easing: 'easeOutElastic(1, 0.5)'
      });
    }
  };

  const handleNodeLeave = (index: number) => {
    setActiveNode(null);
    if (nodesRef.current[index]) {
      anime({
        targets: nodesRef.current[index],
        scale: 1,
        duration: 300,
        easing: 'easeOutQuad'
      });
    }
  };

  const missionNodes = [
    { x: 15, y: 50, label: "BASICS", level: "01" },
    { x: 35, y: 30, label: "LOOPS", level: "02" },
    { x: 55, y: 55, label: "FUNCTIONS", level: "03" },
    { x: 75, y: 35, label: "DATA", level: "04" },
    { x: 90, y: 50, label: "MASTER", level: "05" }
  ];

  return (
    <section 
      ref={sectionRef}
      className="h-screen w-full snap-start snap-always flex items-center justify-center relative overflow-hidden bg-slate-950"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="w-full max-w-7xl px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Info */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <Box className="w-8 h-8 text-emerald-400" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-400">{CONTENT.missions.subtitle}</span>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter text-slate-200 mb-6">
            {CONTENT.missions.title}
          </h2>
          
          <p className="text-lg text-slate-400 font-light leading-relaxed mb-10 max-w-md">
            {CONTENT.missions.desc}
          </p>

          <Link
            href="/missions"
            className="inline-flex items-center gap-3 px-10 py-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-black uppercase tracking-widest rounded-sm hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all group"
          >
            {CONTENT.missions.cta}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Right: Interactive Mission Path */}
        <div className="relative h-[400px] lg:h-[500px]">
          {/* SVG Path */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              ref={pathRef}
              d="M 15 50 Q 25 30 35 30 Q 45 30 55 55 Q 65 80 75 35 Q 82 10 90 50"
              fill="none"
              stroke="rgba(16, 185, 129, 0.4)"
              strokeWidth="0.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Mission Nodes */}
          {missionNodes.map((node, index) => (
            <div
              key={index}
              ref={el => { nodesRef.current[index] = el; }}
              className="absolute cursor-pointer opacity-0"
              style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
              onMouseEnter={() => handleNodeHover(index)}
              onMouseLeave={() => handleNodeLeave(index)}
            >
              <div className={`relative w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                activeNode === index 
                  ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.6)]' 
                  : 'bg-slate-900 border-emerald-500/30 hover:border-emerald-500/60'
              }`}>
                <span className={`text-xs font-black tracking-wider ${activeNode === index ? 'text-slate-950' : 'text-emerald-400'}`}>
                  {node.level}
                </span>
                
                {/* Pulse ring */}
                <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping" style={{ animationDuration: '2s' }} />
              </div>

              {/* Label */}
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 whitespace-nowrap ${
                activeNode === index ? 'text-emerald-400 opacity-100' : 'text-slate-500 opacity-60'
              }`}>
                {node.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------------------------
// GAME HUB VIGNETTE - REAL GAME ENGINE FROM LEVEL A-6
// ------------------------------------------------------------------------------

// Level A-6 Config from CommandCenter (5x5 grid, gap at x=2)
const LEVEL_CONFIG = {
  gridWidth: 5,
  gridHeight: 5,
  start: { x: 0, y: 0, dir: 'S' as const },
  target: { x: 4, y: 4 },
  hazards: [
    { x: 0, y: 2 }, { x: 1, y: 2 }, 
    { x: 3, y: 2 }, { x: 4, y: 2 },
  ],
  star: { x: 2, y: 4 }, // Neural Node position
};

// Solution for Level A-6: 
// turn_left (face E), move x2 to gap, turn_right (face S), move x4 through gap, turn_left (face E), move x2 to target
type Direction = 'N' | 'E' | 'S' | 'W';
const rotateRight: Record<Direction, Direction> = { N: 'E', E: 'S', S: 'W', W: 'N' };
const rotateLeft: Record<Direction, Direction> = { N: 'W', W: 'S', S: 'E', E: 'N' };
const directionDelta: Record<Direction, { dx: number; dy: number }> = {
  N: { dx: 0, dy: -1 },
  E: { dx: 1, dy: 0 },
  S: { dx: 0, dy: 1 },
  W: { dx: -1, dy: 0 },
};

function GameHubVignette({ onInteract }: { onInteract: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridCellsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [cellsSpawned, setCellsSpawned] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [robot, setRobot] = useState<{ x: number; y: number; dir: Direction }>(LEVEL_CONFIG.start);
  const [completed, setCompleted] = useState(false);
  const [currentCommand, setCurrentCommand] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<{text: string, type: 'info' | 'success' | 'system'}[]>([]);
  const [starCollected, setStarCollected] = useState(false);
  const [currentCmdIndex, setCurrentCmdIndex] = useState(-1);
  const gridRef = useRef<HTMLDivElement>(null);

  // Level A-6 Solution Commands (11 optimal moves)
  const SOLUTION_COMMANDS = React.useMemo(() => [
    'turn_left()',      // S → E
    'move_forward()',   // (0,0) → (1,0)
    'move_forward()',   // (1,0) → (2,0)
    'turn_right()',     // E → S
    'move_forward()',   // (2,0) → (2,1)
    'move_forward()',   // (2,1) → (2,2) GAP!
    'move_forward()',   // (2,2) → (2,3)
    'move_forward()',   // (2,3) → (2,4)
    'turn_left()',      // S → E
    'move_forward()',   // (2,4) → (3,4)
    'move_forward()',   // (3,4) → (4,4) TARGET!
  ], []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Staggered cell spawn animation
  useEffect(() => {
    if (!isVisible || cellsSpawned) return;

    const cells = gridCellsRef.current.filter(Boolean);
    
    anime({
      targets: cells,
      scale: [0, 1],
      opacity: [0, 1],
      duration: 400,
      delay: anime.stagger(30, { grid: [5, 5], from: 'center' }),
      easing: 'easeOutElastic(1, 0.8)',
      complete: () => setCellsSpawned(true)
    });
  }, [isVisible, cellsSpawned]);

  const executeCommands = useCallback(async () => {
    if (isAnimating || completed || !cellsSpawned) return;
    setIsAnimating(true);
    setStarCollected(false);
    onInteract();

    // Initialize terminal
    setTerminalLogs([
      { text: 'System initialized. Focus Mode active.', type: 'system' },
      { text: 'Compiling script...', type: 'info' },
    ]);

    let currentRobot: { x: number; y: number; dir: Direction } = { ...LEVEL_CONFIG.start };
    setRobot(currentRobot);

    await new Promise(r => setTimeout(r, 600));
    setTerminalLogs(prev => [...prev, { text: 'Executing commands...', type: 'system' }]);

    for (let i = 0; i < SOLUTION_COMMANDS.length; i++) {
      const cmd = SOLUTION_COMMANDS[i];
      setCurrentCommand(cmd);
      setCurrentCmdIndex(i);
      
      // Add command to terminal
      setTerminalLogs(prev => [...prev, { text: `> ${cmd}`, type: 'info' }]);
      
      await new Promise(r => setTimeout(r, 400));

      if (cmd === 'turn_right()') {
        currentRobot = { ...currentRobot, dir: rotateRight[currentRobot.dir] };
      } else if (cmd === 'turn_left()') {
        currentRobot = { ...currentRobot, dir: rotateLeft[currentRobot.dir] };
      } else if (cmd === 'move_forward()') {
        const { dx, dy } = directionDelta[currentRobot.dir];
        currentRobot = { ...currentRobot, x: currentRobot.x + dx, y: currentRobot.y + dy };
      }
      
      setRobot({ ...currentRobot });

      // Check for star collection
      if (currentRobot.x === LEVEL_CONFIG.star.x && currentRobot.y === LEVEL_CONFIG.star.y && !starCollected) {
        setStarCollected(true);
        setTerminalLogs(prev => [...prev, { text: 'Neural Node Synchronized.', type: 'success' }]);
      }
      
      // Pulse animation on current cell
      const cellIdx = currentRobot.y * 5 + currentRobot.x;
      if (gridCellsRef.current[cellIdx]) {
        anime({
          targets: gridCellsRef.current[cellIdx],
          scale: [1, 1.1, 1],
          duration: 200,
          easing: 'easeOutQuad'
        });
      }
    }

    setCurrentCommand('MISSION_COMPLETE');
    setCurrentCmdIndex(-1);
    setTerminalLogs(prev => [...prev, 
      { text: 'TARGET REACHED: Mission complete.', type: 'success' },
      { text: 'All systems nominal.', type: 'system' }
    ]);
    setCompleted(true);
    setIsAnimating(false);

    // Victory pulse effect
    if (gridRef.current) {
      anime({
        targets: gridRef.current,
        boxShadow: [
          '0 0 0 rgba(168, 85, 247, 0)',
          '0 0 100px rgba(168, 85, 247, 0.8)',
          '0 0 60px rgba(168, 85, 247, 0.4)'
        ],
        duration: 1000,
        easing: 'easeOutQuad'
      });
    }
  }, [isAnimating, completed, cellsSpawned, SOLUTION_COMMANDS, onInteract, starCollected]);

  const handleReset = () => {
    setRobot(LEVEL_CONFIG.start);
    setCompleted(false);
    setCurrentCommand('');
    setTerminalLogs([]);
    setStarCollected(false);
    setCurrentCmdIndex(-1);
  };

  const isHazard = (x: number, y: number) => 
    LEVEL_CONFIG.hazards.some(h => h.x === x && h.y === y);

  const getCellContent = (x: number, y: number) => {
    const isRobotHere = robot.x === x && robot.y === y;
    const isTarget = LEVEL_CONFIG.target.x === x && LEVEL_CONFIG.target.y === y;
    const isStar = LEVEL_CONFIG.star.x === x && LEVEL_CONFIG.star.y === y && !starCollected;

    if (isRobotHere) {
      // Use the REAL SproutEIcon with direction
      return (
        <motion.div 
          className="relative z-10"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
        >
          <SproutEIcon size="sm" direction={robot.dir} />
        </motion.div>
      );
    }

    if (isTarget) {
      // Match the REAL game target - exact dimensions from CommandCenter
      return (
        <div className="relative flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-500/40" />
          <div className="absolute w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_15px_#10b981]" />
          <div className="absolute w-8 h-8 rounded-full bg-emerald-500/30 animate-ping" style={{ animationDuration: '2s' }} />
        </div>
      );
    }

    if (isStar) {
      // Neural Node - exact styling from CommandCenter
      return (
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [45, 225, 405] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-5 h-5 border-2 border-sky-400 rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.3)]"
        >
          <div className="w-1.5 h-1.5 bg-sky-400 blur-[1px]" />
        </motion.div>
      );
    }

    return null;
  };

  return (
    <section 
      ref={sectionRef}
      className="h-screen w-full snap-start snap-always flex items-center justify-center relative overflow-hidden bg-slate-900"
    >
      {/* Purple accent background */}
      <div className="absolute top-1/2 right-0 w-[700px] h-[700px] bg-purple-500/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="w-full max-w-7xl px-8 lg:px-16">
        
        {/* Main Game Layout - 3 column like real game */}
        <div className="flex gap-4 items-start justify-center">
          
          {/* Left Column: Grid + Code Editor */}
          <div className="flex flex-col gap-4">
            
            {/* Grid Container */}
            <div 
              ref={gridRef}
              className={`relative bg-slate-950/80 backdrop-blur-xl border-2 rounded-2xl p-4 transition-all duration-500 flex-shrink-0 ${
                completed 
                  ? 'border-purple-500 shadow-[0_0_60px_rgba(168,85,247,0.4)]' 
                  : 'border-purple-500/30'
              }`}
            >
              {/* Grid Header */}
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-purple-500/20">
                <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">LEVEL_06</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-purple-400 rounded-full" />
                </div>
              </div>

              {/* 5x5 Grid - Using REAL game components */}
              <div className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: 25 }).map((_, idx) => {
                  const x = idx % 5;
                  const y = Math.floor(idx / 5);
                  const hazard = isHazard(x, y);
                  const isTargetCell = x === LEVEL_CONFIG.target.x && y === LEVEL_CONFIG.target.y;
                  
                  return (
                    <div
                      key={idx}
                      ref={el => { gridCellsRef.current[idx] = el; }}
                      className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl flex items-center justify-center transition-all duration-200 opacity-0 relative overflow-hidden ${
                        isTargetCell
                          ? 'bg-emerald-500/10 border border-emerald-500/30'
                          : !hazard 
                            ? 'bg-slate-800/60 border border-slate-700/40'
                            : 'border border-transparent'
                      }`}
                    >
                      {hazard && <HazardBlock active={true} />}
                      {getCellContent(x, y)}
                    </div>
                  );
                })}
              </div>

              {/* Command Display */}
              <div className="mt-3 pt-3 border-t border-purple-500/20">
                <span className="text-[9px] text-slate-500 font-mono uppercase">
                  {completed ? '✓ COMPLETE' : isAnimating ? currentCommand : 'READY'}
                </span>
              </div>
            </div>

            {/* Code Panel Below Grid */}
            <div className="bg-slate-950/90 border border-slate-700/50 rounded-lg overflow-hidden">
              {/* Code Header */}
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-900/80 border-b border-slate-700/50">
                <Code className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-wider">NEURAL_SCRIPT.PY</span>
              </div>
              
              {/* Code Content - Show commands with highlighting */}
              <div className="p-3 font-mono text-[11px] space-y-0.5 max-h-[180px] overflow-y-auto">
                <div className="text-slate-500"># MISSION: CHOKEPOINT EXTRACTION</div>
                <div className="text-slate-600 text-[10px]"># Navigate through the gap in the hazard wall</div>
                <div className="h-2" />
                {SOLUTION_COMMANDS.map((cmd, i) => (
                  <div 
                    key={i} 
                    className={`transition-all duration-200 ${
                      currentCmdIndex === i 
                        ? 'text-cyan-400 bg-cyan-500/10 -mx-3 px-3 py-0.5' 
                        : currentCmdIndex > i 
                          ? 'text-slate-600' 
                          : 'text-purple-400'
                    }`}
                  >
                    {cmd}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column: Terminal Output */}
          <div className="flex flex-col gap-4 w-[260px]">
            {/* Terminal Panel */}
            <div className="bg-slate-950/90 border border-slate-700/50 rounded-lg overflow-hidden h-full">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-3 py-2 bg-slate-900/80 border-b border-slate-700/50">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500/80" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-wider">{'>'}_SYSTEM OUTPUT</span>
              </div>
              
              {/* Terminal Content */}
              <div className="p-3 font-mono text-[10px] space-y-1 overflow-y-auto h-[280px]">
                {terminalLogs.length === 0 ? (
                  <div className="text-slate-600 italic">Waiting for execution...</div>
                ) : (
                  terminalLogs.map((log, i) => (
                    <div 
                      key={i} 
                      className={`${
                        log.type === 'success' ? 'text-emerald-400' : 
                        log.type === 'system' ? 'text-yellow-400' : 
                        'text-slate-400'
                      }`}
                    >
                      {log.text}
                    </div>
                  ))
                )}
                {isAnimating && (
                  <div className="text-cyan-400 animate-pulse">_</div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Control Panel + Info */}
          <div className="flex flex-col gap-4 w-[200px]">
            
            {/* Neural Sync Status */}
            <div className="bg-slate-950/90 border border-purple-500/30 rounded-lg p-4">
              <div className="text-[10px] text-purple-400 font-mono uppercase tracking-wider mb-3">NEURAL SYNC</div>
              <div className="flex flex-col gap-1">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div 
                    key={i}
                    className={`h-2 rounded-sm transition-all duration-500 ${
                      completed ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 
                      isAnimating ? 'bg-purple-500 animate-pulse' : 'bg-purple-500/60'
                    }`}
                  />
                ))}
              </div>
              <div className="text-[9px] text-emerald-400 font-mono mt-2 text-center">
                {completed ? 'SYNCED' : isAnimating ? 'SYNCING...' : 'ONLINE_STABLE'}
              </div>
            </div>

            {/* Health Monitor */}
            <div className="bg-slate-950/90 border border-slate-700/50 rounded-lg p-4">
              <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-3">HEALTH MONITOR</div>
              <div className="flex justify-center gap-3">
                {[1, 2, 3].map((i) => (
                  <div 
                    key={i}
                    className="w-6 h-8 border-2 border-purple-500/40 rounded-sm bg-purple-500/10"
                  />
                ))}
              </div>
            </div>

            {/* Neural Node Display */}
            <div className="bg-slate-950/90 border border-slate-700/50 rounded-lg p-4">
              <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-3 text-center">NEURAL NODE</div>
              <div className="flex justify-center">
                <motion.div 
                  animate={{ 
                    scale: starCollected ? [1, 1.3, 1] : [1, 1.1, 1], 
                    rotate: [45, 225, 405] 
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className={`w-8 h-8 border-2 rotate-45 flex items-center justify-center ${
                    starCollected 
                      ? 'border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.5)]' 
                      : 'border-slate-600'
                  }`}
                >
                  <div className={`w-2 h-2 blur-[2px] ${starCollected ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                </motion.div>
              </div>
              <div className="text-[9px] font-mono mt-2 text-center">
                {starCollected ? (
                  <span className="text-emerald-400">COLLECTED</span>
                ) : (
                  <span className="text-slate-600">PENDING</span>
                )}
              </div>
            </div>

            {/* Execute Buttons */}
            <div className="flex flex-col gap-2 mt-2">
              <button
                onClick={executeCommands}
                disabled={isAnimating || completed}
                className={`w-full py-3 px-4 font-mono text-[11px] font-bold uppercase tracking-wider rounded transition-all ${
                  isAnimating || completed
                    ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                }`}
              >
                {isAnimating ? 'EXECUTING...' : completed ? 'COMPLETE' : 'INITIATE PROTOCOL'}
              </button>
              
              <button
                onClick={handleReset}
                disabled={isAnimating}
                className="w-full py-2 px-4 font-mono text-[10px] uppercase tracking-wider rounded bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                EMERGENCY RESET
              </button>
            </div>

            {/* Game Hub CTA */}
            <Link
              href="/game-hub"
              className="mt-4 flex items-center justify-center gap-2 py-3 px-4 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-[10px] font-bold uppercase tracking-widest rounded hover:bg-purple-500/20 hover:border-purple-500/50 transition-all group"
            >
              PLAY NOW
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>

        {/* Title Section Below */}
        <div className="text-center mt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-lg">
              <Gamepad2 className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-purple-400">{CONTENT.gameHub.subtitle}</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-slate-200 mb-4">
            {CONTENT.gameHub.title}
          </h2>
          
          <p className="text-base text-slate-400 font-light leading-relaxed max-w-xl mx-auto">
            {CONTENT.gameHub.desc}
          </p>
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------------------------
// TYPEWRITER VIGNETTE - REAL UI FROM APP with Auto-Animate on Hover
// ------------------------------------------------------------------------------

function TypewriterVignette({ onInteract }: { onInteract: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typedChars, setTypedChars] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Real code from the typewriter app - memoized to prevent re-renders
  const codeTokens = React.useMemo(() => [
    { text: 'name', type: 'variable' },
    { text: ' = ', type: 'operator' },
    { text: '"Sproutsly"', type: 'string' },
    { text: '\n', type: 'normal' },
    { text: 'print', type: 'function' },
    { text: '(', type: 'normal' },
    { text: '"Hello,"', type: 'string' },
    { text: ', name)', type: 'normal' },
    { text: '\n', type: 'normal' },
    { text: 'print', type: 'function' },
    { text: '(', type: 'normal' },
    { text: '"Nice to meet you!"', type: 'string' },
    { text: ')', type: 'normal' },
  ], []);

  const totalChars = codeTokens.reduce((acc, token) => acc + token.text.length, 0);

  // Terminal output after "execution"
  const terminalOutput = [
    '>>> Running sandbox.py...',
    'Hello, Sproutsly',
    'Nice to meet you!',
    '>>> Process exited with code 0',
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Auto-start typing on hover
  const startTyping = useCallback(() => {
    if (isTyping || hasStarted) return;
    setIsTyping(true);
    setHasStarted(true);
    setTypedChars(0);
    setShowOutput(false);
    onInteract();

    let currentChar = 0;
    const typeInterval = setInterval(() => {
      if (currentChar <= totalChars) {
        setTypedChars(currentChar);
        currentChar++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        // Show terminal output after typing
        setTimeout(() => setShowOutput(true), 300);
      }
    }, 35); // ~28 chars/sec typing speed
  }, [isTyping, hasStarted, totalChars, onInteract]);

  const handleReset = () => {
    setTypedChars(0);
    setShowOutput(false);
    setHasStarted(false);
  };

  // Render typed code with proper syntax highlighting
  const renderTypedCode = () => {
    let charCount = 0;
    const elements: React.ReactNode[] = [];

    for (let i = 0; i < codeTokens.length; i++) {
      const token = codeTokens[i];
      const tokenStart = charCount;
      const tokenEnd = charCount + token.text.length;

      if (tokenStart >= typedChars) break;

      const visibleText = token.text.slice(0, Math.max(0, typedChars - tokenStart));
      
      if (visibleText) {
        const colorClass = {
          variable: 'text-slate-200',
          operator: 'text-slate-400',
          keyword: 'text-purple-400',
          function: 'text-slate-400',
          string: 'text-emerald-400',
          number: 'text-amber-400',
          comment: 'text-slate-500',
          normal: 'text-slate-300',
        }[token.type] || 'text-slate-300';

        elements.push(
          <span key={i} className={colorClass}>
            {visibleText}
          </span>
        );
      }

      charCount = tokenEnd;
    }

    return elements;
  };

  // Track recent chars for echo effect
  const [echoChars, setEchoChars] = useState<{char: string, index: number, time: number}[]>([]);
  
  // Add echo when typing
  useEffect(() => {
    if (typedChars > 0 && isTyping) {
      // Get the current character
      let count = 0;
      for (const token of codeTokens) {
        if (count + token.text.length >= typedChars) {
          const charIndex = typedChars - count - 1;
          if (charIndex >= 0 && charIndex < token.text.length) {
            const char = token.text[charIndex];
            if (char && char !== '\n') {
              setEchoChars(prev => [...prev.slice(-5), { char, index: typedChars, time: Date.now() }]);
            }
          }
          break;
        }
        count += token.text.length;
      }
    }
  }, [typedChars, isTyping, codeTokens]);
  
  // Clean up old echoes
  useEffect(() => {
    const interval = setInterval(() => {
      setEchoChars(prev => prev.filter(e => Date.now() - e.time < 300));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="h-screen w-full snap-start snap-always flex flex-col items-center justify-center relative overflow-hidden bg-slate-950"
    >
      {/* Amber accent background */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-500/10 blur-[180px] rounded-full pointer-events-none" />

      {/* Settings Bar - EXACT replica from app */}
      <div className="w-[90%] lg:w-[80%] max-w-4xl mb-6">
        <div className="bg-slate-950/95 backdrop-blur-xl border border-slate-800/80 rounded-xl shadow-2xl shadow-black/50">
          <div className="h-14 px-6 flex items-center justify-between">
            {/* SECTOR Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mr-2">SECTOR</span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="w-[80px] py-1.5 rounded-md text-xs font-mono font-bold uppercase tracking-wider text-center bg-emerald-500/30 text-emerald-400 border-2 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                  ALPHA
                </div>
                <div className="w-[80px] py-1.5 rounded-md text-xs font-mono font-bold uppercase tracking-wider text-center text-slate-500">
                  BETA
                </div>
                <div className="w-[80px] py-1.5 rounded-md text-xs font-mono font-bold uppercase tracking-wider text-center text-slate-500">
                  GAMMA
                </div>
              </div>
            </div>

            {/* MODE Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mr-2">MODE</span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="w-[60px] py-1.5 rounded-md text-xs font-mono font-bold uppercase tracking-wider text-center bg-cyan-500/30 text-cyan-400 border-2 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] flex items-center justify-center gap-1">
                  <span>⏱</span> TIME
                </div>
                <div className="w-[60px] py-1.5 rounded-md text-xs font-mono font-bold uppercase tracking-wider text-center text-slate-500 flex items-center justify-center gap-1">
                  # LINES
                </div>
              </div>
            </div>

            {/* SECONDS Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 mr-2">SECONDS</span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="w-[40px] py-1.5 rounded-md text-xs font-mono font-bold text-center bg-amber-500/30 text-amber-400 border-2 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)]">
                  30
                </div>
                <div className="w-[40px] py-1.5 rounded-md text-xs font-mono font-bold text-center text-slate-500">60</div>
                <div className="w-[40px] py-1.5 rounded-md text-xs font-mono font-bold text-center text-slate-500">120</div>
              </div>
            </div>

            {/* Sound Toggle */}
            <div className="flex items-center gap-1 p-1 rounded-lg border-2 bg-cyan-500/30 text-cyan-400 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              <span className="px-2 text-sm">🔊</span>
              <span className="text-xs font-mono font-bold uppercase pr-2">ON</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Code + Terminal Split */}
      <div 
        ref={terminalRef}
        className="w-[90%] lg:w-[80%] max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-4"
        onMouseEnter={startTyping}
      >
        {/* Code Panel - LEFT */}
        <div className={`bg-slate-900/90 backdrop-blur-xl border-2 rounded-2xl overflow-hidden transition-all duration-500 ${
          isTyping || hasStarted
            ? 'border-amber-500/50 shadow-[0_0_60px_rgba(245,158,11,0.2)]' 
            : 'border-slate-700/50 hover:border-amber-500/30'
        }`}>
          {/* Code Panel Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-[10px] text-slate-500 font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest">sandbox.py</span>
            </div>
          </div>

          {/* Code Area - with Shadow-Code Echo */}
          <div className="p-6 font-[family-name:var(--font-jetbrains-mono)] text-2xl lg:text-3xl leading-relaxed min-h-[280px] tracking-[0.02em] relative">
            {/* Echo Layer - Purple afterimage */}
            <div className="absolute inset-6 pointer-events-none">
              {echoChars.map((echo, i) => {
                const age = Date.now() - echo.time;
                const opacity = Math.max(0, 1 - age / 300);
                return (
                  <span 
                    key={`${echo.index}-${i}`}
                    className="absolute text-violet-500 blur-[1px] transition-opacity duration-300"
                    style={{ 
                      opacity: opacity * 0.6,
                      left: `${(echo.index % 20) * 0.8}em`,
                      top: `${Math.floor(echo.index / 20) * 1.6}em`,
                    }}
                  >
                    {echo.char}
                  </span>
                );
              })}
            </div>
            
            {typedChars > 0 ? (
              <pre className="whitespace-pre-wrap relative z-10">
                {renderTypedCode()}
                {isTyping && (
                  <span className="inline-block w-3 h-8 bg-amber-400 ml-0.5 animate-pulse" />
                )}
              </pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-[240px] text-slate-500">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Play className="w-20 h-20 mb-6 text-purple-500/40" />
                </motion.div>
                <span className="text-sm uppercase tracking-widest">Press any key to start</span>
              </div>
            )}
          </div>
        </div>

        {/* Terminal Output Panel - RIGHT */}
        <div className={`bg-slate-950/90 backdrop-blur-xl border-2 rounded-2xl overflow-hidden transition-all duration-500 ${
          showOutput
            ? 'border-emerald-500/50 shadow-[0_0_60px_rgba(16,185,129,0.2)]' 
            : 'border-slate-700/50'
        }`}>
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-700/50">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] text-slate-500 font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest">OUTPUT</span>
            </div>
            {showOutput && (
              <span className="text-[9px] text-emerald-400 animate-pulse">● LIVE</span>
            )}
          </div>

          {/* Terminal Output */}
          <div className="p-6 font-[family-name:var(--font-jetbrains-mono)] text-sm leading-relaxed min-h-[280px]">
            {showOutput ? (
              <div className="space-y-2">
                {terminalOutput.map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    className={
                      line.startsWith('>>>') 
                        ? 'text-slate-500' 
                        : 'text-emerald-400'
                    }
                  >
                    {line}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="h-[240px] flex items-center justify-center text-slate-600">
                <span className="text-[10px] uppercase tracking-widest">Awaiting execution...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reset & CTA */}
      <div className="w-[90%] lg:w-[80%] max-w-4xl mt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <Keyboard className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400 block">{CONTENT.typewriter.subtitle}</span>
            <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-200">{CONTENT.typewriter.title}</h2>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {hasStarted && (
            <button
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-amber-400 transition-colors uppercase tracking-widest"
            >
              Reset
            </button>
          )}
          <Link
            href="/typewriter"
            className="inline-flex items-center gap-3 px-8 py-3 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black uppercase tracking-widest rounded-sm hover:bg-amber-500/20 hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all group"
          >
            {CONTENT.typewriter.cta}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------------------------
// PLAYGROUND VIGNETTE - 80% Width Command Center with Parallax Grid
// ------------------------------------------------------------------------------

function PlaygroundVignette({ onInteract }: { onInteract: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [codeLines, setCodeLines] = useState<string[]>([]);
  const [showCta, setShowCta] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const pythonCode = React.useMemo(() => [
    'import neural',
    'from matrix import *',
    '',
    'def bloom():',
    '    shapes = []',
    '    for i in range(8):',
    '        angle = i * 45',
    '        shapes.append(',
    '            create_node(angle)',
    '        )',
    '    return shapes',
    '',
    '# Execute',
    'bloom()'
  ], []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Mouse parallax effect
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePos({ x: x * 20, y: y * 20 });
  }, []);

  const handleClick = useCallback(() => {
    if (isClicked) return;
    setIsClicked(true);
    onInteract();

    // Reveal code lines with stagger
    pythonCode.forEach((line, index) => {
      setTimeout(() => {
        setCodeLines(prev => [...prev, line]);
        
        // Show CTA after all lines revealed
        if (index === pythonCode.length - 1) {
          setTimeout(() => setShowCta(true), 500);
        }
      }, index * 80);
    });

    // Draw bloom on canvas
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    const centerX = canvas.offsetWidth / 2;
    const centerY = canvas.offsetHeight / 2;

    // Animate geometric bloom
    interface Shape {
      angle: number;
      distance: number;
      targetDistance: number;
      size: number;
      opacity: number;
      rotation: number;
    }

    const shapes: Shape[] = [];
    for (let i = 0; i < 8; i++) {
      shapes.push({
        angle: i * 45,
        distance: 0,
        targetDistance: 100 + Math.random() * 50,
        size: 25 + Math.random() * 25,
        opacity: 0,
        rotation: 0
      });
    }

    anime({
      targets: shapes,
      distance: (el: Shape) => el.targetDistance,
      opacity: 1,
      rotation: 45,
      duration: 1500,
      easing: 'easeOutExpo',
      delay: anime.stagger(100),
      update: () => {
        ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

        shapes.forEach(shape => {
          const x = centerX + Math.cos(shape.angle * Math.PI / 180) * shape.distance;
          const y = centerY + Math.sin(shape.angle * Math.PI / 180) * shape.distance;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(shape.rotation * Math.PI / 180);
          ctx.globalAlpha = shape.opacity;

          // Draw diamond shape with glow
          ctx.shadowColor = 'rgba(59, 130, 246, 0.8)';
          ctx.shadowBlur = 15;

          ctx.beginPath();
          ctx.moveTo(0, -shape.size / 2);
          ctx.lineTo(shape.size / 2, 0);
          ctx.lineTo(0, shape.size / 2);
          ctx.lineTo(-shape.size / 2, 0);
          ctx.closePath();

          ctx.strokeStyle = 'rgba(59, 130, 246, 0.9)';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = 'rgba(59, 130, 246, 0.15)';
          ctx.fill();

          ctx.restore();

          // Connection lines to center
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(x, y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${shape.opacity * 0.4})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        // Center dot with glow
        ctx.shadowColor = 'rgba(59, 130, 246, 1)';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.9)';
        ctx.fill();
      }
    });
  }, [isClicked, pythonCode, onInteract]);

  const handleReset = () => {
    setIsClicked(false);
    setCodeLines([]);
    setShowCta(false);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="h-screen w-full snap-start snap-always flex flex-col items-center justify-center relative overflow-hidden bg-slate-900"
      onMouseMove={handleMouseMove}
    >
      {/* Blue accent background */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-blue-500/10 blur-[180px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="w-[90%] lg:w-[80%] max-w-6xl mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <Terminal className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 block mb-1">{CONTENT.playground.subtitle}</span>
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-slate-200">
              {CONTENT.playground.title}
            </h2>
          </div>
          <div className="ml-auto hidden lg:block">
            <Link
              href="/playground"
              className="inline-flex items-center gap-3 px-8 py-3 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest rounded-sm hover:bg-blue-500/20 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all group"
            >
              {CONTENT.playground.cta}
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 80% Width Command Center - 50/50 Split */}
      <div className="w-[90%] lg:w-[80%] max-w-6xl h-[55vh] lg:h-[60vh]">
        <div className="grid grid-cols-2 gap-4 h-full">
          
          {/* Code Panel */}
          <div className="bg-slate-950/90 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl overflow-hidden flex flex-col hover:border-blue-500/30 transition-all">
            <div className="px-5 py-3 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest">sandbox.py</span>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <div className="w-2 h-2 rounded-full bg-slate-700" />
                <div className="w-2 h-2 rounded-full bg-blue-500" />
              </div>
            </div>
            <div className="p-5 font-[family-name:var(--font-jetbrains-mono)] text-sm text-blue-300/90 leading-relaxed overflow-auto flex-1">
              {codeLines.length > 0 ? (
                codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={line.startsWith('#') ? 'text-slate-500' : line.startsWith('def') || line.startsWith('for') || line.startsWith('return') || line.startsWith('import') || line.startsWith('from') ? 'text-purple-400' : ''}
                  >
                    {line || '\u00A0'}
                  </motion.div>
                ))
              ) : (
                <div className="h-full flex items-center justify-center text-slate-600">
                  <span className="text-[10px] uppercase tracking-widest">Click output to run</span>
                </div>
              )}
            </div>
            
            {/* CTA after execution */}
            {showCta && (
              <motion.div 
                className="p-4 border-t border-slate-800"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <GlitchButton
                  href="/auth/sign-up"
                  className="block w-full py-3 bg-blue-500/20 border border-blue-500/40 text-blue-400 text-center text-xs font-black uppercase tracking-widest rounded hover:bg-blue-500/30 transition-all"
                >
                  Create Agent Profile →
                </GlitchButton>
              </motion.div>
            )}
          </div>

          {/* Output Panel with Parallax Grid + 3D Tilt */}
          <div 
            className={`relative bg-slate-950/90 backdrop-blur-xl border-2 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ${
              isClicked 
                ? 'border-blue-500/50 shadow-[0_0_60px_rgba(59,130,246,0.3)]' 
                : 'border-slate-700/50 hover:border-blue-500/40'
            }`}
            style={{
              perspective: '1000px',
              transformStyle: 'preserve-3d',
            }}
            onClick={handleClick}
          >
            {/* 3D Tilt Container */}
            <div 
              className="w-full h-full transition-transform duration-300"
              style={{
                transform: isClicked 
                  ? `rotateX(8deg) rotateY(${mousePos.x * 0.3}deg)` 
                  : 'rotateX(0deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Parallax Grid Background */}
              <div 
                ref={gridBgRef}
                className="absolute inset-0 opacity-20 pointer-events-none transition-transform duration-100"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                  transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
                }}
              />
              
              <div className="px-5 py-3 bg-slate-900/80 border-b border-slate-800 relative z-10 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest">output</span>
                {isClicked && (
                  <span className="text-[9px] text-emerald-400 font-mono">EXECUTION COMPLETE</span>
                )}
              </div>
              <canvas 
                ref={canvasRef}
                className="w-full h-[calc(100%-48px)] relative z-10"
              />
              {!isClicked && (
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="text-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Terminal className="w-16 h-16 text-blue-500/40 mx-auto mb-4" />
                    </motion.div>
                    <span className="text-xs text-slate-500 uppercase tracking-widest">Click to execute</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reset button */}
        {isClicked && (
          <div className="text-center mt-4">
            <button
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-blue-400 transition-colors uppercase tracking-widest"
            >
              Reset Demo
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 left-0 right-0 text-center">
        <div className="text-[10px] uppercase tracking-widest text-slate-600">
          SPROUTSLY © 2026 // NEURAL CODING PROTOCOL
        </div>
      </footer>
    </section>
  );
}
