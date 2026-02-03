// FILE: src/app/(marketing)/auth/sign-up/[[...sign-up]]/page.tsx
// STATUS: NEEDS COLOR SCHEME UPDATE (purple → cyan)
// LINES: 159 total

'use client';

import { SignUp } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Rocket, Trophy, Users, ArrowLeft } from 'lucide-react';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex bg-[#020205] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-600/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Left Panel - Sign Up Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-10 order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="text-2xl font-black italic tracking-tighter text-white inline-block mb-4">
              SPROUT<span className="text-purple-500">LY</span>
            </Link>
            <h2 className="text-xl font-black italic uppercase text-white">
              Dołącz do Misji
            </h2>
          </div>

          <SignUp 
            appearance={{
              baseTheme: dark,
              variables: {
                colorPrimary: '#a855f7',
                colorBackground: '#0a0a0f',
                colorInputBackground: '#1a1a24',
                colorInputText: '#ffffff',
                colorText: '#ffffff',
                colorTextSecondary: '#94a3b8',
                borderRadius: '1rem',
                fontFamily: 'Inter, system-ui, sans-serif',
              },
              elements: {
                rootBox: 'mx-auto w-full',
                card: 'bg-slate-900/50 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-2',
                headerTitle: 'text-white font-black italic uppercase tracking-tight',
                headerSubtitle: 'text-slate-400 font-mono text-xs uppercase tracking-wider',
                socialButtonsBlockButton: 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all rounded-xl',
                socialButtonsBlockButtonText: 'text-white font-bold text-xs uppercase tracking-wider',
                dividerLine: 'bg-white/10',
                dividerText: 'text-slate-500 font-mono text-xs uppercase',
                formFieldLabel: 'text-slate-400 font-bold text-xs uppercase tracking-wider',
                formFieldInput: 'bg-white/5 border-white/10 focus:border-purple-500 rounded-xl text-white',
                formButtonPrimary: 'bg-purple-600 hover:bg-purple-500 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-purple-500/25',
                footerActionLink: 'text-purple-400 hover:text-purple-300 font-bold',
                identityPreviewEditButton: 'text-purple-400',
                formFieldInputShowPasswordButton: 'text-slate-400 hover:text-white',
                otpCodeFieldInput: 'bg-white/5 border-white/10 text-white rounded-lg',
                alert: 'bg-red-500/10 border-red-500/30 text-red-400 rounded-xl',
                alertText: 'text-red-400 text-xs',
              }
            }}
            forceRedirectUrl="/dashboard"
          />

          {/* Mobile Back Link */}
          <div className="lg:hidden mt-6 text-center">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
            >
              <ArrowLeft size={14} />
              Powrót do strony głównej
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Right Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-10 order-1 lg:order-2">
        {/* Back to Home */}
        <div className="flex justify-end">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <span className="text-xs font-bold uppercase tracking-widest">Strona główna</span>
            <ArrowLeft size={16} className="rotate-180" />
          </Link>
        </div>

        {/* Center Content */}
        <div className="flex-1 flex flex-col justify-center max-w-lg ml-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/" className="text-3xl font-black italic tracking-tighter text-white mb-8 block text-right">
              SPROUT<span className="text-purple-500">LY</span>
            </Link>
            
            <h1 className="text-4xl xl:text-5xl font-black italic uppercase leading-[0.95] text-white mb-6 text-right">
              Rozpocznij <span className="text-purple-500">Misję</span>
            </h1>
            
            <p className="text-slate-400 font-mono text-xs uppercase tracking-wider leading-relaxed mb-10 text-right">
              Stwórz konto i dołącz do tysięcy agentów, którzy już opanowują neuralną ścieżkę programowania.
            </p>

            {/* Feature Pills */}
            <div className="space-y-4">
              <FeaturePill 
                icon={<Rocket size={16} />}
                title="Start za darmo"
                desc="Bez karty kredytowej"
              />
              <FeaturePill 
                icon={<Trophy size={16} />}
                title="Osiągnięcia & XP"
                desc="Zdobywaj punkty i odznaki"
              />
              <FeaturePill 
                icon={<Users size={16} />}
                title="Społeczność"
                desc="Dołącz do innych agentów"
              />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest text-right">
          © 2026 Sproutsly // New_Agent_Protocol
        </div>
      </div>
    </div>
  );
}

function FeaturePill({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-purple-500/30 transition-colors flex-row-reverse">
      <div className="p-2 bg-purple-500/20 rounded-xl text-purple-400">
        {icon}
      </div>
      <div className="text-right">
        <div className="text-sm font-black uppercase text-white">{title}</div>
        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{desc}</div>
      </div>
    </div>
  );
}
