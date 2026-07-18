/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║          🔧 ADMIN BOOTSTRAP - ONE-TIME SETUP 🔧              ║
 * ╠══════════════════════════════════════════════════════════════╣
 * ║  Use this to grant yourself admin rights                     ║
 * ║  Run once from Convex dashboard, then disable/delete         ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

import { internalMutation } from "./_generated/server";

/**
 * EMERGENCY ADMIN BOOTSTRAP
 * 
 * This mutation grants admin rights to the currently authenticated user.
 * Use this ONLY if you're locked out of the admin panel.
 * 
 * HOW TO USE:
 * 1. Log into your app at localhost:3000
 * 2. Go to Convex Dashboard > Functions
 * 3. Run: bootstrap:grantMeAdmin with no args
 * 4. Refresh your app - you should now have admin access
 * 
 * IMPORTANT: Comment out or delete this file after using it!
 */
export const grantMeAdmin = internalMutation({
  args: {},
  async handler(ctx) {
    // Get current authenticated user
    const identity = await ctx.auth.getUserIdentity();
    
    if (!identity) {
      throw new Error("You must be logged in to use this bootstrap function");
    }

    const clerkId = identity.subject;
    const email = identity.email || "";

    // Find user in database
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .first();

    if (!user) {
      throw new Error(`User not found with Clerk ID: ${clerkId}`);
    }

    // Grant admin role
    await ctx.db.patch(user._id, {
      role: "admin",
    });

    console.log(`✅ ADMIN ACCESS GRANTED to ${email} (${clerkId})`);

    return {
      success: true,
      message: `Admin access granted to ${email}`,
      userId: user._id,
      clerkId,
      email,
    };
  },
});
