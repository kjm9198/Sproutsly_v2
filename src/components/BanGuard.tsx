'use client';

import { useEffect, useMemo } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { SystemInterferenceOverlay } from '@/components/ui/system-interference-overlay';

// ============================================
// BAN GUARD COMPONENT
// Checks if user is banned and redirects to /banned
// ============================================

interface BanGuardProps {
  children: React.ReactNode;
}

export function BanGuard({ children }: BanGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  
  // Skip check on /banned page itself and public routes
  const skipCheck = pathname === '/banned' || 
                    pathname === '/' || 
                    pathname?.startsWith('/auth/');
  
  // Query ban status (pass "skip" as special value to skip query execution)
  const banStatus = useQuery(
    api.users.checkBanStatus,
    (skipCheck ? "skip" : {}) as any
  );

  // Derive overlay state from banStatus (no useState needed)
  const showOverlay = useMemo(() => {
    return !skipCheck && banStatus?.isBanned === true;
  }, [skipCheck, banStatus]);

  useEffect(() => {
    // Only redirect if banned
    if (showOverlay) {
      const timer = setTimeout(() => {
        router.push('/banned');
      }, 2500);
      
      return () => clearTimeout(timer);
    }
  }, [showOverlay, router]);

  // If banned, show interference overlay before redirect
  if (showOverlay) {
    return (
      <>
        {children}
        <SystemInterferenceOverlay
          isActive={true}
          type="ACCESS_DENIED"
          message={banStatus?.reason || "Your access has been revoked."}
          cooldownSeconds={3}
          autoHide={false}
        />
      </>
    );
  }

  return <>{children}</>;
}
