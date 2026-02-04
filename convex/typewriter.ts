import { v } from "convex/values";
import { mutation, query, internalMutation, MutationCtx } from "./_generated/server";

// ============================================
// Typewriter - Python Typing Practice
// Save and query typing test results
// SECURITY: Server-side WPM/Accuracy calculation
// SECURITY: Rate limiting to prevent bot floods
// ============================================

// Validation constants
const MAX_WPM = 300; // World record is ~220 WPM, allow some buffer
const MIN_WPM = 0;
const MAX_ACCURACY = 100;
const MIN_ACCURACY = 0;
const MIN_DURATION_MS = 5000; // Minimum 5 seconds
const MAX_DURATION_MS = 600000; // Maximum 10 minutes

// Rate limiting constants
const RATE_LIMIT_WINDOW_MS = 60000; // 1 minute window
const RATE_LIMIT_MAX_REQUESTS = 10; // Max 10 requests per minute

// Rate limiting helper - checks and records action
// Optimized: Removed cleanup loop to prevent mutation timeouts
async function checkRateLimit(
  ctx: MutationCtx,
  identifier: string,
  action: string
): Promise<{ allowed: boolean; remaining: number; resetMs: number }> {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Get all recent actions in the window
  const recentActions = await ctx.db
    .query("rateLimits")
    .withIndex("by_identifier_action", (q) =>
      q.eq("identifier", identifier).eq("action", action)
    )
    .filter((q) => q.gt(q.field("timestamp"), windowStart))
    .collect();

  // Check if rate limited
  if (recentActions.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = Math.min(...recentActions.map((a) => a.timestamp));
    const resetMs = oldestInWindow + RATE_LIMIT_WINDOW_MS - now;
    return {
      allowed: false,
      remaining: 0,
      resetMs: Math.max(0, resetMs),
    };
  }

  // Record this action
  await ctx.db.insert("rateLimits", {
    identifier,
    action,
    timestamp: now,
  });

  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX_REQUESTS - recentActions.length - 1,
    resetMs: RATE_LIMIT_WINDOW_MS,
  };
}

// Server-side WPM calculation (prevents client spoofing)
function calculateServerWPM(
  correctChars: number,
  durationMs: number
): number {
  if (durationMs <= 0) return 0;
  // WPM = (characters / 5) / (minutes)
  const words = correctChars / 5;
  const minutes = durationMs / 60000;
  const wpm = Math.round(words / minutes);
  return Math.min(Math.max(wpm, MIN_WPM), MAX_WPM);
}

// Server-side accuracy calculation
function calculateServerAccuracy(
  correctChars: number,
  totalChars: number
): number {
  if (totalChars <= 0) return 0;
  const accuracy = Math.round((correctChars / totalChars) * 100);
  return Math.min(Math.max(accuracy, MIN_ACCURACY), MAX_ACCURACY);
}

// Server-side Grade Calculation (Modern Precision)
// Matches frontend logic: S/A/B/C/F
function calculateServerGrade(wpm: number, accuracy: number, totalChars: number): "S" | "A" | "B" | "C" | "F" {
  // 1. Non-Participation Rule
  if (totalChars === 0 || wpm === 0) return "F";

  // 2. Weighted Letter Grading
  // S: Acc >= 98 && WPM > 80
  if (wpm > 80 && accuracy >= 98) return "S";
  
  // A: Acc >= 95 && WPM > 60
  if (wpm > 60 && accuracy >= 95) return "A";

  // B: Acc >= 90 && WPM > 40
  if (wpm > 40 && accuracy >= 90) return "B";

  // C: Acc >= 80 OR WPM > 20
  if (wpm > 20 || accuracy >= 80) return "C";

  // F: Everything else
  return "F";
}

// Validate typing result is physically possible
function validateTypingResult(args: {
  startTime: number;
  endTime: number;
  correctChars: number;
  totalChars: number;
}): { valid: boolean; reason?: string } {
  const duration = args.endTime - args.startTime;
  
  // Check duration bounds
  if (duration < MIN_DURATION_MS) {
    return { valid: false, reason: "Duration too short - possible exploit" };
  }
  if (duration > MAX_DURATION_MS) {
    return { valid: false, reason: "Duration exceeds maximum" };
  }
  
  // Check character counts are sane
  if (args.correctChars < 0 || args.totalChars < 0) {
    return { valid: false, reason: "Invalid character counts" };
  }
  if (args.correctChars > args.totalChars) {
    return { valid: false, reason: "Correct chars cannot exceed total" };
  }
  
  // Calculate and validate WPM
  const wpm = calculateServerWPM(args.correctChars, duration);
  if (wpm > MAX_WPM) {
    return { valid: false, reason: `WPM ${wpm} exceeds human limit of ${MAX_WPM}` };
  }
  
  return { valid: true };
}

/**
 * Save a completed typing test result
 * SECURITY: Server calculates WPM/accuracy from raw timing data
 */
export const saveTypingResult = mutation({
  args: {
    // Raw timing data (server calculates WPM from this)
    startTime: v.number(),
    endTime: v.number(),
    // Character counts (server calculates accuracy from this)
    correctChars: v.number(),
    incorrectChars: v.number(),
    totalChars: v.number(),
    // Metadata
    difficulty: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced")
    ),
    wpmTimeline: v.optional(v.array(v.number())),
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
    
    // 1. Get server time immediately to prevent clock drift issues
    const serverNow = Date.now();

    // SECURITY: Rate limiting - prevent bot floods
    const rateCheck = await checkRateLimit(
      ctx,
      identity.subject,
      "typewriter:save"
    );
     if (!rateCheck.allowed) {
      // Don't throw - return graceful error to prevent UI freeze
      // throw new Error(`[RATE_LIMITED]: ...`);
      console.warn(`[RATE_LIMIT] User ${user.username} hit limit. Reset in ${rateCheck.resetMs}ms`);
      // We still throw for now to stop execution, but ideally UI handles this
      throw new Error(
        `[RATE_LIMITED]: Neural cooldown active. Try again in ${Math.ceil(rateCheck.resetMs / 1000)}s`
      );
    }

    // SECURITY: Fix "Time Stop" bug by using Server Time
    // Calculate duration using both clocks and take the safer one
    const clientDuration = args.endTime - args.startTime;
    const serverDuration = serverNow - args.startTime;
    // Use the smaller duration to prevent future-dated exploits or "negative time"
    const validDuration = Math.min(clientDuration, serverDuration);

    // SECURITY: Validate the timing data
    const validation = validateTypingResult({
      startTime: args.startTime,
      endTime: args.endTime, // We still pass original for reference
      correctChars: args.correctChars,
      totalChars: args.totalChars,
    });
    
    // Override validation duration check if we have a mismatch
    if (!validation.valid && validation.reason?.includes("Duration")) {
       // Re-validate with our corrected duration
       if (validDuration < MIN_DURATION_MS) {
          throw new Error(`[NEURAL_DISCREPANCY]: Duration too short (${Math.round(validDuration/1000)}s)`);
       }
       if (validDuration > MAX_DURATION_MS) {
          throw new Error(`[NEURAL_DISCREPANCY]: Duration too long`);
       }
    } else if (!validation.valid) {
      throw new Error(`[NEURAL_DISCREPANCY]: ${validation.reason}`);
    }

    // SECURITY: Server-side calculations
    // Use our safe validDuration instead of raw client args
    const duration = validDuration;
    const wpm = calculateServerWPM(args.correctChars, duration);
    const rawWpm = calculateServerWPM(args.correctChars + args.incorrectChars, duration);
    const accuracy = calculateServerAccuracy(args.correctChars, args.totalChars);

    // Calculate grade for XP penalty logic (True Precision)
    const grade = calculateServerGrade(wpm, accuracy, args.totalChars);

    // Calculate XP server-side (never trust client)
    // XP Penalty: 0 XP for grades lower than C (i.e. F)
    let xpEarned = Math.round(wpm * (accuracy / 100) * 2);

    if (grade === "F") {
      xpEarned = 0;
    }

    // Save the typing result
    const resultId = await ctx.db.insert("typingResults", {
      userId: user._id,
      wpm,
      accuracy,
      rawWpm,
      difficulty: args.difficulty,
      duration,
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
      wpm,
      accuracy,
      xpEarned,
      newTotalXP,
      newLevel,
      leveledUp,
      previousLevel,
    };
  },
});

// Helper to calculate user level from XP (Logarithmic/Quadratic)
const XP_CONSTANT = 100;

function calculateLevelFromXP(totalXP: number): number {
  if (totalXP <= 0) return 1;
  // Formula: Level = SquareRoot(XP / Constant) + 1
  return Math.floor(Math.sqrt(totalXP / XP_CONSTANT)) + 1;
}

// Helper: Get XP needed for a specific level
function getXPForLevel(level: number): number {
  if (level <= 1) return 0;
  // Formula: XP = Constant * (Level - 1)^2
  return XP_CONSTANT * Math.pow(level - 1, 2);
}

// Get XP thresholds for level progress display
export const getXPThresholds = query({
  args: { maxLevel: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const max = args.maxLevel ?? 20;
    const thresholds = [];
    for (let i = 1; i <= max; i++) {
      thresholds.push(getXPForLevel(i));
    }
    return thresholds;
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
    // Default empty stats response
    const emptyStats = {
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

    try {
      const identity = await ctx.auth.getUserIdentity();
      if (!identity) {
        // Not logged in - return empty stats (not an error)
        return emptyStats;
      }

      const user = await ctx.db
        .query("users")
        .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
        .first();

      if (!user) {
        // User not found - return empty stats (not an error)
        return emptyStats;
      }

      let allResults;
      try {
        allResults = await ctx.db
          .query("typingResults")
          .withIndex("by_user", (q) => q.eq("userId", user._id))
          .collect();
      } catch (dbError) {
        console.error("Database query error in getTypingStats:", dbError);
        return emptyStats;
      }

      // Safety check - if no results or invalid data
      if (!allResults || !Array.isArray(allResults)) {
        return emptyStats;
      }

      // Filter out any invalid results (very defensive)
      const validResults = allResults.filter((r) => {
        if (!r) return false;
        if (typeof r.wpm !== "number" || isNaN(r.wpm)) return false;
        if (typeof r.accuracy !== "number" || isNaN(r.accuracy)) return false;
        if (typeof r.totalChars !== "number") return false;
        if (!r.difficulty) return false;
        return true;
      });

      if (validResults.length === 0) {
        return emptyStats;
      }

      // Safe calculations with fallbacks
      const totalTests = validResults.length;
      
      // Avoid division by zero
      const wpmSum = validResults.reduce((sum, r) => sum + (r.wpm ?? 0), 0);
      const averageWpm = totalTests > 0 ? Math.round(wpmSum / totalTests) : 0;
      
      const accSum = validResults.reduce((sum, r) => sum + (r.accuracy ?? 0), 0);
      const averageAccuracy = totalTests > 0 ? Math.round(accSum / totalTests) : 0;
      
      // Safe max calculations
      const wpmValues = validResults.map((r) => r.wpm ?? 0);
      const bestWpm = wpmValues.length > 0 ? Math.max(...wpmValues) : 0;
      
      const accValues = validResults.map((r) => r.accuracy ?? 0);
      const bestAccuracy = accValues.length > 0 ? Math.max(...accValues) : 0;
      
      const totalCharsTyped = validResults.reduce(
        (sum, r) => sum + (r.totalChars ?? 0),
        0
      );

      // Stats by difficulty - with safe calculations
      const byDifficulty: {
        beginner: { count: number; avgWpm: number; bestWpm: number };
        intermediate: { count: number; avgWpm: number; bestWpm: number };
        advanced: { count: number; avgWpm: number; bestWpm: number };
      } = {
        beginner: { count: 0, avgWpm: 0, bestWpm: 0 },
        intermediate: { count: 0, avgWpm: 0, bestWpm: 0 },
        advanced: { count: 0, avgWpm: 0, bestWpm: 0 },
      };

      for (const diff of ["beginner", "intermediate", "advanced"] as const) {
        const filtered = validResults.filter((r) => r.difficulty === diff);
        if (filtered.length > 0) {
          const diffWpmSum = filtered.reduce((sum, r) => sum + (r.wpm ?? 0), 0);
          const diffWpmValues = filtered.map((r) => r.wpm ?? 0);
          byDifficulty[diff] = {
            count: filtered.length,
            avgWpm: Math.round(diffWpmSum / filtered.length),
            bestWpm: diffWpmValues.length > 0 ? Math.max(...diffWpmValues) : 0,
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
      console.error("Unexpected error in getTypingStats:", error);
      // Return default stats instead of throwing - never crash the frontend
      return emptyStats;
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
      // Silent fail for production - no console.log
      return [];
    }
  },
});

// ============================================
// DATA PURGE - Remove impossible/cheated scores
// Usage: npx convex run typewriter:purgeInvalidScores
// ============================================
export const purgeInvalidScores = internalMutation({
  args: {
    dryRun: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const dryRun = args.dryRun ?? true;
    
    const allResults = await ctx.db.query("typingResults").collect();
    
    const invalidResults: Array<{
      id: string;
      wpm: number;
      accuracy: number;
      reason: string;
    }> = [];
    
    for (const result of allResults) {
      const reasons: string[] = [];
      
      // Flag impossible WPM (human limit ~220, allow 250 buffer)
      if (result.wpm > 250) {
        reasons.push(`WPM ${result.wpm} exceeds human limit`);
      }
      
      // Flag impossible accuracy with high WPM
      if (result.accuracy > 100) {
        reasons.push(`Accuracy ${result.accuracy}% exceeds 100`);
      }
      
      // Flag results with impossible timing
      if (result.duration && result.correctChars) {
        const calculatedWpm = calculateServerWPM(result.correctChars, result.duration);
        const discrepancy = Math.abs(calculatedWpm - result.wpm);
        if (discrepancy > 50) {
          reasons.push(`WPM discrepancy: stored=${result.wpm}, calculated=${calculatedWpm}`);
        }
      }
      
      if (reasons.length > 0) {
        invalidResults.push({
          id: result._id,
          wpm: result.wpm,
          accuracy: result.accuracy,
          reason: reasons.join("; "),
        });
        
        if (!dryRun) {
          await ctx.db.delete(result._id);
        }
      }
    }
    
    return {
      mode: dryRun ? "DRY_RUN" : "PURGED",
      totalScanned: allResults.length,
      invalidCount: invalidResults.length,
      invalidResults: invalidResults.slice(0, 50), // Limit output
    };
  },
});
