"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scale, 
  ShieldAlert, 
  FileText, 
  Zap, 
  UserPlus, 
  Terminal,
  Activity,
  Layers,
  CheckCircle2,
  AlertCircle,
  Info,
  ChevronRight,
  Globe,
  Lock,
  MessageSquare,
  Slash
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';

// --- Reusable Components ---

const DataRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center gap-4 py-2 border-b border-white/[0.04]">
    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-tighter whitespace-nowrap">{label}</span>
    <div className="h-[1px] flex-1 bg-white/[0.04]" />
    <span className="text-[10px] font-mono text-purple-400 font-bold">{value}</span>
  </div>
);

const AlertBox = ({ children, title, type = 'info' }: { children: React.ReactNode, title?: string, type?: 'info' | 'warning' }) => (
  <div className={`my-6 p-6 border ${type === 'warning' ? 'border-amber-500/20 bg-amber-500/5' : 'border-purple-500/20 bg-purple-500/5'} relative overflow-hidden group`}>
    <div className={`absolute top-0 left-0 w-1 h-full ${type === 'warning' ? 'bg-amber-500/40' : 'bg-purple-500/40'}`} />
    <div className="flex gap-4">
      {type === 'warning' ? <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-1" /> : <Info className="w-5 h-5 text-purple-500 shrink-0 mt-1" />}
      <div className="space-y-1">
        {title && <h4 className={`text-xs font-mono font-bold uppercase tracking-widest ${type === 'warning' ? 'text-amber-400' : 'text-purple-400'}`}>{title}</h4>}
        <div className="text-sm font-mono text-slate-400 leading-relaxed italic">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const CyberSection = ({ 
  id, 
  title, 
  code, 
  icon: Icon, 
  children,
  index 
}: { 
  id: string; 
  title: string; 
  code: string; 
  icon: any; 
  children: React.ReactNode;
  index: number;
}) => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    rootMargin: "-20% 0px -20% 0px"
  });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={{ 
        opacity: inView ? 1 : 0.3, 
        x: inView ? 0 : -20,
        scale: inView ? 1 : 0.98
      }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative p-8 lg:p-12 border transition-all duration-700 ${
        inView 
          ? "border-purple-500/40 bg-slate-900/40 shadow-[0_0_50px_rgba(168,85,247,0.1)]" 
          : "border-white/[0.05] bg-transparent"
      }`}
    >
      <div className="absolute top-4 right-8 font-mono text-[120px] font-black text-white/[0.02] pointer-events-none select-none">
        {String(index).padStart(2, '0')}
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-10">
          <div className={`p-3 rounded-none border ${inView ? 'border-purple-500/50 bg-purple-500/10' : 'border-white/10 bg-white/5'}`}>
            <Icon className={`w-8 h-8 ${inView ? 'text-purple-400' : 'text-slate-500'}`} />
          </div>
          <div>
            <div className={`text-[10px] font-mono mb-1 tracking-[0.2em] uppercase font-bold ${inView ? 'text-purple-500' : 'text-slate-600'}`}>
              TERMS_{code}
            </div>
            <h2 className="text-5xl lg:text-7xl font-mono font-bold tracking-tighter text-slate-100 italic uppercase">
              {title}
            </h2>
          </div>
          
          <AnimatePresence>
            {inView && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="ml-auto flex items-center gap-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20"
              >
                <Activity className="w-3 h-3 text-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest">Active View</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-8 text-xl lg:text-2xl font-mono text-slate-400 leading-relaxed max-w-6xl">
          {children}
        </div>
      </div>

      <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
      <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
    </motion.section>
  );
};

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState('agreement');
  const todayDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const sections = [
    {
      group: "FOUNDATION",
      items: [
        { id: "agreement", title: "Acceptance", code: "ACK", icon: Scale },
        { id: "eligibility", title: "Operator Status", code: "AUTH", icon: UserPlus },
        { id: "accounts", title: "User Nodes", code: "UNIT", icon: Terminal },
      ]
    },
    {
      group: "OPERATION",
      items: [
        { id: "usage", title: "Usage Rights", code: "LICENSE", icon: Layers },
        { id: "restrictions", title: "Access Control", code: "BANNED", icon: ShieldAlert },
        { id: "ip", title: "Neural Property", code: "INTEL", icon: Zap },
      ]
    },
    {
      group: "LIABILITY",
      items: [
        { id: "disclaimers", title: "Risk Warnings", code: "VOID", icon: Slash },
        { id: "termination", title: "Deactivation", code: "PURGE", icon: Lock },
        { id: "governance", title: "Legal Matrix", code: "GLOBE", icon: Globe },
        { id: "contact", title: "Direct Uplink", code: "COMMS", icon: MessageSquare },
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: document.getElementById('legal-scroll-container'),
        threshold: 0.1,
        rootMargin: "-20% 0px -60% 0px"
      }
    );

    const sectionElements = document.querySelectorAll('section[id]');
    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  let sectionCounter = 1;

  return (
    <div className="flex gap-16">
      <aside className="hidden lg:block w-96 sticky top-0 h-[calc(100vh-120px)] overflow-hidden">
        <div className="h-full flex flex-col pt-12">
          <div className="flex items-center gap-3 px-6 mb-8 text-purple-500 font-mono text-xs font-bold tracking-[0.3em] uppercase">
            <Layers className="w-4 h-4" />
            <span>Legal_Hierarchy</span>
          </div>

          <nav className="flex-1 overflow-y-auto no-scrollbar pr-4 space-y-10">
            {sections.map((group) => {
              const isGroupActive = group.items.some(item => item.id === activeSection);
              return (
                <div key={group.group} className="space-y-4">
                  <div className={`px-6 text-[10px] font-mono font-bold tracking-widest transition-colors duration-300 ${
                    isGroupActive ? 'text-purple-400' : 'text-slate-600'
                  }`}>
                    // {group.group}
                  </div>
                  {group.items.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`group flex items-center gap-4 px-6 py-4 transition-all duration-300 border-l ${
                        activeSection === section.id 
                          ? "bg-purple-500/10 text-purple-400 border-purple-500 font-bold" 
                          : "text-slate-500 hover:text-slate-300 border-white/5 hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="relative">
                        <section.icon className={`w-5 h-5 transition-transform duration-300 ${
                          activeSection === section.id ? 'scale-110' : 'group-hover:translate-x-1'
                        }`} />
                        {activeSection === section.id && (
                          <motion.div 
                            layoutId="activeGlow"
                            className="absolute inset-0 bg-purple-500/20 blur-lg rounded-full"
                          />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="uppercase tracking-widest text-[11px] leading-tight">
                          {section.title}
                        </span>
                        <span className={`text-[9px] font-mono transition-colors ${
                          activeSection === section.id ? 'text-purple-500/60' : 'text-slate-700'
                        }`}>
                          {section.code}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              );
            })}
          </nav>
        </div>
      </aside>

      <article className="flex-1 space-y-16 lg:space-y-32 pb-[70vh]">
        <header className="relative p-12 lg:p-20 border border-white/[0.08] bg-slate-900/40 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.08),transparent_50%)]" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-12 bg-purple-500/50" />
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-purple-400" />
                <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
                  TOS_VERSION_2.0.4C
                </span>
              </div>
            </div>

            <h1 className="text-7xl lg:text-9xl font-mono font-bold text-slate-100 tracking-tighter italic mb-12">
              Terms of<br />
              Service<span className="text-purple-500">_</span>
            </h1>

            <div className="flex flex-wrap gap-12 pt-12 border-t border-white/10">
              <DataRow label="Last Modified" value={todayDate} />
              <DataRow label="Status" value="MANDATORY" />
              <DataRow label="Revision" value="STABLE" />
            </div>
          </div>
        </header>

        <CyberSection id="agreement" title="System Acceptance" code="ACK" icon={Scale} index={sectionCounter++}>
          <p>
            By accessing the Sproutsly network ("Platform"), you enter into a binding legal agreement. 
            Interaction with our frontend or API endpoints constitutes full acknowledgement of these 
            governance protocols.
          </p>
          <AlertBox type="warning" title="Agreement Mandatory">
            If you do not agree to these terms, you must terminate your session immediately 
            and disconnect all local caches.
          </AlertBox>
        </CyberSection>

        <CyberSection id="eligibility" title="Operator Status" code="AUTH" icon={UserPlus} index={sectionCounter++}>
          <p>
            Access is restricted to entities meeting the following deployment criteria:
          </p>
          <div className="grid gap-4 mt-8">
            {[
              "Minimum biological age of 13 cycles (or region-specific local equivalent)",
              "Full capacity to enter into digital contracts",
              "No history of prior exclusion from the Sproutsly network",
            ].map((rule, i) => (
              <div key={i} className="flex items-center gap-4 p-5 bg-white/[0.02] border border-white/[0.05]">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                <span className="text-slate-300">{rule}</span>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="accounts" title="User Nodes" code="UNIT" icon={Terminal} index={sectionCounter++}>
          <p>
            Your account is your unique identifier within our data shards. You are solely 
            responsible for the integrity of your authentication credentials.
          </p>
          <div className="space-y-4 text-sm text-slate-500">
            <p>1. Multi-factor authentication is recommended for all high-level operators.</p>
            <p>2. Unauthorized node access must be reported instantly to system administrators.</p>
            <p>3. Account sharing is strictly prohibited and results in immediate de-syncing.</p>
          </div>
        </CyberSection>

        <CyberSection id="usage" title="Usage Rights" code="LICENSE" icon={Layers} index={sectionCounter++}>
          <p>
            Sproutsly grants you a limited, non-exclusive, non-transferable runtime license 
            to utilize the Platform for educational and development purposes.
          </p>
          <div className="p-8 border-l-2 border-emerald-500/50 bg-emerald-500/5 italic">
            "Your license remains active provided your behavioral telemetry remains within 
            the bounds defined in the Acceptable Use Policy."
          </div>
        </CyberSection>

        <CyberSection id="restrictions" title="Access Control" code="BANNED" icon={ShieldAlert} index={sectionCounter++}>
          <p>
            Operation of the following activities will trigger an automated BanGuard response:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border border-red-500/10 bg-red-500/5">
              <h4 className="text-red-400 font-bold mb-2">CRITICAL VIOLATIONS</h4>
              <ul className="space-y-2 text-slate-400 text-sm list-none">
                <li>• Reverse engineering core engine binary</li>
                <li>• Deploying automated scraping drones</li>
                <li>• Overloading API through stress-tests</li>
              </ul>
            </div>
            <div className="p-6 border border-orange-500/10 bg-orange-500/5">
              <h4 className="text-orange-400 font-bold mb-2">INTEGRITY VIOLATIONS</h4>
              <ul className="space-y-2 text-slate-400 text-sm list-none">
                <li>• Impersonating administrative staff</li>
                <li>• Distributing malware through mission logs</li>
                <li>• Bypassing regional access filters</li>
              </ul>
            </div>
          </div>
        </CyberSection>

        <CyberSection id="ip" title="Neural Property" code="INTEL" icon={Zap} index={sectionCounter++}>
          <p>
            The Platform, including its underlying logic, curriculum assets, and iconography, 
            is the exclusive property of Sproutsly.
          </p>
          <AlertBox title="Asset Protection">
            Unauthorized duplication of Sproutsly assets is a violation of international 
            intellectual property treaties. Your code remains yours, our platform remains ours.
          </AlertBox>
        </CyberSection>

        <CyberSection id="disclaimers" title="Risk Warnings" code="VOID" icon={Slash} index={sectionCounter++}>
          <p className="text-slate-300 font-bold">
            THE SYSTEM IS PROVIDED "AS-IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED OR IMPLIED.
          </p>
          <p>
            Sproutsly does not guarantee 100% uptime of its cloud nodes. We are not liable for 
            data loss occurring during unexpected system reboots or network partitions.
          </p>
        </CyberSection>

        <CyberSection id="termination" title="Deactivation" code="PURGE" icon={Lock} index={sectionCounter++}>
          <p>
            We reserve the right to terminate your access at any time, with or without 
            prior telemetry, for behavior deemed hazardous to the network state.
          </p>
          <div className="flex gap-4 p-4 border border-white/5 text-sm">
            <Info className="w-4 h-4 text-purple-500 shrink-0" />
            <span className="text-white/40 italic">Termination does not waive your outstanding obligations or our intellectual rights.</span>
          </div>
        </CyberSection>

        <CyberSection id="governance" title="Legal Matrix" code="GLOBE" icon={Globe} index={sectionCounter++}>
          <p>
            These terms are governed by the digital laws of the jurisdiction in which Sproutsly 
            is incorporated, regardless of your physical terminal location.
          </p>
        </CyberSection>

        <CyberSection id="contact" title="Direct Uplink" code="COMMS" icon={MessageSquare} index={sectionCounter++}>
          <p>
            For inquiries regarding these protocols, transmit data to:
          </p>
          <div className="mt-8 p-12 lg:p-16 border-2 border-dashed border-purple-500/30 text-center">
            <div className="text-3xl lg:text-5xl font-mono text-purple-400 font-bold underline decoration-purple-500/50 underline-offset-8">
              sproutsly.team@gmail.com
            </div>
            <div className="mt-6 text-slate-500 uppercase tracking-[0.4em] text-xs">
              Response Latency: 24-48 Hours
            </div>
          </div>
        </CyberSection>
      </article>
    </div>
  );
}
