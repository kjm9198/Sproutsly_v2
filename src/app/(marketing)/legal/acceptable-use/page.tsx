"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scale, 
  AlertTriangle,
  ShieldAlert,
  UserX,
  Code,
  Lock,
  FileText,
  FolderOpen,
  ChevronRight,
  Terminal,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Activity,
  Layers,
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

const AlertBox = ({ children, title, type = 'info' }: { children: React.ReactNode, title?: string, type?: 'info' | 'warning' | 'danger' }) => (
  <div className={`my-6 p-6 border ${
    type === 'danger' ? 'border-red-500/20 bg-red-500/5' : 
    type === 'warning' ? 'border-amber-500/20 bg-amber-500/5' : 
    'border-purple-500/20 bg-purple-500/5'
  } relative overflow-hidden group`}>
    <div className={`absolute top-0 left-0 w-1 h-full ${
      type === 'danger' ? 'bg-red-500/40' : 
      type === 'warning' ? 'bg-amber-500/40' : 
      'bg-purple-500/40'
    }`} />
    <div className="flex gap-4">
      {type === 'danger' ? <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-1" /> : 
       type === 'warning' ? <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-1" /> : 
       <Info className="w-5 h-5 text-purple-500 shrink-0 mt-1" />}
      <div className="space-y-1">
        {title && <h4 className={`text-xs font-mono font-bold uppercase tracking-widest ${
          type === 'danger' ? 'text-red-400' : 
          type === 'warning' ? 'text-amber-400' : 
          'text-purple-400'
        }`}>{title}</h4>}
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
              CODE_{code}
            </div>
            <h2 className="text-5xl lg:text-7xl font-mono font-bold tracking-tighter text-slate-100 italic">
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

export default function AcceptableUsePolicy() {
  const [activeSection, setActiveSection] = useState('overview');
  const todayDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const sections = [
    {
      group: "SYSTEM",
      items: [
        { id: "overview", title: "Overview", code: "INIT", icon: Scale },
        { id: "acceptable", title: "Acceptable Use", code: "ALLOWED", icon: CheckCircle2 },
      ]
    },
    {
      group: "RESTRICTIONS",
      items: [
        { id: "prohibited", title: "Prohibited Actions", code: "BANNED", icon: XCircle },
        { id: "security", title: "Security Rules", code: "OSSEC", icon: Lock },
        { id: "content", title: "Content Standards", code: "ASSET", icon: FileText },
      ]
    },
    {
      group: "GOVERNANCE",
      items: [
        { id: "enforcement", title: "Enforcement", code: "PURGE", icon: ShieldAlert },
        { id: "reporting", title: "Report Violations", code: "UPLINK", icon: AlertTriangle },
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
            <span>Standard_Hierarchy</span>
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
                  AUP_SPECIFICATION_V4.1
                </span>
              </div>
            </div>

            <h1 className="text-7xl lg:text-9xl font-mono font-bold text-slate-100 tracking-tighter italic mb-12">
              Acceptable<br />
              Use<span className="text-purple-500">_</span>
            </h1>

            <div className="flex flex-wrap gap-12 pt-12 border-t border-white/10">
              <DataRow label="Last Modified" value={todayDate} />
              <DataRow label="Clearance" value="ALL OPERATORS" />
              <DataRow label="Priority" value="CRITICAL" />
            </div>
          </div>
        </header>

        <CyberSection id="overview" title="System Parameters" code="INIT" icon={Scale} index={sectionCounter++}>
          <p>
            The Sproutsly "Acceptable Use Policy" (AUP) defines the environmental constraints 
            required to maintain a high-integrity coding ecosystem. This protocol applies 
            to all network nodes, including web interfaces, APIs, and shared terminal spaces.
          </p>
          <AlertBox title="Mission Statement">
            Our goal is to foster a safe, collaborative, and professional environment for 
            digital architects. Violation of these parameters compromises the mission.
          </AlertBox>
        </CyberSection>

        <CyberSection id="acceptable" title="Authorized Operations" code="ALLOWED" icon={CheckCircle2} index={sectionCounter++}>
          <p>
            Operators are encouraged to utilize the Platform for the following authorized activities:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="p-8 border border-emerald-500/10 bg-emerald-500/[0.02]">
              <h4 className="text-emerald-400 font-bold uppercase mb-4 text-sm tracking-widest">&gt; Learning Pathways</h4>
              <p className="text-slate-400 text-sm italic">Engage with curriculum modules, solve missions, and master syntax.</p>
            </div>
            <div className="p-8 border border-purple-500/10 bg-purple-500/[0.02]">
              <h4 className="text-purple-400 font-bold uppercase mb-4 text-sm tracking-widest">&gt; Creative Development</h4>
              <p className="text-slate-400 text-sm italic">Build and share project snippets within the playground environment.</p>
            </div>
          </div>
        </CyberSection>

        <CyberSection id="prohibited" title="Prohibited Actions" code="BANNED" icon={XCircle} index={sectionCounter++}>
          <p>
            Execution of the following command patterns will result in an immediate BanGuard lock:
          </p>
          <div className="space-y-6 mt-8">
            {[
              { title: "Network Disruption", desc: "Deploying DDoS attacks, brute-force algorithms, or session flooding." },
              { title: "Identity Forgery", desc: "Creating bot accounts or spoofing administrative credentials." },
              { title: "Code Plagiarism", desc: "Using automated scrapers to exfiltrate proprietary curriculum logic." },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-6 border-l-4 border-red-500/40 bg-red-500/5">
                <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                <div>
                  <div className="text-red-400 font-bold uppercase text-sm tracking-widest">{item.title}</div>
                  <div className="text-slate-400 text-sm mt-1">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="security" title="Security Protocols" code="OSSEC" icon={Lock} index={sectionCounter++}>
          <p>
            You must not attempt to bypass Platform security layers:
          </p>
          <AlertBox type="warning" title="Security Warnings">
            Probing for vulnerabilities or running unauthorized penetration scripts without 
            express permission from Sproutsly security is a level-1 violation.
          </AlertBox>
        </CyberSection>

        <CyberSection id="content" title="Asset Standards" code="ASSET" icon={FileText} index={sectionCounter++}>
          <p>
            All data uploaded to the network (code snippets, comments, profiles) must adhere 
             to the following safety constants:
          </p>
          <div className="grid gap-4">
            {[
              "No offensive or discriminatory language (Hate-Speech Check enabled)",
              "Strict prohibition of sexually explicit or violent content",
              "No sharing of PII (Personally Identifiable Information) in public hubs",
            ].map((rule, i) => (
              <div key={i} className="flex items-center gap-4 py-4 px-6 border border-white/5">
                <ChevronRight className="w-4 h-4 text-purple-400" />
                <span className="text-slate-400 text-sm">{rule}</span>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="enforcement" title="System Purge" code="PURGE" icon={ShieldAlert} index={sectionCounter++}>
          <p>
            Sproutsly reserves the right to terminate any operator node found violating 
            these protocols. Automated sentinel systems monitor telemetry in real-time.
          </p>
          <div className="mt-8 p-12 border border-red-500/20 text-center">
            <h4 className="text-red-400 font-bold text-4xl mb-4 italic uppercase tracking-tighter">BanGuard Engagement</h4>
            <p className="text-slate-500 font-mono text-sm max-w-lg mx-auto italic">
              Violation detection leads to immediate account quarantine and permanent deletion 
              from the active shard.
            </p>
          </div>
        </CyberSection>

        <CyberSection id="reporting" title="Abuse Uplink" code="UPLINK" icon={AlertTriangle} index={sectionCounter++}>
          <p>
            Detected a breach in community standards? Report it directly to System Administration:
          </p>
          <div className="mt-12 text-center">
            <div className="text-4xl lg:text-5xl font-mono text-purple-400 font-bold underline decoration-purple-500/50 underline-offset-8">
              sproutsly.team@gmail.com
            </div>
            <div className="mt-6 text-slate-500 uppercase tracking-[0.4em] text-xs">
              Subject: [REPORT_VIOLATION]
            </div>
          </div>
        </CyberSection>
      </article>
    </div>
  );
}
