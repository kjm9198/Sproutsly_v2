import { internalMutation } from "./_generated/server";
import { v } from "convex/values";
import { verifyAdminSecretKey, requireSystemLock, getAuthorizedAdminEmails } from "./securityUtils";

// ============================================
// 🛡️ INTERNAL ADMIN SETUP - IRON VAULT PROTECTED
// Only callable via CLI or internal functions
// Usage: npx convex run adminSetup:initializeAdmin --args '{"email": "your-email@example.com", "clerkId": "clerk_id", "secretKey": "your-env-secret"}'
// ============================================

/**
 * Verify the provided email is in the authorized whitelist
 * Extra layer of protection for admin creation
 */
function verifyAuthorizedEmail(email: string): void {
  const authorizedEmails = getAuthorizedAdminEmails();
  if (!authorizedEmails.includes(email.toLowerCase())) {
    throw new Error(
      `[FATAL_SECURITY_BREACH]: Email ${email} is not in the authorized admin whitelist. Cannot create admin.`
    );
  }
}

// Create user AND make admin in one step (for when user doesn't exist in DB yet)
export const createAndMakeAdmin = internalMutation({
  args: {
    email: v.string(),
    clerkId: v.string(),
    displayName: v.optional(v.string()),
    secretKey: v.string(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT LOCK 3: System lock check
    requireSystemLock();
    
    // 🛡️ IRON VAULT: Verify admin secret
    verifyAdminSecretKey(args.secretKey);
    
    // 🛡️ IRON VAULT: Verify email is in whitelist
    verifyAuthorizedEmail(args.email);

    // Check if user already exists
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (!user) {
      // Create the user with proper schema
      const userId = await ctx.db.insert("users", {
        clerkId: args.clerkId,
        email: args.email,
        username: args.email.split("@")[0],
        displayName: args.displayName || args.email.split("@")[0],
        role: "admin",
        createdAt: Date.now(),
        ageTrack: "senior",
        interfaceLanguage: "en",
        subscription: {
          status: "active", // Admin gets full access
        },
        progress: {
          currentLevel: 1,
          totalXP: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: new Date().toISOString().split("T")[0],
        },
        achievements: [],
        dojoClasses: [],
      });

      return {
        success: true,
        message: `Created user ${args.email} and made them admin!`,
        userId,
        created: true,
      };
    }

    // User exists, just make them admin
    await ctx.db.patch(user._id, {
      role: "admin",
    });

    return {
      success: true,
      message: `User ${args.email} already existed. Made them admin!`,
      userId: user._id,
      created: false,
    };
  },
});

export const makeAdmin = internalMutation({
  args: {
    email: v.string(),
    secretKey: v.string(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT LOCK 3: System lock check
    requireSystemLock();
    
    // 🛡️ IRON VAULT: Verify admin secret
    verifyAdminSecretKey(args.secretKey);
    
    // 🛡️ IRON VAULT: Verify email is in whitelist
    verifyAuthorizedEmail(args.email);

    // Find user by email
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (!user) {
      return { 
        success: false, 
        message: `User with email ${args.email} not found. Make sure you've signed up first!` 
      };
    }

    // Update user to admin role
    await ctx.db.patch(user._id, {
      role: "admin",
    });

    return { 
      success: true, 
      message: `Successfully made ${args.email} an admin!`,
      userId: user._id,
    };
  },
});

// List all users (for admin to see who to unlock)
export const listUsers = internalMutation({
  args: {
    secretKey: v.string(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT LOCK 3: System lock check
    requireSystemLock();
    
    // 🛡️ IRON VAULT: Verify admin secret
    verifyAdminSecretKey(args.secretKey);

    const users = await ctx.db.query("users").collect();
    
    return users.map(u => ({
      id: u._id,
      email: u.email,
      displayName: u.displayName,
      role: u.role,
      hasAccess: u.adminOverride?.hasAccess || u.subscription?.status === "active",
    }));
  },
});

// Quick grant access to a user by email (for running from terminal)
export const grantAccessByEmail = internalMutation({
  args: {
    email: v.string(),
    reason: v.string(),
    secretKey: v.string(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT LOCK 3: System lock check
    requireSystemLock();
    
    // 🛡️ IRON VAULT: Verify admin secret
    verifyAdminSecretKey(args.secretKey);

    // Find the user
    const targetUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (!targetUser) {
      return { success: false, message: `User with email ${args.email} not found` };
    }

    // Find any admin user to use as grantedBy
    const adminUser = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("role"), "admin"))
      .first();

    if (!adminUser) {
      return { success: false, message: "No admin user found. Run makeAdmin first!" };
    }

    // Grant access
    await ctx.db.patch(targetUser._id, {
      adminOverride: {
        hasAccess: true,
        grantedBy: adminUser._id,
        reason: args.reason,
        grantedAt: Date.now(),
      },
    });

    return { 
      success: true, 
      message: `Access granted to ${args.email} (${targetUser.displayName})`,
    };
  },
});

// Revoke access by email
export const revokeAccessByEmail = internalMutation({
  args: {
    email: v.string(),
    secretKey: v.string(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT LOCK 3: System lock check
    requireSystemLock();
    
    // 🛡️ IRON VAULT: Verify admin secret
    verifyAdminSecretKey(args.secretKey);

    const targetUser = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (!targetUser) {
      return { success: false, message: `User with email ${args.email} not found` };
    }

    // Find admin
    const adminUser = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("role"), "admin"))
      .first();

    if (!adminUser) {
      return { success: false, message: "No admin user found" };
    }

    // Revoke access
    await ctx.db.patch(targetUser._id, {
      adminOverride: {
        hasAccess: false,
        grantedBy: adminUser._id,
        reason: "Access revoked",
        grantedAt: Date.now(),
      },
    });

    return { 
      success: true, 
      message: `Access revoked from ${args.email}`,
    };
  },
});
