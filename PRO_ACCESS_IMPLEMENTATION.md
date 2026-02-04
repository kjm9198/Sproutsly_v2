# Pro Access UI System - Implementation Guide

## Overview
The Pro Access system provides a prestigious, non-intrusive upgrade experience that makes users *want* Pro status rather than feeling annoyed by prompts.

## Components Created

### 1. ProUpgradeCard (`src/components/layout/ProUpgradeCard.tsx`)
**Location**: Sidebar (above profile section)

**Features**:
- ✅ Glassmorphism design with purple breathing glow
- ✅ Shows "NEURAL CORE: STANDARD" for free users
- ✅ Shows "NEURAL CORE: OVERCLOCKED" for Pro users
- ✅ Hover effect turns all progress bars purple
- ✅ Direct link to `/subscribe` page

**Usage**: Already integrated in sidebar. No additional code needed.

---

### 2. LockedOverlay (`src/components/missions/LockedOverlay.tsx`)
**Purpose**: Lock advanced missions/algorithms for Pro users only

**Features**:
- ✅ Glassmorphism overlay with purple Pro glow
- ✅ Animated lock icon with pulsing effect
- ✅ "Access Denied" modal with upgrade CTA
- ✅ Pro features teaser list
- ✅ Contextual mission title in error message

**Implementation Example**:

```tsx
import LockedOverlay from "@/components/missions/LockedOverlay";
import { useCurrentUser } from "@/hooks/use-current-user";

function MissionCard({ mission }) {
  const { user } = useCurrentUser();
  const hasPro = user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true;
  
  // Define which missions require Pro
  const proMissions = ["RSA Encryption", "FFT Algorithm", "Karatsuba Multiplication", "Advanced Cryptography"];
  const requiresPro = proMissions.includes(mission.title);
  
  return (
    <div className="relative">
      {/* Mission Card Content */}
      <div className="p-6 bg-slate-900 border border-slate-700 rounded-lg">
        <h3>{mission.title}</h3>
        <p>{mission.description}</p>
        {/* ... rest of card content ... */}
      </div>
      
      {/* Lock Overlay (only shown if user doesn't have Pro and mission requires it) */}
      {requiresPro && !hasPro && (
        <LockedOverlay 
          missionTitle={mission.title}
          onUpgradeClick={() => {
            // Optional: Custom upgrade handler
            // Default: navigates to /subscribe
          }}
        />
      )}
    </div>
  );
}
```

---

### 3. ProBadge & ProAvatar (`src/components/ui/ProBadge.tsx`)
**Purpose**: Visual identity markers for Pro users

**ProBadge Variants**:
- `crown` - Gold crown (premium display)
- `zap` - Purple lightning (default)
- `minimal` - Small "PRO" text badge

**ProAvatar Features**:
- ✅ Glowing purple border for Pro users
- ✅ Animated pulsing effect
- ✅ Optional badge overlay
- ✅ Responsive sizes (sm/md/lg)

**Usage Examples**:

```tsx
import ProBadge, { ProAvatar } from "@/components/ui/ProBadge";

// Simple badge
<ProBadge variant="zap" size="md" animated={true} />

// Profile picture with Pro glow
<ProAvatar
  src={user?.avatar}
  alt="User Avatar"
  fallbackText="JD"
  size="md"
  hasPro={userHasPro}
  showBadge={true}
  badgeVariant="zap"
/>

// Leaderboard entry with Pro badge
<div className="flex items-center gap-3">
  <ProAvatar 
    src={entry.avatar} 
    hasPro={entry.isPro} 
    size="sm"
    showBadge={true}
    badgeVariant="crown" // Gold crown for leaderboard prestige
  />
  <span>{entry.name}</span>
  {entry.isPro && <ProBadge variant="minimal" size="sm" />}
</div>
```

---

## Pro Access Logic

### Checking Pro Status
```tsx
import { useCurrentUser } from "@/hooks/use-current-user";

const { user } = useCurrentUser();
const hasPro = user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true;
```

### Backend Query (Convex)
Use the existing `checkCourseAccess` query:

```tsx
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";

const accessCheck = useQuery(api.subscriptions.checkCourseAccess, {
  courseId: courseId,
});

const hasPro = accessCheck?.hasAccess ?? false;
```

---

## Missions Hub Integration

### Step 1: Identify Pro Missions
In `/src/app/(dashboard)/missions/page.tsx`, define which missions require Pro:

```tsx
const PRO_REQUIRED_MISSIONS = [
  "u4-m01", // RSA Encryption
  "u4-m02", // FFT Algorithm
  "u4-m03", // Karatsuba Multiplication
  "u4-m04", // Advanced Cryptography
  // Add more mission IDs as needed
];

const requiresPro = (missionId: string) => PRO_REQUIRED_MISSIONS.includes(missionId);
```

### Step 2: Add LockedOverlay to Mission Cards
Wrap mission cards with conditional rendering:

```tsx
import LockedOverlay from "@/components/missions/LockedOverlay";
import { useCurrentUser } from "@/hooks/use-current-user";

function MissionDirectory() {
  const { user } = useCurrentUser();
  const hasPro = user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {missions.map((mission) => {
        const isLocked = requiresPro(mission.id) && !hasPro;
        
        return (
          <div key={mission.id} className="relative">
            {/* Mission Card */}
            <div className="p-6 bg-slate-900 rounded-lg">
              <h3>{mission.title}</h3>
              <p>{mission.description}</p>
              <button 
                onClick={() => !isLocked && startMission(mission.id)}
                disabled={isLocked}
              >
                Start Mission
              </button>
            </div>
            
            {/* Lock Overlay */}
            {isLocked && <LockedOverlay missionTitle={mission.title} />}
          </div>
        );
      })}
    </div>
  );
}
```

---

## Sidebar Changes Summary

✅ **ProUpgradeCard** - Added above profile section  
✅ **Hover Effect** - Progress bars turn purple when hovering over Pro card  
✅ **ProAvatar** - Profile picture now shows purple glow for Pro users  
✅ **Pro Badge** - Small Zap icon appears on Pro user avatars  

---

## Testing Pro Access

### As Free User:
1. Navigate to `/missions`
2. Click on advanced mission (RSA, FFT, etc.)
3. See "Access Denied" modal
4. Click "UPGRADE" → redirects to `/subscribe`

### As Pro User:
1. All missions unlocked (no overlays)
2. Profile picture has purple glow + Zap badge
3. Sidebar shows "NEURAL CORE: OVERCLOCKED"

### Admin Override:
Admins can grant Pro access without subscription:
```tsx
// In Convex admin panel or admin.ts mutation
await ctx.db.patch(userId, {
  adminOverride: {
    hasAccess: true,
    expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000), // 30 days
  }
});
```

---

## Styling Philosophy

### "Prestigiously Essential" Design Principles:
1. **No Pop-ups** - Overlays only appear on locked content
2. **Subtle Animations** - Breathing/pulsing effects (2-3 second cycles)
3. **Purple = Premium** - Consistent purple (#a855f7) for Pro features
4. **Glassmorphism** - `bg-white/5` with `backdrop-blur`
5. **Status Symbol** - Pro badge as identity marker, not ad

---

## Next Steps

### 1. Mark Pro-Required Missions
Update mission data to include `requiresPro` flag:
```tsx
// In /src/data/friendly-missions.ts
export const FRIENDLY_MISSIONS = [
  {
    id: "u4-m01",
    title: "RSA Encryption",
    requiresPro: true, // Add this flag
    // ...
  },
  // ...
];
```

### 2. Add Leaderboard Pro Badges
In leaderboard components, use ProAvatar with `badgeVariant="crown"` for top players.

### 3. Pro-Only Features
Use the same lock pattern for:
- Advanced algorithms in playground
- AI mentor chat
- Certificate downloads
- Extended analytics

---

## Files Modified
- ✅ `src/components/layout/sidebar.tsx` - Integrated ProUpgradeCard and ProAvatar
- ✅ `src/components/layout/ProUpgradeCard.tsx` - Created
- ✅ `src/components/missions/LockedOverlay.tsx` - Created
- ✅ `src/components/ui/ProBadge.tsx` - Created

## Files to Modify (Next)
- ⏳ `src/app/(dashboard)/missions/page.tsx` - Add LockedOverlay to mission cards
- ⏳ `src/data/friendly-missions.ts` - Add `requiresPro` flags
- ⏳ Leaderboard components - Add Pro badges
