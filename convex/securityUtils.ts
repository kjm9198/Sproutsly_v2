/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║          🛡️ IRON VAULT SECURITY UTILITIES 🛡️                ║
 * ╠══════════════════════════════════════════════════════════════╣
 * ║  Triple-Lock Security System for Admin Operations            ║
 * ║                                                              ║
 * ║  LOCK 1: Identity Whitelisting (AUTHORIZED_ADMIN_IDS)        ║
 * ║  LOCK 2: Server-Side Verification (validateSuperAdmin)       ║
 * ║  LOCK 3: Environment Variable Guard (ADMIN_SECRET_KEY)       ║
 * ║  LOCK 4: INVINCIBLE_OWNER Protection (Cannot be modified)    ║
 * ╚══════════════════════════════════════════════════════════════╝
 * 
 * ROLE HIERARCHY:
 * - INVINCIBLE_OWNER: Can do EVERYTHING, cannot be demoted by anyone
 * - admin: Full admin powers, can promote/demote moderators
 * - moderator: Can ban, change XP, grant subscriptions, but NOT roles
 * - student: Regular user
 * 
 * USAGE:
 * import { validateSuperAdmin, requireSystemLock, isInvincibleOwner } from "./securityUtils";
 */

import { QueryCtx, MutationCtx } from "./_generated/server";

// ============================================
// 🔒 INVINCIBLE OWNER - CANNOT BE MODIFIED
// ============================================
// This Clerk ID is HARDCODED and PROTECTED at the code level.
// No one - not even other admins - can strip this account of admin rights.
// To change ownership, you MUST modify this code and redeploy.
const INVINCIBLE_OWNER_CLERK_ID = "user_36oMWkqUs2bZZ4WADYkOJPhnYaB";
const INVINCIBLE_OWNER_EMAIL = "kgm9197@gmail.com";

// ============================================
// 🔐 LOCK 1: IDENTITY WHITELISTING
// ============================================
// Only these Clerk IDs can perform SUPER_ADMIN operations
// The INVINCIBLE_OWNER is automatically included
const AUTHORIZED_ADMIN_IDS: string[] = [
  INVINCIBLE_OWNER_CLERK_ID, // 🛡️ INVINCIBLE - Cannot be removed
  
  // You can add backup admin IDs here if needed
  // "user_2qXXXXXXXXXXXXXXXXXXXXXXX",
];

// Email-based fallback whitelist (for redundancy)
const AUTHORIZED_ADMIN_EMAILS: string[] = [
  INVINCIBLE_OWNER_EMAIL, // 🛡️ INVINCIBLE
];

// ============================================
// �️ INVINCIBLE OWNER PROTECTION FUNCTIONS
// ============================================

/**
 * Check if a Clerk ID belongs to the INVINCIBLE_OWNER
 * This account CANNOT be modified by anyone
 */
export function isInvincibleOwner(clerkId: string): boolean {
  return clerkId === INVINCIBLE_OWNER_CLERK_ID;
}

/**
 * Check if the current user IS the invincible owner
 */
export async function isCurrentUserInvincibleOwner(
  ctx: QueryCtx | MutationCtx
): Promise<boolean> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) return false;
  return isInvincibleOwner(identity.subject);
}

/**
 * FATAL CHECK: Prevent any modification to the INVINCIBLE_OWNER
 * Call this before any operation that could modify admin/role status
 */
export async function protectInvincibleOwner(
  ctx: QueryCtx | MutationCtx,
  targetClerkId: string,
  operation: string
): Promise<void> {
  if (isInvincibleOwner(targetClerkId)) {
    const identity = await ctx.auth.getUserIdentity();
    const attackerEmail = identity?.email || "unknown";
    
    console.error(`[INVINCIBLE_OWNER_PROTECTION] 🛡️ BLOCKED ATTACK:
      Operation: ${operation}
      Target: INVINCIBLE_OWNER (${INVINCIBLE_OWNER_EMAIL})
      Attacker: ${attackerEmail}
      Timestamp: ${new Date().toISOString()}
    `);
    
    throw new Error(
      `[INVINCIBLE_OWNER_PROTECTION]: The owner account cannot be modified. This attempt has been logged.`
    );
  }
}

/**
 * Get the invincible owner's Clerk ID (for audit purposes only)
 */
export function getInvincibleOwnerClerkId(): string {
  return INVINCIBLE_OWNER_CLERK_ID;
}

// ============================================
// �🔐 LOCK 2: SERVER-SIDE VERIFICATION
// ============================================

/**
 * FATAL SECURITY CHECK - Super Admin Validation
 * 
 * Validates that the current user:
 * 1. Is authenticated
 * 2. Has Clerk ID in AUTHORIZED_ADMIN_IDS whitelist
 * 3. OR has email in AUTHORIZED_ADMIN_EMAILS fallback
 * 
 * @throws FATAL_SECURITY_BREACH if validation fails
 */
export async function validateSuperAdmin(
  ctx: QueryCtx | MutationCtx
): Promise<{
  clerkId: string;
  email: string;
  isWhitelisted: boolean;
}> {
  const identity = await ctx.auth.getUserIdentity();
  
  if (!identity) {
    throw new Error("[FATAL_SECURITY_BREACH]: No authentication token present");
  }

  const clerkId = identity.subject;
  const email = identity.email || "";

  // Check Clerk ID whitelist first (primary)
  const isIdWhitelisted = AUTHORIZED_ADMIN_IDS.includes(clerkId);
  
  // Check email whitelist as fallback
  const isEmailWhitelisted = AUTHORIZED_ADMIN_EMAILS.includes(email.toLowerCase());

  if (!isIdWhitelisted && !isEmailWhitelisted) {
    // Log the attempted breach
    console.error(`[SECURITY_ALERT] Unauthorized admin access attempt:
      ClerkID: ${clerkId}
      Email: ${email}
      Timestamp: ${new Date().toISOString()}
      IP: [redacted for security]
    `);

    throw new Error(
      `[FATAL_SECURITY_BREACH]: Identity ${clerkId} is not authorized for admin operations. This incident has been logged.`
    );
  }

  return {
    clerkId,
    email,
    isWhitelisted: true,
  };
}

/**
 * Validate Super Admin with database role check
 * Double verification: Whitelist + Database role
 */
export async function validateSuperAdminStrict(
  ctx: QueryCtx | MutationCtx
): Promise<{
  clerkId: string;
  email: string;
  userId: any;
}> {
  // First pass: whitelist check
  const { clerkId, email } = await validateSuperAdmin(ctx);

  // Second pass: database role check
  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
    .first();

  if (!user) {
    throw new Error("[FATAL_SECURITY_BREACH]: Admin user not found in database");
  }

  if (user.role !== "admin") {
    throw new Error(
      `[FATAL_SECURITY_BREACH]: User ${email} exists but is not an admin in database. Role: ${user.role}`
    );
  }

  return {
    clerkId,
    email,
    userId: user._id,
  };
}

// ============================================
// 🔐 LOCK 3: ENVIRONMENT VARIABLE GUARD
// ============================================

/**
 * Verify ADMIN_SECRET_KEY is configured
 * In development, logs warning but allows through
 * In production, throws error if missing
 */
export function requireSystemLock(): void {
  const secretKey = process.env.ADMIN_SECRET_KEY;
  const isDev = process.env.NODE_ENV !== 'production';
  
  if (!secretKey) {
    if (isDev) {
      // In development, warn but allow through
      console.warn(
        "[DEV_WARNING]: ADMIN_SECRET_KEY not configured. Set it in Convex dashboard for production."
      );
      return;
    }
    // In production without key, throw error
    throw new Error(
      "[500_SYSTEM_LOCKED]: ADMIN_SECRET_KEY not configured. Admin functions are disabled until environment is properly secured."
    );
  }
}

/**
 * Verify admin secret key matches environment
 * Used for CLI operations (npx convex run)
 */
export function verifyAdminSecretKey(providedKey: string | undefined): void {
  // First check system lock
  requireSystemLock();
  
  const expectedKey = process.env.ADMIN_SECRET_KEY;
  
  if (!providedKey) {
    throw new Error("[FATAL_SECURITY_BREACH]: Admin secret key not provided");
  }
  
  if (providedKey !== expectedKey) {
    console.error(`[SECURITY_ALERT] Invalid admin secret key attempt at ${new Date().toISOString()}`);
    throw new Error("[FATAL_SECURITY_BREACH]: Invalid admin secret key - access denied");
  }
}

// ============================================
// 🛡️ COMBINED VALIDATION HELPERS
// ============================================

/**
 * Full Iron Vault validation for mutations
 * Combines all three locks
 */
export async function ironVaultCheck(
  ctx: MutationCtx,
  secretKey?: string
): Promise<void> {
  // LOCK 1 & 2: Identity verification
  await validateSuperAdmin(ctx);
  
  // LOCK 3: Environment guard (always check)
  requireSystemLock();
  
  // If secret key provided, verify it too
  if (secretKey !== undefined) {
    verifyAdminSecretKey(secretKey);
  }
}

/**
 * Check if current user is in the admin whitelist (non-throwing)
 * Useful for conditional logic
 */
export async function isWhitelistedAdmin(
  ctx: QueryCtx | MutationCtx
): Promise<boolean> {
  try {
    await validateSuperAdmin(ctx);
    return true;
  } catch {
    return false;
  }
}

// ============================================
// 📋 ADMIN ID UTILITIES
// ============================================

/**
 * Get the list of authorized admin IDs (for audit purposes)
 * Never expose this to client-side code
 */
export function getAuthorizedAdminIds(): readonly string[] {
  return Object.freeze([...AUTHORIZED_ADMIN_IDS]);
}

/**
 * Get the list of authorized admin emails (for audit purposes)
 */
export function getAuthorizedAdminEmails(): readonly string[] {
  return Object.freeze([...AUTHORIZED_ADMIN_EMAILS]);
}
