'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldOff, AlertTriangle, Clock, Terminal, Ban } from 'lucide-react';
import { SystemInterferenceOverlay } from '@/components/ui/system-interference-overlay';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useRouter } from 'next/navigation';

// ============================================
// BANNED PAGE - ACCESS REVOCATION SCREEN
// ============================================

export default function BannedPage() {
  const router = useRouter();
  const [showOverlay, setShowOverlay] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  
  // Check actual ban status
  const banStatus = useQuery(api.users.checkBanStatus);
  
  // If user is NOT banned, redirect them away
  useEffect(() => {
    if (banStatus && !banStatus.isBanned) {
      router.push('/learn');
    }
  }, [banStatus, router]);

  // Reveal details after overlay animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDetails(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const formatDate = (timestamp?: number | null) => {
    if (!timestamp) return 'Unknown';
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 via-transparent to-red-900/20" />
      </div>

      {/* System Interference Overlay */}
      {showOverlay && (
        <SystemInterferenceOverlay
          isActive={showOverlay}
          type="ACCESS_DENIED"
          message={banStatus?.reason || "Your access to Sproutsly has been revoked."}
          cooldownSeconds={3}
          onDismiss={() => setShowOverlay(false)}
          autoHide={true}
          autoHideDelay={3000}
        />
      )}

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showDetails ? 1 : 0, y: showDetails ? 0 : 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-lg w-full"
        >
          {/* Danger Icon */}
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 3, -3, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mx-auto w-32 h-32 mb-8 relative"
          >
            <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl animate-pulse" />
            <div className="relative w-full h-full rounded-full border-2 border-red-500/50 bg-red-500/10 flex items-center justify-center">
              <Ban className="w-16 h-16 text-red-500" />
            </div>
          </motion.div>

          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-red-500/30 bg-black/80 backdrop-blur-xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-red-500/20 bg-red-500/5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                  <ShieldOff className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Account Suspended</h1>
                  <p className="text-sm text-red-400 font-mono">STATUS: ACCESS_REVOKED</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Warning Message */}
              <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-slate-300">
                  <p>Your access to the Sproutsly platform has been permanently revoked by an administrator.</p>
                </div>
              </div>

              {/* Ban Details */}
              {banStatus && (
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Sanction Details
                  </h3>
                  
                  <div className="space-y-3">
                    {/* Reason */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="text-xs text-slate-500 mb-1">Reason</div>
                      <p className="text-sm text-white font-mono">
                        {banStatus.banReason || "Violation of platform terms"}
                      </p>
                    </div>

                    {/* Timestamp */}
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                        <Clock className="w-3 h-3" />
                        Action Timestamp
                      </div>
                      <p className="text-sm text-white font-mono">
                        {formatDate(banStatus.banTimestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Appeal Info */}
              <div className="pt-4 border-t border-white/5">
                <p className="text-xs text-slate-500 text-center">
                  If you believe this action was made in error, contact{' '}
                  <a href="mailto:sproutsly.team@gmail.com" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                    sproutsly.team@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Scanline Effect */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] animate-scanline" />
          </div>
        </motion.div>

        {/* Terminal-style Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showDetails ? 0.6 : 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="font-mono text-xs text-slate-600">
            &gt; SYSTEM.LOG: User session terminated at {new Date().toISOString()}
          </p>
        </motion.div>
      </div>

      {/* CSS for scanline animation */}
      <style jsx>{`
        @keyframes scanline {
          0% { transform: translateY(0); }
          100% { transform: translateY(4px); }
        }
        .animate-scanline {
          animation: scanline 0.1s linear infinite;
        }
      `}</style>
    </div>
  );
}
