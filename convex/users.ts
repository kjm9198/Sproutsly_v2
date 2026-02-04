/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║          🎮 ADMIN COMMAND CENTER - USER OPERATIONS 🎮        ║
 * ╠══════════════════════════════════════════════════════════════╣
 * ║  Super Admin mutations for user management                   ║
 * ║  All mutations require validateSuperAdminStrict              ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { validateSuperAdminStrict, requireSystemLock } from "./securityUtils";

// ============================================
// USER OPERATIONAL MUTATIONS
// ============================================

/**
 * Master user update mutation
 * Supports: ban, identity, xp, subscription, stealth, role operations
 */
export const updateUserOperational = mutation({
  args: {
    userId: v.id("users"),
    operation: v.union(
      v.literal("ban"),
      v.literal("unban"),
      v.literal("identity"),
      v.literal("xp"),
      v.literal("subscription"),
      v.literal("stealth"),
      v.literal("role")
    ),
    // Operation-specific data
    data: v.optional(v.object({
      // For identity operation
      username: v.optional(v.string()),
      displayName: v.optional(v.string()),
      
      // For xp operation
      xpAmount: v.optional(v.number()),      // Amount to add/subtract
      xpAbsolute: v.optional(v.number()),    // Set to absolute value
      
      // For ban operation
      banReason: v.optional(v.string()),
      
      // For subscription operation
      isPremium: v.optional(v.boolean()),
      expiresAt: v.optional(v.number()),     // Unix timestamp
      reason: v.optional(v.string()),
      
      // For stealth operation
      isStealth: v.optional(v.boolean()),
      
      // For role operation
      role: v.optional(v.union(v.literal("student"), v.literal("admin"))),
    })),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    const { userId: adminId } = await validateSuperAdminStrict(ctx);

    // Get target user
    const targetUser = await ctx.db.get(args.userId);
    if (!targetUser) {
      throw new Error("Target user not found");
    }

    // Prevent self-ban
    if (args.operation === "ban" && args.userId === adminId) {
      throw new Error("[SECURITY]: Cannot ban yourself");
    }

    const now = Date.now();

    switch (args.operation) {
      // ========================================
      // BAN OPERATION
      // ========================================
      case "ban": {
        await ctx.db.patch(args.userId, {
          isBanned: true,
          banReason: args.data?.banReason || "Violation of terms",
          banTimestamp: now,
          bannedBy: adminId,
        });
        return {
          success: true,
          operation: "ban",
          message: `User ${targetUser.displayName} has been banned`,
        };
      }

      // ========================================
      // UNBAN OPERATION
      // ========================================
      case "unban": {
        await ctx.db.patch(args.userId, {
          isBanned: false,
          banReason: undefined,
          banTimestamp: undefined,
          bannedBy: undefined,
        });
        return {
          success: true,
          operation: "unban",
          message: `User ${targetUser.displayName} has been unbanned`,
        };
      }

      // ========================================
      // IDENTITY OPERATION
      // ========================================
      case "identity": {
        const updates: Record<string, string> = {};
        
        if (args.data?.username) {
          // Validate username uniqueness
          const existingUser = await ctx.db
            .query("users")
            .filter((q) => q.eq(q.field("username"), args.data!.username!))
            .first();
          
          if (existingUser && existingUser._id !== args.userId) {
            throw new Error("Username already taken");
          }
          updates.username = args.data.username;
        }
        
        if (args.data?.displayName) {
          updates.displayName = args.data.displayName;
        }

        if (Object.keys(updates).length === 0) {
          throw new Error("No identity fields provided");
        }

        await ctx.db.patch(args.userId, updates);
        return {
          success: true,
          operation: "identity",
          message: `Identity updated for ${targetUser.displayName}`,
        };
      }

      // ========================================
      // XP OPERATION
      // ========================================
      case "xp": {
        const defaultProgress = {
          currentLevel: 1,
          totalXP: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: new Date().toISOString(),
        };

        // SAFELY extract existing progress to avoid spreading invalid legacy fields
        // that might cause schema validation errors during patch
        const existing = targetUser.progress || {};
        
        // Calculate new XP
        const currentXP = (typeof existing.totalXP === 'number') ? existing.totalXP : 0;
        let newXP: number;

        if (args.data?.xpAbsolute !== undefined) {
          newXP = Math.max(0, args.data.xpAbsolute);
        } else if (args.data?.xpAmount !== undefined) {
          newXP = Math.max(0, currentXP + args.data.xpAmount);
        } else {
          throw new Error("No XP value provided");
        }

        // Construct STRICT progress object ensuring no extra fields are passed
        const safeProgress = {
          currentLevel: (typeof existing.currentLevel === 'number') ? existing.currentLevel : defaultProgress.currentLevel,
          totalXP: newXP,
          currentStreak: (typeof existing.currentStreak === 'number') ? existing.currentStreak : defaultProgress.currentStreak,
          longestStreak: (typeof existing.longestStreak === 'number') ? existing.longestStreak : defaultProgress.longestStreak,
          lastActiveDate: (typeof existing.lastActiveDate === 'string') ? existing.lastActiveDate : defaultProgress.lastActiveDate,
        };

        await ctx.db.patch(args.userId, {
          progress: safeProgress,
        });

        return {
          success: true,
          operation: "xp",
          message: `XP updated: ${currentXP} → ${newXP}`,
          previousXP: currentXP,
          newXP,
        };
      }

      // ========================================
      // SUBSCRIPTION OPERATION
      // ========================================
      case "subscription": {
        if (args.data?.isPremium !== undefined) {
          if (args.data.isPremium) {
            // Grant premium access via admin override
            await ctx.db.patch(args.userId, {
              adminOverride: {
                hasAccess: true,
                grantedBy: adminId,
                reason: args.data.reason || "Admin granted",
                grantedAt: now,
                expiresAt: args.data.expiresAt,
              },
            });
          } else {
            // Revoke premium access
            await ctx.db.patch(args.userId, {
              adminOverride: {
                hasAccess: false,
                grantedBy: adminId,
                reason: args.data.reason || "Admin revoked",
                grantedAt: now,
              },
            });
          }
        }

        return {
          success: true,
          operation: "subscription",
          message: args.data?.isPremium 
            ? `Premium granted to ${targetUser.displayName}` 
            : `Premium revoked from ${targetUser.displayName}`,
        };
      }

      // ========================================
      // STEALTH OPERATION
      // ========================================
      case "stealth": {
        const newStealthStatus = args.data?.isStealth ?? !targetUser.isStealth;
        
        await ctx.db.patch(args.userId, {
          isStealth: newStealthStatus,
        });

        return {
          success: true,
          operation: "stealth",
          message: newStealthStatus 
            ? `${targetUser.displayName} hidden from leaderboards` 
            : `${targetUser.displayName} visible on leaderboards`,
          isStealth: newStealthStatus,
        };
      }

      // ========================================
      // ROLE OPERATION (Promote/Demote)
      // ========================================
      case "role": {
        const newRole = args.data?.role;
        if (!newRole) {
          throw new Error("No role specified");
        }
        
        // Prevent demoting yourself
        if (args.userId === adminId && newRole === "student") {
          throw new Error("Cannot demote yourself from admin");
        }

        await ctx.db.patch(args.userId, {
          role: newRole,
        });

        return {
          success: true,
          operation: "role",
          message: newRole === "admin" 
            ? `${targetUser.displayName} promoted to Admin` 
            : `${targetUser.displayName} demoted to Student`,
          previousRole: targetUser.role,
          newRole,
        };
      }

      default:
        throw new Error(`Unknown operation: ${args.operation}`);
    }
  },
});

/**
 * Reset user progress - clears all level progress records
 */
export const resetUserProgress = mutation({
  args: {
    userId: v.id("users"),
    resetXP: v.optional(v.boolean()),       // Also reset XP to 0
    resetStreak: v.optional(v.boolean()),   // Also reset streak
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdminStrict(ctx);

    const user = await ctx.db.get(args.userId);
    if (!user) {
      throw new Error("User not found");
    }

    // Delete all levelProgress records for this user
    const progressRecords = await ctx.db
      .query("gameLevelProgress")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    let deletedCount = 0;
    for (const record of progressRecords) {
      await ctx.db.delete(record._id);
      deletedCount++;
    }

    // Optionally reset XP and streak
    const progressUpdates: Record<string, number> = {};
    
    if (args.resetXP) {
      progressUpdates.totalXP = 0;
      progressUpdates.currentLevel = 1;
    }
    
    if (args.resetStreak) {
      progressUpdates.currentStreak = 0;
    }

    if (Object.keys(progressUpdates).length > 0) {
      await ctx.db.patch(args.userId, {
        progress: {
          ...user.progress,
          ...progressUpdates,
        },
      });
    }

    return {
      success: true,
      deletedProgressRecords: deletedCount,
      xpReset: args.resetXP || false,
      streakReset: args.resetStreak || false,
      message: `Progress reset for ${user.displayName}`,
    };
  },
});

/**
 * Get user detail for admin panel
 */
export const getUserDetail = query({
  args: {
    userId: v.id("users"),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    // Verify admin
    const admin = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!admin || admin.role !== "admin") {
      return null;
    }

    const user = await ctx.db.get(args.userId);
    if (!user) return null;

    // Get progress records count
    const progressRecords = await ctx.db
      .query("gameLevelProgress")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    // Get typing results count
    const typingResults = await ctx.db
      .query("typingResults")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    return {
      ...user,
      stats: {
        progressRecords: progressRecords.length,
        typingResults: typingResults.length,
        totalGamesPlayed: progressRecords.length,
      },
    };
  },
});

/**
 * FIXED: checkBanStatus
 * This function must not use validateSuperAdmin because every user 
 * needs to be able to check their own ban status to see the "Banned" page.
 * 
 * PUBLIC ACCESS - No Iron Vault verification
 */
export const checkBanStatus = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    
    // 1. If not logged in, they obviously aren't banned yet.
    if (!identity) {
      return { isBanned: false, reason: null };
    }

    // 2. Fetch the user safely.
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    // 3. If user doesn't exist in DB yet, they aren't banned.
    if (!user) {
      return { isBanned: false, reason: null };
    }

    // 4. Return the actual status. 
    // We use "?? false" to handle old user records that don't have the field yet.
    return {
      isBanned: user.isBanned ?? false,
      reason: user.banReason ?? "Violation of System Protocols",
    };
  },
});
