"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  FileText, 
  Cookie, 
  Scale,
  ChevronLeft,
  Menu,
  X,
  Activity,
  LucideIcon
} from "lucide-react";

// ═══════════════════════════════════════════════════════════════════════════════
// CYBER-LEGAL LAYOUT
// Command Center themed legal pages - System Documentation aesthetic
// ═══════════════════════════════════════════════════════════════════════════════

interface NavItem {
  href: string;
  label: string;
  code: string;
  icon: LucideIcon;
  description: string;
}

const legalNavItems: NavItem[] = [
  {
    href: "/legal/privacy",
    label: "Privacy Policy",
    code: "PRIVACY_PROTOCOL",
    icon: Shield,
    description: "Data handling protocols"
  },
  {
    href: "/legal/terms",
    label: "Terms of Service",
    code: "SERVICE_TERMS",
    icon: FileText,
    description: "Usage agreements"
  },
  {
    href: "/legal/cookies",
    label: "Cookie Policy",
    code: "COOKIE_CONFIG",
    icon: Cookie,
    description: "Tracking transparency"
  },
  {
    href: "/legal/acceptable-use",
    label: "Acceptable Use",
    code: "USE_POLICY",
    icon: Scale,
    description: "Community standards"
  },
];

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [serverTime, setServerTime] = useState<string>("");
  const contentRef = useRef<HTMLDivElement>(null);
  const prevPathnameRef = useRef(pathname);

  // Track scroll progress
  useEffect(() => {
    const mainElement = contentRef.current;
    if (!mainElement) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = mainElement;
      const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setScrollProgress(Math.min(progress, 100));
    };

    mainElement.addEventListener("scroll", handleScroll);
    return () => mainElement.removeEventListener("scroll", handleScroll);
  }, []);

  // Update server time
  useEffect(() => {
    const updateTime = () => {
      setServerTime(new Date().toISOString().slice(11, 19) + " UTC");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      requestAnimationFrame(() => {
        setMobileNavOpen(false);
      });
      prevPathnameRef.current = pathname;
    }
  }, [pathname]);

  const toggleMobileNav = useCallback(() => {
    setMobileNavOpen(prev => !prev);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-[#020617] text-slate-300 overflow-hidden">
      {/* Obsidian Grid Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px'
          }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)'
          }}
        />
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center top, rgba(139, 92, 246, 0.15) 0%, transparent 70%)'
          }}
        />
      </div>

      {/* Progress Scanline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-slate-900">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 via-violet-400 to-purple-500"
          style={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Header - Command Bar */}
      <header className="sticky top-0 z-40 bg-[#020617]/90 backdrop-blur-sm border-b border-white/[0.06]">
        <div className="max-w-[1800px] w-[95%] mx-auto pl-0 lg:pl-8">
          <div className="flex items-center justify-between h-16">
            <Link 
              href="/"
              className="flex items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors group"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              <span className="text-[11px] font-mono uppercase tracking-widest">&lt; RETURN_TO_BASE</span>
            </Link>

            <nav className="hidden md:flex items-center gap-2">
              {legalNavItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      relative px-6 py-3 text-[11px] font-mono uppercase tracking-wider transition-all duration-200
                      border-b-2 -mb-[1px]
                      ${isActive 
                        ? "text-purple-400 border-purple-500 bg-purple-500/5" 
                        : "text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/[0.02]"
                      }
                    `}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {item.code}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-4 text-[9px] font-mono text-slate-600">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-500">ONLINE</span>
              </span>
              <span className="text-slate-700">|</span>
              <span>{serverTime}</span>
            </div>

            <button
              onClick={toggleMobileNav}
              className="md:hidden p-2 text-slate-500 hover:text-purple-400 transition-colors"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-white/[0.06] overflow-hidden bg-[#020617]"
            >
              <nav className="px-4 py-4 space-y-1">
                {legalNavItems.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`
                        flex items-center gap-3 px-4 py-3 font-mono text-[10px] uppercase tracking-wider transition-all
                        border-l-2
                        ${isActive 
                          ? "bg-purple-500/10 text-purple-400 border-purple-500" 
                          : "text-slate-500 border-transparent hover:bg-white/[0.02] hover:text-slate-300"
                        }
                      `}
                    >
                      <Icon className="w-4 h-4" />
                      <div>
                        <div>{item.code}</div>
                        <div className="text-[8px] text-slate-600 normal-case tracking-normal">{item.description}</div>
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Area */}
      <main 
        ref={contentRef} 
        className="flex-1 overflow-y-auto custom-scrollbar relative"
        id="legal-scroll-container"
      >
        <div className="min-h-full flex flex-col">
          <div className="max-w-[1800px] w-[95%] mx-auto pl-0 lg:pl-8 py-10 md:py-16 flex-1">
            {children}
          </div>

          {/* Command Footer */}
          <footer className="relative border-t border-white/[0.06] bg-[#020617] mt-auto">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            
            <div className="max-w-[1800px] w-[95%] mx-auto pl-0 lg:pl-8 py-10">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] font-mono uppercase tracking-widest">
                  <Link href="/legal/privacy" className="text-slate-600 hover:text-purple-400 transition-colors flex items-center gap-1">
                    <span className="text-slate-700">&gt;</span> PRIVACY_POLICY
                  </Link>
                  <Link href="/legal/terms" className="text-slate-600 hover:text-purple-400 transition-colors flex items-center gap-1">
                    <span className="text-slate-700">&gt;</span> SERVICE_TERMS
                  </Link>
                  <Link href="/support" className="text-slate-600 hover:text-purple-400 transition-colors flex items-center gap-1">
                    <span className="text-slate-700">&gt;</span> SUPPORT_DESK
                  </Link>
                  <Link href="/status" className="text-slate-600 hover:text-purple-400 transition-colors flex items-center gap-1">
                    <span className="text-slate-700">&gt;</span> SYSTEM_STATUS
                  </Link>
                </div>

                <div className="flex items-center gap-6 text-[9px] font-mono text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-emerald-600">LATENCY: 12ms</span>
                  </span>
                  <span>SRV_TIME: {serverTime}</span>
                  <span className="text-slate-600">© {new Date().getFullYear()} SPROUTSLY</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
