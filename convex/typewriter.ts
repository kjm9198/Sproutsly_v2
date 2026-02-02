import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// ============================================
// Typewriter - Python Typing Practice
// Save and query typing test results
// ============================================

/**
 * Save a completed typing test result
 */
export const saveTypingResult = mutation({
  args: {
    wpm: v.number(),
    accuracy: v.number(),
    rawWpm: v.number(),
    difficulty: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced")
    ),
    duration: v.number(),
    correctChars: v.number(),
    incorrectChars: v.number(),
    totalChars: v.number(),
    wpmTimeline: v.optional(v.array(v.number())),
    xpEarned: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    // Get user from Clerk ID
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    // Calculate XP if not provided
    const xpEarned = args.xpEarned ?? Math.round(args.wpm * (args.accuracy / 100) * 2);

    // Save the typing result
    const resultId = await ctx.db.insert("typingResults", {
      userId: user._id,
      wpm: args.wpm,
      accuracy: args.accuracy,
      rawWpm: args.rawWpm,
      difficulty: args.difficulty,
      duration: args.duration,
      correctChars: args.correctChars,
      incorrectChars: args.incorrectChars,
      totalChars: args.totalChars,
      wpmTimeline: args.wpmTimeline,
      completedAt: Date.now(),
    });

    // Add XP to user's profile
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    let newStreak = user.progress.currentStreak;
    if (user.progress.lastActiveDate === yesterday) {
      newStreak += 1;
    } else if (user.progress.lastActiveDate !== today) {
      newStreak = 1;
    }

    // Calculate new level based on XP thresholds
    const newTotalXP = user.progress.totalXP + xpEarned;
    const newLevel = calculateLevelFromXP(newTotalXP);
    const previousLevel = user.progress.currentLevel;
    const leveledUp = newLevel > previousLevel;

    await ctx.db.patch(user._id, {
      progress: {
        ...user.progress,
        totalXP: newTotalXP,
        currentLevel: newLevel,
        currentStreak: newStreak,
        longestStreak: Math.max(user.progress.longestStreak, newStreak),
        lastActiveDate: today,
      },
    });

    return { 
      resultId, 
      wpm: args.wpm, 
      accuracy: args.accuracy,
      xpEarned,
      newTotalXP,
      newLevel,
      leveledUp,
      previousLevel,
    };
  },
});

// Helper to calculate user level from XP
function calculateLevelFromXP(totalXP: number): number {
  const thresholds = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500, 6600, 7800, 9100, 10500];
  let level = 1;
  for (let i = 0; i < thresholds.length; i++) {
    if (totalXP >= thresholds[i]) {
      level = i + 1;
    }
  }
  return level;
}

// Get XP thresholds for level progress display
export const getXPThresholds = query({
  args: {},
  handler: async () => {
    return [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500, 6600, 7800, 9100, 10500];
  },
});

/**
 * Get user's typing history
 */
export const getTypingHistory = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    try {
      const identity = await ctx.auth.getUserIdentity();
      if (!identity) {
        return [];
      }

      const user = await ctx.db
        .query("users")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
        .first();

      if (!user) {
        return [];
      }

      const limit = args.limit ?? 10;
      
      const results = await ctx.db
        .query("typingResults")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .order("desc")
        .take(limit);

      return results;
    } catch (error) {
      console.error("Error in getTypingHistory:", error);
      return [];
    }
  },
});

/**
 * Get user's typing stats summary
 */
export const getTypingStats = query({
  args: {},
  handler: async (ctx) => {
    try {
      const identity = await ctx.auth.getUserIdentity();
      if (!identity) {
        return null;
      }

      const user = await ctx.db
        .query("users")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
        .first();

      if (!user) {
        return null;
      }

      const allResults = await ctx.db
        .query("typingResults")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .collect();

      // Filter out any invalid results (defensive programming)
      const validResults = allResults.filter((r) => 
        r.wpm != null && 
        r.accuracy != null && 
        r.totalChars != null &&
        r.difficulty != null
      );

      if (validResults.length === 0) {
        return {
          totalTests: 0,
          averageWpm: 0,
          averageAccuracy: 0,
          bestWpm: 0,
          bestAccuracy: 0,
          totalCharsTyped: 0,
          byDifficulty: {
            beginner: { count: 0, avgWpm: 0, bestWpm: 0 },
            intermediate: { count: 0, avgWpm: 0, bestWpm: 0 },
            advanced: { count: 0, avgWpm: 0, bestWpm: 0 },
          },
        };
      }

      const totalTests = validResults.length;
      const averageWpm = Math.round(
        validResults.reduce((sum, r) => sum + (r.wpm || 0), 0) / totalTests
      );
      const averageAccuracy = Math.round(
        validResults.reduce((sum, r) => sum + (r.accuracy || 0), 0) / totalTests
      );
      const bestWpm = Math.max(...validResults.map((r) => r.wpm || 0), 0);
      const bestAccuracy = Math.max(...validResults.map((r) => r.accuracy || 0), 0);
      const totalCharsTyped = validResults.reduce(
        (sum, r) => sum + (r.totalChars || 0),
        0
      );

      // Stats by difficulty
      const byDifficulty = {
        beginner: { count: 0, avgWpm: 0, bestWpm: 0 },
        intermediate: { count: 0, avgWpm: 0, bestWpm: 0 },
        advanced: { count: 0, avgWpm: 0, bestWpm: 0 },
      };

      for (const diff of ["beginner", "intermediate", "advanced"] as const) {
        const filtered = validResults.filter((r) => r.difficulty === diff);
        if (filtered.length > 0) {
          byDifficulty[diff] = {
            count: filtered.length,
            avgWpm: Math.round(
              filtered.reduce((sum, r) => sum + (r.wpm || 0), 0) / filtered.length
            ),
            bestWpm: Math.max(...filtered.map((r) => r.wpm || 0), 0),
          };
        }
      }

      return {
        totalTests,
        averageWpm,
        averageAccuracy,
        bestWpm,
        bestAccuracy,
        totalCharsTyped,
        byDifficulty,
      };
    } catch (error) {
      console.error("Error in getTypingStats:", error);
      // Return default stats instead of throwing
      return {
        totalTests: 0,
        averageWpm: 0,
        averageAccuracy: 0,
        bestWpm: 0,
        bestAccuracy: 0,
        totalCharsTyped: 0,
        byDifficulty: {
          beginner: { count: 0, avgWpm: 0, bestWpm: 0 },
          intermediate: { count: 0, avgWpm: 0, bestWpm: 0 },
          advanced: { count: 0, avgWpm: 0, bestWpm: 0 },
        },
      };
    }
  },
});

/**
 * Get leaderboard for typing
 */
export const getTypingLeaderboard = query({
  args: {
    difficulty: v.optional(
      v.union(
        v.literal("beginner"),
        v.literal("intermediate"),
        v.literal("advanced")
      )
    ),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    try {
      const limit = args.limit ?? 10;

      // Get all results
      let results = await ctx.db.query("typingResults").collect();

      // Filter out invalid results
      results = results.filter((r) => 
        r.wpm != null && 
        r.accuracy != null && 
        r.userId != null &&
        r.difficulty != null
      );

      // Filter by difficulty if specified
      if (args.difficulty) {
        results = results.filter((r) => r.difficulty === args.difficulty);
      }

      // Group by user and get best WPM
      const userBests = new Map<
        string,
        { wpm: number; accuracy: number; userId: string }
      >();
      
      for (const result of results) {
        const existing = userBests.get(result.userId);
        if (!existing || result.wpm > existing.wpm) {
          userBests.set(result.userId, {
            wpm: result.wpm,
            accuracy: result.accuracy,
            userId: result.userId,
          });
        }
      }

      // Sort by WPM and take top N
      const sorted = Array.from(userBests.values())
        .sort((a, b) => b.wpm - a.wpm)
        .slice(0, limit);

      // Get user details
      const leaderboard = await Promise.all(
        sorted.map(async (entry, index) => {
          const user = await ctx.db
            .query("users")
            .filter((q) => q.eq(q.field("_id"), entry.userId))
            .first();
          return {
            rank: index + 1,
            wpm: entry.wpm,
            accuracy: entry.accuracy,
            displayName: user?.displayName ?? "Unknown",
            avatar: user?.avatar,
          };
        })
      );

      return leaderboard;
    } catch (error) {
      console.error("Error in getTypingLeaderboard:", error);
      return [];
    }
  },
});
