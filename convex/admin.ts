import { query, mutation } from "./_generated/server";
import { requireAdmin, requireModerator, requireInvincibleOwner } from "./auth";
import { v } from "convex/values";
import { isInvincibleOwner, protectInvincibleOwner, isCurrentUserInvincibleOwner } from "./securityUtils";

export const getSystemStats = query({
  handler: async (ctx) => {
    try {
      // This helper enforces the security check
      await requireAdmin(ctx);

      const users = await ctx.db.query("users").collect();
      
      const totalUsers = users.length;
      const premiumUsers = users.filter(u => u.subscription?.status === "active" || u.adminOverride?.hasAccess).length;
      const bannedUsers = users.filter(u => u.isBanned).length;

      return {
        totalUsers,
        premiumUsers,
        bannedUsers,
        error: null,
      };
    } catch (err) {
      console.error("Error fetching system stats:", err);
      return {
        totalUsers: 0,
        premiumUsers: 0,
        bannedUsers: 0,
        error: "Failed to fetch statistics",
      };
    }
  },
});

export const getAllUsers = query({
  handler: async (ctx) => {
    try {
      await requireAdmin(ctx);
      // In production, add pagination!
      return await ctx.db.query("users").order("desc").collect();
    } catch (err) {
      console.error("Error fetching users:", err);
      return [];
    }
  }
});

// ============================================
// USER MODERATION MUTATIONS
// Moderators AND Admins can use these
// ============================================

export const banUser = mutation({
  args: {
    userId: v.id("users"),
    reason: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      // Moderators can ban users
      const moderator = await requireModerator(ctx);
      
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }
      if (targetUser._id === moderator._id) {
        return { success: false, error: "Cannot ban yourself" };
      }
      
      // 🛡️ INVINCIBLE OWNER PROTECTION
      if (isInvincibleOwner(targetUser.clerkId)) {
        return { success: false, error: "This account is protected and cannot be banned" };
      }
      
      // Cannot ban admins unless you're the invincible owner
      if (targetUser.role === "admin") {
        const isOwner = await isCurrentUserInvincibleOwner(ctx);
        if (!isOwner) {
          return { success: false, error: "Only the owner can ban admins" };
        }
      }

      await ctx.db.patch(args.userId, {
        isBanned: true,
        banReason: args.reason,
        banTimestamp: Date.now(),
        bannedBy: moderator._id,
      });

      return { success: true, message: `${targetUser.displayName} has been banned` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ban operation failed";
      console.error("Error banning user:", err);
      return { success: false, error: message };
    }
  },
});

export const unbanUser = mutation({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    try {
      // Moderators can unban users
      await requireModerator(ctx);
      
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }

      await ctx.db.patch(args.userId, {
        isBanned: false,
        banReason: undefined,
        banTimestamp: undefined,
        bannedBy: undefined,
      });

      return { success: true, message: `${targetUser.displayName} has been unbanned` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unban operation failed";
      console.error("Error unbanning user:", err);
      return { success: false, error: message };
    }
  },
});

export const grantProAccess = mutation({
  args: {
    userId: v.id("users"),
    reason: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      // Moderators can grant Pro access
      const moderator = await requireModerator(ctx);

      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }

      await ctx.db.patch(args.userId, {
        adminOverride: {
          hasAccess: true,
          grantedBy: moderator._id,
          reason: args.reason,
          grantedAt: Date.now(),
        },
        subscription: {
          status: "active",
        }
      });

      return { success: true, message: `Pro access granted to ${targetUser.displayName}` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Grant Pro access failed";
      console.error("Error granting Pro access:", err);
      return { success: false, error: message };
    }
  },
});

export const revokeProAccess = mutation({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    try {
      // Moderators can revoke Pro access
      await requireModerator(ctx);

      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }
      
      // 🛡️ Cannot revoke Pro from invincible owner
      if (isInvincibleOwner(targetUser.clerkId)) {
        return { success: false, error: "This account is protected" };
      }

      await ctx.db.patch(args.userId, {
        adminOverride: undefined,
        subscription: {
          status: "none",
        }
      });

      return { success: true, message: `Pro access revoked from ${targetUser.displayName}` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Revoke Pro access failed";
      console.error("Error revoking Pro access:", err);
      return { success: false, error: message };
    }
  },
});

// ============================================
// 🛡️ ROLE MANAGEMENT - OWNER ONLY
// Only the INVINCIBLE_OWNER can promote/demote admins
// Admins can promote/demote moderators
// ============================================

export const setUserRole = mutation({
  args: {
    userId: v.id("users"),
    role: v.union(v.literal("student"), v.literal("moderator"), v.literal("admin")),
  },
  handler: async (ctx, args) => {
    try {
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }
      
      // 🛡️ INVINCIBLE OWNER PROTECTION - Cannot modify owner's role
      if (isInvincibleOwner(targetUser.clerkId)) {
        return { success: false, error: "The owner account cannot be modified" };
      }
      
      // Check if trying to set admin role
      if (args.role === "admin") {
        // ONLY the invincible owner can create admins
        await requireInvincibleOwner(ctx);
      } else {
        // For moderator/student roles, require admin (or owner)
        await requireAdmin(ctx);
      }
      
      // If target is currently an admin, only owner can demote them
      if (targetUser.role === "admin" && args.role !== "admin") {
        const isOwner = await isCurrentUserInvincibleOwner(ctx);
        if (!isOwner) {
          return { success: false, error: "Only the owner can demote admins" };
        }
      }

      await ctx.db.patch(args.userId, {
        role: args.role,
      });

      return { success: true, message: `${targetUser.displayName} is now a ${args.role}` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Role change failed";
      console.error("Error changing user role:", err);
      return { success: false, error: message };
    }
  },
});

// Convenience mutations for role management
export const promoteToModerator = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    try {
      await requireAdmin(ctx);
      
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }
      
      if (targetUser.role !== "student") {
        return { success: false, error: "User is already a moderator or admin" };
      }

      await ctx.db.patch(args.userId, { role: "moderator" });
      return { success: true, message: `${targetUser.displayName} promoted to moderator` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Promotion failed";
      return { success: false, error: message };
    }
  },
});

export const demoteToStudent = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    try {
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }
      
      // 🛡️ INVINCIBLE OWNER PROTECTION
      if (isInvincibleOwner(targetUser.clerkId)) {
        return { success: false, error: "The owner account cannot be demoted" };
      }
      
      // If demoting an admin, only owner can do it
      if (targetUser.role === "admin") {
        await requireInvincibleOwner(ctx);
      } else {
        await requireAdmin(ctx);
      }

      await ctx.db.patch(args.userId, { role: "student" });
      return { success: true, message: `${targetUser.displayName} demoted to student` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Demotion failed";
      return { success: false, error: message };
    }
  },
});

// ============================================
// XP MANAGEMENT - Moderators can use
// ============================================

export const setUserXP = mutation({
  args: {
    userId: v.id("users"),
    xp: v.number(),
  },
  handler: async (ctx, args) => {
    try {
      await requireModerator(ctx);
      
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }

      await ctx.db.patch(args.userId, {
        progress: {
          ...targetUser.progress,
          totalXP: args.xp,
        }
      });

      return { success: true, message: `XP set to ${args.xp} for ${targetUser.displayName}` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "XP change failed";
      return { success: false, error: message };
    }
  },
});

export const setUserDisplayName = mutation({
  args: {
    userId: v.id("users"),
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      await requireModerator(ctx);
      
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }

      await ctx.db.patch(args.userId, {
        displayName: args.displayName,
      });

      return { success: true, message: `Display name changed to ${args.displayName}` };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Name change failed";
      return { success: false, error: message };
    }
  },
});
