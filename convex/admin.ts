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
    const admin = await requireAdmin(ctx);
    
    const targetUser = await ctx.db.get(args.userId);
    if (!targetUser) throw new Error("User not found");
    if (targetUser._id === admin._id) throw new Error("Cannot ban yourself");

    await ctx.db.patch(args.userId, {
      isBanned: true,
      banReason: args.reason,
      banTimestamp: Date.now(),
      bannedBy: admin._id,
    });

    return { success: true };
  },
});

export const unbanUser = mutation({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);
    
    await ctx.db.patch(args.userId, {
      isBanned: false,
      banReason: undefined,
      banTimestamp: undefined,
      bannedBy: undefined,
    });

    return { success: true };
  },
});

export const grantProAccess = mutation({
  args: {
    userId: v.id("users"),
    reason: v.string(),
  },
  handler: async (ctx, args) => {
    const admin = await requireAdmin(ctx);

    await ctx.db.patch(args.userId, {
      adminOverride: {
        hasAccess: true,
        grantedBy: admin._id,
        reason: args.reason,
        grantedAt: Date.now(),
      },
      // Also sync subscription status for UI consistency
      subscription: {
        status: "active",
      }
    });

    return { success: true };
  },
});

export const revokeProAccess = mutation({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    await ctx.db.patch(args.userId, {
      adminOverride: undefined,
      subscription: {
        status: "none",
      }
    });

    return { success: true };
  },
});
