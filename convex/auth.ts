/**
 * Convex Authorization Helpers
 * 
 * These functions enforce security at the database query/mutation level.
 * ALWAYS use these helpers instead of manually checking ctx.auth.getUserIdentity().
 * 
 * Security Principles:
 * 1. Never trust client-provided user IDs
 * 2. Always derive the current user from the auth token
 * 3. Verify resource ownership before mutations
 * 4. Log admin actions for audit trail
 * 5. 🛡️ IRON VAULT: Super admin operations require whitelist verification
 * 6. 🛡️ INVINCIBLE_OWNER: Cannot be modified by anyone
 * 
 * ROLE HIERARCHY:
 * - INVINCIBLE_OWNER: God mode, cannot be demoted
 * - admin: Full admin powers, can manage moderators
 * - moderator: Can ban, change XP, grant subscriptions (NOT roles)
 * - student: Regular user
 */

import { QueryCtx, MutationCtx } from "./_generated/server";
import { validateSuperAdmin, validateSuperAdminStrict, requireSystemLock, isInvincibleOwner, isCurrentUserInvincibleOwner } from "./securityUtils";

/**
 * Get the currently authenticated user from the database.
 * Throws if user is not authenticated or not found in DB.
 * 
 * @example
 * const user = await getCurrentAuthUser(ctx);
 * await ctx.db.patch(user._id, { ... });
 */
export async function getCurrentAuthUser(
  ctx: QueryCtx | MutationCtx
) {
  const identity = await ctx.auth.getUserIdentity();
  
  if (!identity) {
    throw new Error("Unauthorized: You must be logged in");
  }

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
    .first();

  if (!user) {
    throw new Error("User not found in database. Please sync your account.");
  }

  return user;
}

/**
 * Require moderator OR admin role for the current user.
 * Moderators can: ban, change XP, grant subscriptions, change nicknames
 * Moderators CANNOT: change roles
 * 
 * @example
 * const mod = await requireModerator(ctx);
 * // Moderator-level logic here
 */
export async function requireModerator(
  ctx: QueryCtx | MutationCtx
) {
  const user = await getCurrentAuthUser(ctx);

  if (user.role !== "moderator" && user.role !== "admin") {
    throw new Error("Forbidden: Moderator or Admin access required");
  }

  return user;
}

/**
 * Require admin role for the current user.
 * Throws if user is not authenticated or not an admin.
 * 
 * 🛡️ IRON VAULT: Now includes whitelist verification for super admin ops
 * 
 * @example
 * const admin = await requireAdmin(ctx);
 * // Admin-only logic here
 */
export async function requireAdmin(
  ctx: QueryCtx | MutationCtx
) {
  // 🛡️ LOCK 1 & 2: Verify user is in admin whitelist
  await validateSuperAdmin(ctx);
  
  const user = await getCurrentAuthUser(ctx);

  if (user.role !== "admin") {
    throw new Error("Forbidden: Admin access required");
  }

  return user;
}

/**
 * 🛡️ INVINCIBLE OWNER ONLY
 * Require the current user to be the INVINCIBLE_OWNER
 * Used for: Creating admins, demoting admins, emergency operations
 * 
 * @example
 * await requireInvincibleOwner(ctx);
 * // Only the owner can run this code
 */
export async function requireInvincibleOwner(
  ctx: QueryCtx | MutationCtx
) {
  const isOwner = await isCurrentUserInvincibleOwner(ctx);
  
  if (!isOwner) {
    const identity = await ctx.auth.getUserIdentity();
    console.error(`[INVINCIBLE_OWNER_GATE] Access denied for: ${identity?.email || "unknown"}`);
    throw new Error("Forbidden: Only the platform owner can perform this action");
  }
  
  return await getCurrentAuthUser(ctx);
}

/**
 * Require SUPER ADMIN with strict double verification
 * Whitelist + Database role check
 */
export async function requireSuperAdmin(
  ctx: QueryCtx | MutationCtx
) {
  // 🛡️ LOCK 3: Environment check
  requireSystemLock();
  
  // 🛡️ LOCK 1, 2 + DB verification
  return await validateSuperAdminStrict(ctx);
}

/**
 * Verify that the current user owns a specific resource.
 * Throws if the user doesn't own the resource.
 * 
 * @example
 * const user = await getCurrentAuthUser(ctx);
 * const dojoClass = await ctx.db.get(classId);
 * requireOwnership(user._id, dojoClass.teacherId, "teach this class");
 */
export function requireOwnership(
  currentUserId: string,
  resourceOwnerId: string,
  resourceDescription?: string
): void {
  if (currentUserId !== resourceOwnerId) {
    const message = resourceDescription
      ? `Forbidden: You don't have permission to access this ${resourceDescription}`
      : "Forbidden: You don't own this resource";
    throw new Error(message);
  }
}

/**
 * Check if user has access to premium content.
 * Checks both subscription status and admin override.
 * 
 * @example
 * const user = await getCurrentAuthUser(ctx);
 * requirePremiumAccess(user);
 */
export function requirePremiumAccess(user: any): void {
  const hasActiveSubscription = user.subscription?.status === "active";
  const hasAdminOverride = user.adminOverride?.hasAccess === true;

  if (!hasActiveSubscription && !hasAdminOverride) {
    throw new Error("Premium subscription required");
  }

  // Check if admin override has expired
  if (hasAdminOverride && user.adminOverride.expiresAt) {
    if (Date.now() > user.adminOverride.expiresAt) {
      throw new Error("Premium access expired. Please subscribe.");
    }
  }
}

/**
 * Verify user is enrolled in a dojo class.
 * Checks if user is either enrolled as student or is the teacher.
 * 
 * @example
 * const user = await getCurrentAuthUser(ctx);
 * const dojoClass = await ctx.db.get(classId);
 * requireClassMembership(user._id, dojoClass);
 */
export function requireClassMembership(
  userId: string,
  dojoClass: any
): void {
  const isTeacher = dojoClass.teacherId === userId;
  const isStudent = dojoClass.studentIds?.includes(userId);

  if (!isTeacher && !isStudent) {
    throw new Error("Forbidden: You are not enrolled in this class");
  }
}

/**
 * Sanitize user input to prevent XSS attacks.
 * Removes HTML tags and trims whitespace.
 * 
 * @example
 * const safeName = sanitizeString(userInput);
 */
export function sanitizeString(input: string): string {
  return input
    .trim()
    .replace(/[<>'"]/g, '') // Remove HTML special chars
    .slice(0, 500); // Limit length
}

/**
 * Validate string length is within bounds.
 * Throws if validation fails.
 */
export function validateStringLength(
  value: string,
  fieldName: string,
  min: number,
  max: number
): void {
  if (value.length < min || value.length > max) {
    throw new Error(
      `${fieldName} must be between ${min} and ${max} characters`
    );
  }
}

/**
 * Validate email format (basic check).
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Create safe public user object for leaderboards/public display.
 * NEVER expose: email, clerkId, subscription details, role, adminOverride
 */
export function toPublicUser(user: any) {
  return {
    _id: user._id,
    displayName: user.displayName,
    username: user.username,
    avatar: user.avatar,
    ageTrack: user.ageTrack,
    progress: {
      currentLevel: user.progress.currentLevel,
      totalXP: user.progress.totalXP,
      currentStreak: user.progress.currentStreak,
    },
    achievements: user.achievements,
  };
}

/**
 * Log admin actions for audit trail.
 * Uses subscriptionEvents table with admin_grant/admin_revoke types.
 */
export async function logAdminAction(
  ctx: MutationCtx,
  adminUser: { email: string; _id: any },
  action: "grant" | "revoke",
  targetUserId?: string,
  details?: string
): Promise<void> {
  await ctx.db.insert("subscriptionEvents", {
    userId: adminUser._id,
    eventType: action === "grant" ? "admin_grant" : "admin_revoke",
    adminId: adminUser._id,
    details: JSON.stringify({
      adminEmail: adminUser.email,
      targetUserId,
      details,
      timestamp: new Date().toISOString(),
    }),
    createdAt: Date.now(),
  });
}
