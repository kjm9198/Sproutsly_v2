"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cookie, 
  Shield, 
  Settings, 
  BarChart, 
  CheckCircle2, 
  ChevronRight,
  Terminal,
  Activity,
  Layers,
  FileText,
  Users,
  AlertCircle,
  Info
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
              COOKIE_{code}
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

export default function CookiePolicy() {
  const [activeSection, setActiveSection] = useState('overview');
  const todayDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const sections = [
    {
      group: "IDENTIFICATION",
      items: [
        { id: "overview", title: "Overview", code: "INIT", icon: Cookie },
        { id: "types", title: "Cookie Categories", code: "TYPES", icon: FileText },
      ]
    },
    {
      group: "CONFIGURATION",
      items: [
        { id: "essential", title: "Essential Nodes", code: "REQUIRE", icon: Shield },
        { id: "analytics", title: "Analytics Data", code: "METRICS", icon: BarChart },
        { id: "preferences", title: "User Prefs", code: "CONFIG", icon: Settings },
      ]
    },
    {
      group: "CONTROL",
      items: [
        { id: "thirdparty", title: "External Plugins", code: "THIRD", icon: Users },
        { id: "control", title: "Managing Cookies", code: "OVERRIDE", icon: Settings },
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
            <span>Memory_Hierarchy</span>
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
                <Cookie className="w-5 h-5 text-purple-400" />
                <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
                  COOKIE_MANIFEST_V1.2
                </span>
              </div>
            </div>

            <h1 className="text-7xl lg:text-9xl font-mono font-bold text-slate-100 tracking-tighter italic mb-12">
              Cookie<br />
              Policy<span className="text-purple-500">_</span>
            </h1>

            <div className="flex flex-wrap gap-12 pt-12 border-t border-white/10">
              <DataRow label="Last Modified" value={todayDate} />
              <DataRow label="Environment" value="PRODUCTION" />
              <DataRow label="Security" value="CLEAR" />
            </div>
          </div>
        </header>

        <CyberSection id="overview" title="Memory Overview" code="INIT" icon={Cookie} index={sectionCounter++}>
          <p>
            Sproutsly utilizes terminal-side storage (cookies) and similar telemetry technologies 
            to maintain session integrity, analyze environmental usage, and preserve your 
            operational preferences.
          </p>
          <AlertBox title="What is a Cookie?">
            A cookie is a small data shard stored on your local disk by your browser. 
            It allows the Platform to recognize your session and recall your specific configurations.
          </AlertBox>
        </CyberSection>

        <CyberSection id="types" title="Cookie Categories" code="TYPES" icon={FileText} index={sectionCounter++}>
          <p>
            The Sproutsly network deploys the following cookie types:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {[
              { type: "ESSENTIAL", desc: "Required for core security and auth functions", status: "MANDATORY" },
              { type: "FUNCTIONAL", desc: "Remember UI states and theme settings", status: "OPTIONAL" },
              { type: "ANALYTICS", desc: "Monitor system performance and usage", status: "OPTIONAL" },
              { type: "PERFORMANCE", desc: "Optimize load times and resource delivery", status: "OPTIONAL" },
            ].map((item) => (
              <div key={item.type} className="p-6 border border-white/5 bg-white/[0.02]">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-purple-400 font-bold uppercase text-xs tracking-widest">{item.type}</span>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${item.status === 'MANDATORY' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-500'}`}>{item.status}</span>
                </div>
                <p className="text-sm text-slate-500 italic">{item.desc}</p>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="essential" title="Essential Nodes" code="REQUIRE" icon={Shield} index={sectionCounter++}>
          <p>
            Strictly necessary for the operation of the Platform. These cannot be overridden 
            without breaking terminal connectivity:
          </p>
          <div className="border border-white/10 overflow-hidden">
            <table className="w-full text-left font-mono text-sm uppercase">
              <thead className="bg-white/5">
                <tr>
                  <th className="p-4 text-slate-300">Identifier</th>
                  <th className="p-4 text-slate-300">Function</th>
                  <th className="p-4 text-slate-300">Provider</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-500">
                <tr><td className="p-4 text-purple-400">auth_token</td><td className="p-4">Session Auth</td><td className="p-4">Clerk</td></tr>
                <tr><td className="p-4 text-purple-400">csrf_token</td><td className="p-4">Secure Transit</td><td className="p-4">Sproutsly</td></tr>
                <tr><td className="p-4 text-purple-400">consent_state</td><td className="p-4">Preference Sync</td><td className="p-4">Sproutsly</td></tr>
              </tbody>
            </table>
          </div>
        </CyberSection>

        <CyberSection id="analytics" title="Analytics Data" code="METRICS" icon={BarChart} index={sectionCounter++}>
          <p>
            We deploy tracking nodes to capture environmental health metrics:
          </p>
          <div className="space-y-4">
            {[
              { metric: "LOAD_LATENCY", desc: "Time taken for curriculum modules to initialize" },
              { metric: "SESSION_LENGTH", desc: "Total uptime per operator interaction" },
              { metric: "PATH_COMPLETION", desc: "Trajectory through terminal missions" },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-6 border border-white/5 bg-white/[0.01]">
                <BarChart className="w-5 h-5 text-purple-500 shrink-0" />
                <div>
                  <div className="text-slate-300 font-bold text-sm tracking-widest">{item.metric}</div>
                  <div className="text-slate-500 text-sm italic">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="preferences" title="User Prefs" code="CONFIG" icon={Settings} index={sectionCounter++}>
          <p>
            These cookies preserve your customized terminal environment:
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {["Theme", "Language", "Layout", "Sidebar"].map((pref) => (
              <div key={pref} className="p-4 border border-slate-500/20 text-center">
                <div className="text-[10px] text-slate-500 uppercase mb-1">State</div>
                <div className="text-purple-400 font-bold">{pref}</div>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="thirdparty" title="External Plugins" code="THIRD" icon={Users} index={sectionCounter++}>
          <p>
            The following external processing nodes may deploy their own storage shards:
          </p>
          <div className="grid gap-6">
            {[
              { name: "Clerk", task: "Authentication and User Sharding" },
              { name: "Convex", task: "Real-time State Synchronization" },
              { name: "Vercel", task: "Edge Network Optimization" },
            ].map((node) => (
              <div key={node.name} className="flex justify-between items-center p-6 bg-slate-900/40 border border-white/5">
                <span className="text-slate-100 font-bold italic tracking-tighter text-xl">{node.name}</span>
                <span className="text-slate-500 text-sm font-mono uppercase tracking-widest">{node.task}</span>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="control" title="Managing Cookies" code="OVERRIDE" icon={Settings} index={sectionCounter++}>
          <p>
            You possess full administrative control over your local cookie shards:
          </p>
          <div className="space-y-8 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-300 uppercase underline decoration-purple-500/40 underline-offset-4">01. Browser Overrides</h4>
                <p className="text-sm text-slate-500">Most modern interfaces allow you to purge or block shards via Settings &gt; Privacy &gt; Cookies.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-300 uppercase underline decoration-purple-500/40 underline-offset-4">02. Platform Sync</h4>
                <p className="text-sm text-slate-500">You can adjust optional telemetry directly in your Sproutsly User Profile Settings.</p>
              </div>
            </div>
            
            <AlertBox type="warning" title="Warning: System De-sync">
              Disabling Essential Shards will result in a termination of your active session 
              and an inability to authenticate with the network.
            </AlertBox>
          </div>

          <div className="mt-16 p-12 border border-white/10 text-center bg-purple-500/5">
            <DataRow label="Support Uplink" value="sproutsly.team@gmail.com" />
            <p className="mt-6 text-xs text-slate-500 italic max-w-md mx-auto">
              For granular data audit requests regarding cookie telemetry, contact system security.
            </p>
          </div>
        </CyberSection>
      </article>
    </div>
  );
}
