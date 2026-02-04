"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  Eye, 
  Database, 
  Globe, 
  Bell, 
  UserCheck, 
  Server,
  FileText,
  ChevronRight,
  Terminal,
  Activity,
  Cpu,
  Fingerprint,
  Layers,
  CheckCircle2,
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
      {/* Background Section Number */}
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
              PROTOCOL_{code}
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

        <div className="space-y-8 text-xl lg:text-2xl font-mono text-slate-400 leading-relaxed max-w-5xl">
          {children}
        </div>
      </div>

      {/* Interactive Corner Accents */}
      <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
      <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 transition-colors duration-500 ${inView ? 'border-purple-500' : 'border-white/20'}`} />
    </motion.section>
  );
};

// --- Main Page Component ---

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('overview');
  const todayDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const sections = [
    {
      group: "COLLECTION",
      items: [
        { id: "overview", title: "Overview", code: "INIT", icon: Terminal },
        { id: "personal", title: "Information We Collect", code: "COLLECT", icon: Fingerprint },
        { id: "usage", title: "Usage Monitoring", code: "TELEMETRY", icon: Activity },
      ]
    },
    {
      group: "PROCESSING",
      items: [
        { id: "utilization", title: "Data Utilization", code: "PROCESS", icon: Cpu },
        { id: "sharing", title: "Trusted Partners", code: "ENCLAVE", icon: Shield },
        { id: "security", title: "Security Layers", code: "SEC_OPS", icon: Lock },
      ]
    },
    {
      group: "CONTROL",
      items: [
        { id: "rights", title: "Subject Rights", code: "ACCESS", icon: UserCheck },
        { id: "retention", title: "Data Lifecycle", code: "PURGE", icon: Database },
        { id: "global", title: "Global Transfer", code: "TRANSIT", icon: Globe },
        { id: "changes", title: "System Updates", code: "SYNC", icon: Bell },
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
      {/* High-Fidelity Desktop Sidebar */}
      <aside className="hidden lg:block w-96 sticky top-0 h-[calc(100vh-120px)] overflow-hidden">
        <div className="h-full flex flex-col pt-12">
          <div className="flex items-center gap-3 px-6 mb-8 text-purple-500 font-mono text-xs font-bold tracking-[0.3em] uppercase">
            <Layers className="w-4 h-4" />
            <span>Policy_Hierarchy</span>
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

      {/* Main Content Area */}
      <article className="flex-1 space-y-16 lg:space-y-32 pb-[70vh]">
        {/* Hero Header */}
        <header className="relative p-12 lg:p-20 border border-white/[0.08] bg-slate-900/40 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.08),transparent_50%)]" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-12 bg-purple-500/50" />
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-400" />
                <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
                  PRIVACY_PROTOCOL_V2.0.4
                </span>
              </div>
            </div>

            <h1 className="text-7xl lg:text-9xl font-mono font-bold text-slate-100 tracking-tighter italic mb-12">
              Privacy<br />
              Policy<span className="text-purple-500">_</span>
            </h1>

            <div className="flex flex-wrap gap-12 pt-12 border-t border-white/10">
              <DataRow label="Last Modified" value={todayDate} />
              <DataRow label="Clearance" value="LEVEL 4" />
              <DataRow label="Region" value="Global/EEA" />
            </div>
          </div>
        </header>

        <CyberSection id="overview" title="Mission Overview" code="INIT" icon={Terminal} index={sectionCounter++}>
          <p>
            Sproutsly operates a next-generation coding environment. To protect this ecosystem, 
            we maintain rigorous data protection protocols. This documentation outlines how we 
            process information while maintaining your digital anonymity where possible.
          </p>
          <AlertBox type="info" title="Privacy First Architecture">
            Our platform is built on "Privacy by Design" principles, ensuring data minimization 
            is enforced at the kernel level across all database operations.
          </AlertBox>
        </CyberSection>

        <CyberSection id="personal" title="Intelligence Gathering" code="COLLECT" icon={Fingerprint} index={sectionCounter++}>
          <p>
            When you interface with Sproutsly, we capture specific data points to authenticate 
            and secure your session:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 border border-white/5 bg-white/[0.02]">
              <h3 className="text-purple-400 text-sm font-bold uppercase mb-4">Identity Data</h3>
              <ul className="space-y-4 text-sm text-slate-500 list-none">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-purple-500" /> Account identifiers (via Clerk)</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-purple-500" /> Validated email addresses</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-purple-500" /> Verified display names</li>
              </ul>
            </div>
            <div className="p-6 border border-white/5 bg-white/[0.02]">
              <h3 className="text-purple-400 text-sm font-bold uppercase mb-4">System Data</h3>
              <ul className="space-y-4 text-sm text-slate-500 list-none">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-purple-500" /> IP terminal addresses</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-purple-500" /> Browser environment strings</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-purple-500" /> Time-stamped access logs</li>
              </ul>
            </div>
          </div>
        </CyberSection>

        <CyberSection id="usage" title="Behavioral Telemetry" code="TELEMETRY" icon={Activity} index={sectionCounter++}>
          <p>
            We monitor user-to-system interactions to optimize environment performance:
          </p>
          <div className="space-y-4">
            {[
              { label: "Module Progress", value: "Curriculum completion rates" },
              { label: "Code Execution", value: "Complexity and syntax frequency" },
              { label: "Interface Patterns", value: "Heatmap of mission HUD usage" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-4 border border-white/5 bg-white/[0.01]">
                <span className="text-slate-300 font-bold uppercase text-sm tracking-wide">{item.label}</span>
                <span className="text-slate-500 italic text-sm">{item.value}</span>
              </div>
            ))}
          </div>
        </CyberSection>

        <CyberSection id="utilization" title="Data Processing" code="PROCESS" icon={Cpu} index={sectionCounter++}>
          <p>
            Your data is processed through our secure cloud infrastructure to:
          </p>
          <ul className="grid gap-6">
            <li className="flex gap-4 p-4 border-l-2 border-purple-500 bg-purple-500/5">
              <div className="text-purple-400 font-bold">01</div>
              <div className="text-slate-300">Maintain secure authentication shards via Clerk.</div>
            </li>
            <li className="flex gap-4 p-4 border-l-2 border-emerald-500 bg-emerald-500/5">
              <div className="text-emerald-400 font-bold">02</div>
              <div className="text-slate-300">Sync real-time progress across Convex database endpoints.</div>
            </li>
            <li className="flex gap-4 p-4 border-l-2 border-slate-500 bg-slate-500/5">
              <div className="text-slate-400 font-bold">03</div>
              <div className="text-slate-500 italic">Personalize curriculum pathways based on performance.</div>
            </li>
          </ul>
        </CyberSection>

        <CyberSection id="sharing" title="External Nodes" code="ENCLAVE" icon={Shield} index={sectionCounter++}>
          <p>
            We do not sell user data. Information is only transmitted to authorized processing nodes:
          </p>
          <div className="border border-white/10">
            <table className="w-full text-left text-sm font-mono uppercase">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-4 text-slate-300">Provider</th>
                  <th className="p-4 text-slate-300">Function</th>
                  <th className="p-4 text-slate-300">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-500">
                <tr><td className="p-4">Clerk Inc</td><td className="p-4">Auth/Security</td><td className="p-4">Global</td></tr>
                <tr><td className="p-4">Convex Ltd</td><td className="p-4">Database/State</td><td className="p-4">Global</td></tr>
                <tr><td className="p-4">Vercel Inc</td><td className="p-4">Hosting/Delivery</td><td className="p-4">Global</td></tr>
              </tbody>
            </table>
          </div>
        </CyberSection>

        <CyberSection id="security" title="Defensive Measures" code="SEC_OPS" icon={Lock} index={sectionCounter++}>
          <p>
            We employ multi-layer security to prevent unauthorized access to the datacenter:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">// Transport Layer</div>
              <div className="p-6 border border-white/5 bg-slate-900/60">
                AES-256-GCM encryption for all data in transit. TLS 1.3 endpoints enforced platform-wide.
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">// Storage Layer</div>
              <div className="p-6 border border-white/5 bg-slate-900/60">
                Sharded row-level security (RLS) policies within our database cloud. No direct administrative access.
              </div>
            </div>
          </div>
        </CyberSection>

        <CyberSection id="rights" title="Subject Authority" code="ACCESS" icon={UserCheck} index={sectionCounter++}>
          <p>
            Under GDPR, CCPA, and Global Digital Rights standards, you hold the following overrides:
          </p>
          <div className="grid gap-4">
            {[
              { cmd: "DATA_READ", action: "Request a full export of your stored attributes." },
              { cmd: "DATA_VOID", action: "Request permanent deletion of your account and files." },
              { cmd: "DATA_SYNC", action: "Correct any inaccurate system records." },
              { cmd: "DATA_HALT", action: "Restrict or object to specific processing nodes." },
            ].map((node) => (
              <div key={node.cmd} className="flex gap-6 p-6 border border-white/5 hover:border-purple-500/30 transition-colors">
                <div className="text-purple-500 font-bold shrink-0">{node.cmd}</div>
                <div className="text-slate-400 text-sm leading-relaxed">{node.action}</div>
              </div>
            ))}
          </div>
          <AlertBox title="Exercise Protocols">
            To initiate any of these commands, contact our security team at 
            <span className="text-purple-400 ml-2">sproutsly.team@gmail.com</span>
          </AlertBox>
        </CyberSection>

        <CyberSection id="retention" title="Lifecycle Management" code="PURGE" icon={Database} index={sectionCounter++}>
          <p>
            Accounts inactive for &gt; 24 months are automatically queued for purging.
          </p>
          <div className="space-y-6">
            <div className="p-6 border-l border-white/10 italic text-slate-500">
              "We retain information only as long as necessary to fulfill the mission objectives 
              outlined in this protocol or to comply with universal legal obligations."
            </div>
          </div>
        </CyberSection>

        <CyberSection id="global" title="Trans-Border Transit" code="TRANSIT" icon={Globe} index={sectionCounter++}>
          <p>
            Your data may be processed in regions outside your jurisdiction (specifically the USA). 
            We use Standard Contractual Clauses (SCCs) to ensure equivalent protection levels.
          </p>
        </CyberSection>

        <CyberSection id="changes" title="Protocol Updates" code="SYNC" icon={Bell} index={sectionCounter++}>
          <p>
            We reserve the right to modify this protocol. Updates will be broadcast via:
          </p>
          <div className="space-y-2">
            {[
              "Email notification to registered address",
              "In-app notification on login",
              "Updated Last Modified timestamp",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 px-3 bg-white/[0.02] border border-white/[0.04]">
                <CheckCircle2 className="w-3 h-3 text-purple-400" />
                <span className="text-xs font-mono text-slate-400">{item}</span>
              </div>
            ))}
          </div>
          <AlertBox type="info">
            Review this protocol periodically to stay informed about data protection measures.
          </AlertBox>
        </CyberSection>
      </article>
    </div>
  );
}
