import { query, mutation } from "./_generated/server";
import { requireAdmin } from "./auth";
import { v } from "convex/values";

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
// ============================================

export const banUser = mutation({
  args: {
    userId: v.id("users"),
    reason: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      const admin = await requireAdmin(ctx);
      
      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }
      if (targetUser._id === admin._id) {
        return { success: false, error: "Cannot ban yourself" };
      }

      await ctx.db.patch(args.userId, {
        isBanned: true,
        banReason: args.reason,
        banTimestamp: Date.now(),
        bannedBy: admin._id,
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
      await requireAdmin(ctx);
      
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
      const admin = await requireAdmin(ctx);

      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
      }

      await ctx.db.patch(args.userId, {
        adminOverride: {
          hasAccess: true,
          grantedBy: admin._id,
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
      await requireAdmin(ctx);

      const targetUser = await ctx.db.get(args.userId);
      if (!targetUser) {
        return { success: false, error: "User not found" };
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
