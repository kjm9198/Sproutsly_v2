// FILE: src/app/(marketing)/auth/sign-in/[[...sign-in]]/page.tsx
// STATUS: NEEDS COLOR SCHEME UPDATE (purple → cyan)
// LINES: 179 total

'use client';

import { SignIn } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Terminal, Zap, Shield, ArrowLeft } from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';
import { LANGUAGES } from '@/lib/language-config';
import { Locale } from '@/lib/i18n';

export default function SignInPage() {
  const { t, locale, setLocale } = useI18n();

  return (
    <div className="min-h-screen flex bg-[#020205] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-50 flex gap-2">
        {Object.values(LANGUAGES).map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLocale(lang.code as Locale)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
              locale === lang.code 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25' 
                : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {lang.shortName}
          </button>
        ))}
      </div>

      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-10">
        {/* Back to Home */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors w-fit"
        >
          <ArrowLeft size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">{t.auth.backToHome}</span>
        </Link>
        
        {/* Center Content */}
        <div className="flex-1 flex flex-col justify-center max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="text-3xl font-black italic tracking-tighter text-white mb-8 block">
              SPROUT<span className="text-purple-500">LY</span>
            </Link>
            
            <h1 className="text-4xl xl:text-5xl font-black italic uppercase leading-[0.95] text-white mb-6">
              {t.auth.welcome}, <span className="text-purple-500">{t.auth.agent}</span>
            </h1>
            
            <p className="text-slate-400 font-mono text-xs uppercase tracking-wider leading-relaxed mb-10">
              {t.auth.subtitle}
            </p>

            {/* Feature Pills */}
            <div className="space-y-4">
              <FeaturePill 
                icon={<Terminal size={16} />}
                title={t.auth.features.levels}
                desc={t.auth.features.levelsDesc}
              />
              <FeaturePill 
                icon={<Zap size={16} />}
                title={t.auth.features.feedback}
                desc={t.auth.features.feedbackDesc}
              />
              <FeaturePill 
                icon={<Shield size={16} />}
                title={t.auth.features.progress}
                desc={t.auth.features.progressDesc}
              />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">
          © 2026 Sproutsly // {t.auth.secure}_v2
        </div>
      </div>

      {/* Right Panel - Sign In Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="text-2xl font-black italic tracking-tighter text-white inline-block mb-4">
              SPROUT<span className="text-purple-500">LY</span>
            </Link>
            <h2 className="text-xl font-black italic uppercase text-white">
              {t.auth.signIn}
            </h2>
          </div>

          <SignIn 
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
              {t.auth.backToHome}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FeaturePill({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-purple-500/30 transition-colors">
      <div className="p-2 bg-purple-500/20 rounded-xl text-purple-400">
        {icon}
      </div>
      <div>
        <div className="text-sm font-black uppercase text-white">{title}</div>
        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{desc}</div>
      </div>
    </div>
  );
}
