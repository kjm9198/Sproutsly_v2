import { query, mutation, internalMutation } from "./_generated/server";
import { v } from "convex/values";
import { validateSuperAdmin, requireSystemLock } from "./securityUtils";

// ============================================
// Type Definitions
// ============================================

type InterfaceLanguage = "en" | "vi" | "pl";
type SubscriptionStatus = "none" | "active" | "canceled" | "expired" | "past_due";

// Helper to get localized text
function getLocalizedText(
  text: { en: string; vi: string; pl: string },
  lang: InterfaceLanguage
): string {
  return text[lang] || text.en;
}

// ============================================
// Access Control Helper
// ============================================

function hasAccess(user: {
  subscription: { status: SubscriptionStatus; currentPeriodEnd?: number };
  adminOverride?: { hasAccess: boolean; expiresAt?: number };
}): boolean {
  const now = Date.now();
  
  // Admin override takes priority
  if (user.adminOverride) {
    // Check if override has expired
    if (user.adminOverride.expiresAt && user.adminOverride.expiresAt < now) {
      return false; // Override expired
    }
    return user.adminOverride.hasAccess;
  }
  
  // Check subscription
  if (user.subscription.status === "active") {
    return true;
  }
  
  // Check if canceled but still in period
  if (user.subscription.status === "canceled" && user.subscription.currentPeriodEnd) {
    return user.subscription.currentPeriodEnd > now;
  }
  
  return false;
}

// ============================================
// Courses Queries
// ============================================

export const getCourses = query({
  args: {
    ageTrack: v.optional(v.union(v.literal("junior"), v.literal("senior"))),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    
    let courses;
    
    if (args.ageTrack) {
      courses = await ctx.db
        .query("courses")
        .withIndex("by_ageTrack", q => q.eq("ageTrack", args.ageTrack!))
        .collect();
    } else {
      courses = await ctx.db.query("courses").collect();
    }
    
    // Filter to published only
    const publishedCourses = courses.filter(c => c.isPublished);
    
    return publishedCourses
      .sort((a, b) => a.order - b.order)
      .map(course => ({
        ...course,
        name: getLocalizedText(course.name, lang),
        description: getLocalizedText(course.description, lang),
      }));
  },
});

export const getCourse = query({
  args: {
    courseId: v.id("courses"),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const course = await ctx.db.get(args.courseId);
    
    if (!course) return null;
    
    return {
      ...course,
      name: getLocalizedText(course.name, lang),
      description: getLocalizedText(course.description, lang),
    };
  },
});

export const getCourseLessons = query({
  args: {
    courseId: v.id("courses"),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    
    const lessons = await ctx.db
      .query("lessons")
      .withIndex("by_course", q => q.eq("courseId", args.courseId))
      .collect();
    
    return lessons
      .sort((a, b) => a.order - b.order)
      .map(lesson => ({
        ...lesson,
        title: getLocalizedText(lesson.title, lang),
        description: getLocalizedText(lesson.description, lang),
        isFree: lesson.isFree ?? false, // Include free flag
      }));
  },
});

// Check if a specific lesson is accessible (free or user has access)
export const checkLessonAccess = query({
  args: {
    lessonId: v.id("lessons"),
  },
  async handler(ctx, args) {
    const lesson = await ctx.db.get(args.lessonId);
    if (!lesson) return { hasAccess: false, reason: "lesson_not_found" };
    
    // Free lessons are always accessible
    if (lesson.isFree) {
      return { hasAccess: true, reason: "free_lesson", isFree: true };
    }
    
    // Check user auth
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return { hasAccess: false, reason: "not_logged_in" };
    
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!user) return { hasAccess: false, reason: "user_not_found" };
    
    const userHasAccess = hasAccess(user);
    
    return {
      hasAccess: userHasAccess,
      reason: userHasAccess ? "subscription_active" : "no_subscription",
      isFree: false,
    };
  },
});

// ============================================
// Course Access Check
// ============================================

export const checkCourseAccess = query({
  args: {
    courseId: v.id("courses"),
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async handler(ctx, args) {
    // args.courseId could be used for course-specific access in future
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return { hasAccess: false, reason: "not_logged_in" };
    
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!user) return { hasAccess: false, reason: "user_not_found" };
    
    const access = hasAccess(user);
    
    return {
      hasAccess: access,
      reason: access ? "subscription_active" : 
        user.adminOverride?.hasAccess === false ? "admin_revoked" : "no_subscription",
      subscription: user.subscription,
      adminOverride: user.adminOverride,
    };
  },
});

// ============================================
// Python Challenges Queries
// ============================================

export const getPythonChallenge = query({
  args: {
    challengeId: v.id("pythonChallenges"),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const challenge = await ctx.db.get(args.challengeId);
    
    if (!challenge) return null;
    
    return {
      ...challenge,
      title: getLocalizedText(challenge.title, lang),
      description: getLocalizedText(challenge.description, lang),
      steps: challenge.steps.map(step => ({
        ...step,
        instruction: getLocalizedText(step.instruction, lang),
        hints: step.hints.map(hint => getLocalizedText(hint, lang)),
      })),
    };
  },
});

// ============================================
// Course Progress Mutations
// ============================================

export const startCourse = mutation({
  args: {
    courseId: v.id("courses"),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!user) throw new Error("User not found");
    
    // Check access
    if (!hasAccess(user)) {
      throw new Error("No subscription access");
    }
    
    const course = await ctx.db.get(args.courseId);
    if (!course) throw new Error("Course not found");
    
    // Check if progress already exists
    const existingProgress = await ctx.db
      .query("courseProgress")
      .withIndex("by_user_course", q => q.eq("userId", user._id).eq("courseId", args.courseId))
      .first();
    
    if (existingProgress) return existingProgress._id;
    
    // Create progress
    return await ctx.db.insert("courseProgress", {
      userId: user._id,
      courseId: args.courseId,
      status: "in_progress",
      lessonsCompleted: 0,
      totalLessons: course.totalLessons,
      xpEarned: 0,
      startedAt: Date.now(),
    });
  },
});

export const completeLessonProgress = mutation({
  args: {
    lessonId: v.id("lessons"),
    score: v.optional(v.number()),
    challengeCode: v.optional(v.string()),
    challengeStepsCompleted: v.optional(v.number()),
    timeSpentSeconds: v.number(),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!user) throw new Error("User not found");
    
    const lesson = await ctx.db.get(args.lessonId);
    if (!lesson) throw new Error("Lesson not found");
    
    // Get or create lesson progress
    const lessonProgress = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", q => q.eq("userId", user._id).eq("lessonId", args.lessonId))
      .first();
    
    const xpEarned = lesson.xpReward;
    
    if (lessonProgress) {
      await ctx.db.patch(lessonProgress._id, {
        status: "completed",
        score: args.score,
        challengeCode: args.challengeCode,
        challengeStepsCompleted: args.challengeStepsCompleted,
        xpEarned,
        timeSpentSeconds: lessonProgress.timeSpentSeconds + args.timeSpentSeconds,
        completedAt: Date.now(),
        attempts: lessonProgress.attempts + 1,
      });
    } else {
      await ctx.db.insert("lessonProgress", {
        userId: user._id,
        lessonId: args.lessonId,
        courseId: lesson.courseId,
        status: "completed",
        score: args.score,
        challengeCode: args.challengeCode,
        challengeStepsCompleted: args.challengeStepsCompleted,
        xpEarned,
        timeSpentSeconds: args.timeSpentSeconds,
        attempts: 1,
        startedAt: Date.now(),
        completedAt: Date.now(),
      });
    }
    
    // Update user XP
    await ctx.db.patch(user._id, {
      progress: {
        ...user.progress,
        totalXP: user.progress.totalXP + xpEarned,
        lastActiveDate: new Date().toISOString().split('T')[0],
      },
    });
    
    return { xpEarned };
  },
});

// ============================================
// Subscription Mutations
// ============================================

export const updateSubscription = internalMutation({
  args: {
    stripeCustomerId: v.string(),
    stripeSubscriptionId: v.string(),
    status: v.union(
      v.literal("none"),
      v.literal("active"),
      v.literal("canceled"),
      v.literal("expired"),
      v.literal("past_due")
    ),
    currentPeriodEnd: v.optional(v.number()),
    cancelAtPeriodEnd: v.optional(v.boolean()),
  },
  async handler(ctx, args) {
    // Find user by Stripe customer ID or current auth
    const identity = await ctx.auth.getUserIdentity();
    
    let user = null;
    
    // Try to find by Stripe customer ID first (for webhooks)
    if (args.stripeCustomerId) {
      const users = await ctx.db.query("users").collect();
      user = users.find(u => u.subscription.stripeCustomerId === args.stripeCustomerId);
    }
    
    // Fall back to authenticated user
    if (!user && identity) {
      user = await ctx.db
        .query("users")
        .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
        .first();
    }
    
    if (!user) throw new Error("User not found");
    
    // Update subscription
    await ctx.db.patch(user._id, {
      subscription: {
        status: args.status,
        stripeCustomerId: args.stripeCustomerId,
        stripeSubscriptionId: args.stripeSubscriptionId,
        currentPeriodEnd: args.currentPeriodEnd,
        cancelAtPeriodEnd: args.cancelAtPeriodEnd,
      },
    });
    
    // Log event
    await ctx.db.insert("subscriptionEvents", {
      userId: user._id,
      eventType: args.status === "active" ? "subscription_created" : 
        args.status === "canceled" ? "subscription_canceled" : "subscription_updated",
      details: JSON.stringify(args),
      createdAt: Date.now(),
    });
    
    return { success: true };
  },
});

// ============================================
// Admin Functions
// ============================================

export const adminGetUsers = query({
  args: {
    limit: v.optional(v.number()),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    
    const admin = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!admin || admin.role !== "admin") return [];
    
    const users = await ctx.db.query("users").collect();
    
    return users
      .slice(0, args.limit || 100)
      .map(user => {
        // Calculate hasAccess
        const hasAccess = user.adminOverride?.hasAccess === true || user.subscription?.status === "active";
        
        return {
          _id: user._id,
          email: user.email,
          displayName: user.displayName,
          username: user.username,
          ageTrack: user.ageTrack,
          subscription: user.subscription,
          adminOverride: user.adminOverride,
          createdAt: user.createdAt,
          progress: user.progress,
          hasAccess,
        };
      });
  },
});

export const adminGrantAccess = mutation({
  args: {
    userId: v.id("users"),
    reason: v.string(),
    expiresAt: v.optional(v.number()),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    const admin = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!admin || admin.role !== "admin") {
      throw new Error("Not authorized");
    }
    
    const user = await ctx.db.get(args.userId);
    if (!user) throw new Error("User not found");
    
    await ctx.db.patch(args.userId, {
      adminOverride: {
        hasAccess: true,
        grantedBy: admin._id,
        reason: args.reason,
        grantedAt: Date.now(),
        expiresAt: args.expiresAt,
      },
    });
    
    // Log event
    await ctx.db.insert("subscriptionEvents", {
      userId: args.userId,
      eventType: "admin_grant",
      adminId: admin._id,
      details: args.reason,
      createdAt: Date.now(),
    });
    
    return { success: true };
  },
});

export const adminRevokeAccess = mutation({
  args: {
    userId: v.id("users"),
    reason: v.string(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    const admin = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!admin || admin.role !== "admin") {
      throw new Error("Not authorized");
    }
    
    const user = await ctx.db.get(args.userId);
    if (!user) throw new Error("User not found");
    
    await ctx.db.patch(args.userId, {
      adminOverride: {
        hasAccess: false,
        grantedBy: admin._id,
        reason: args.reason,
        grantedAt: Date.now(),
      },
    });
    
    // Log event
    await ctx.db.insert("subscriptionEvents", {
      userId: args.userId,
      eventType: "admin_revoke",
      adminId: admin._id,
      details: args.reason,
      createdAt: Date.now(),
    });
    
    return { success: true };
  },
});

export const adminClearOverride = mutation({
  args: {
    userId: v.id("users"),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    const admin = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!admin || admin.role !== "admin") {
      throw new Error("Not authorized");
    }
    
    await ctx.db.patch(args.userId, {
      adminOverride: undefined,
    });
    
    return { success: true };
  },
});

// Admin: Set lesson as free/demo
export const adminSetLessonFree = mutation({
  args: {
    lessonId: v.id("lessons"),
    isFree: v.boolean(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    const admin = await ctx.db
      .query("users")
      .withIndex("by_clerkId", q => q.eq("clerkId", identity.subject))
      .first();
    
    if (!admin || admin.role !== "admin") {
      throw new Error("Not authorized");
    }
    
    await ctx.db.patch(args.lessonId, {
      isFree: args.isFree,
    });
    
    return { success: true };
  },
});
