import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// ============================================
// Sproutly - CS/IT Learning Platform
// 
// Age Tracks: Junior (10-13) / Senior (14-18)
// Subscription: Monthly unlocks ALL courses
// Python Game Editor: Grid-based robot challenges
// 
// Star thresholds: 60% = 1⭐, 80% = 2⭐⭐, 95% = 3⭐⭐⭐
// ============================================

export default defineSchema({
  // ============================================
  // Users
  // ============================================
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    username: v.string(),
    displayName: v.string(),
    role: v.union(v.literal("student"), v.literal("moderator"), v.literal("admin")),
    avatar: v.optional(v.string()),
    createdAt: v.number(),
    
    // Age track preference (affects course recommendations & UI theme)
    ageTrack: v.union(v.literal("junior"), v.literal("senior")),
    // junior = 10-13 years (colorful, gamified)
    // senior = 14-18 years (professional, career-focused)
    
    // Interface language preference
    interfaceLanguage: v.union(v.literal("en"), v.literal("vi"), v.literal("pl")),
    
    // 🛡️ ADMIN COMMAND CENTER - Moderation Fields
    isBanned: v.optional(v.boolean()),           // Account banned
    banReason: v.optional(v.string()),           // Why banned
    banTimestamp: v.optional(v.number()),        // When banned
    bannedBy: v.optional(v.id("users")),         // Admin who banned
    isStealth: v.optional(v.boolean()),          // Hidden from leaderboards
    
    // Subscription status (Stripe integration)
    subscription: v.object({
      status: v.union(
        v.literal("none"),        // Never subscribed
        v.literal("active"),      // Currently subscribed
        v.literal("canceled"),    // Canceled but still active until period end
        v.literal("expired"),     // Subscription ended
        v.literal("past_due")     // Payment failed
      ),
      stripeCustomerId: v.optional(v.string()),
      stripeSubscriptionId: v.optional(v.string()),
      currentPeriodEnd: v.optional(v.number()), // Unix timestamp
      cancelAtPeriodEnd: v.optional(v.boolean()),
    }),
    
    // Admin override - takes priority over subscription
    adminOverride: v.optional(v.object({
      hasAccess: v.boolean(),     // true = granted, false = revoked
      grantedBy: v.id("users"),   // Admin who made the change
      reason: v.string(),         // "Scholarship", "Beta tester", etc.
      grantedAt: v.number(),
      expiresAt: v.optional(v.number()), // Optional expiry
    })),
    
    // Learning progress
    progress: v.object({
      currentLevel: v.number(),
      totalXP: v.number(),
      currentStreak: v.number(),
      longestStreak: v.number(),
      lastActiveDate: v.string(),
    }),
    
    achievements: v.array(v.string()),

    // Game System Integrity (Lives & Cooldowns)
    gameState: v.optional(v.object({
      lives: v.number(),              // 0-3
      cooldownExpiresAt: v.optional(v.number()), // Unix timestamp
    })),
    
    // DEPRECATED: Dojo classes (hidden, kept for future use)
    dojoClasses: v.array(v.id("dojoClasses")),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_email", ["email"]),

  // ============================================
  // Courses (organized by age track)
  // ============================================
  courses: defineTable({
    // Age track (for organization/filtering, NOT access control)
    ageTrack: v.union(v.literal("junior"), v.literal("senior")),
    
    // Multilingual content
    name: v.object({
      en: v.string(),
      vi: v.string(),
      pl: v.string(),
    }),
    description: v.object({
      en: v.string(),
      vi: v.string(),
      pl: v.string(),
    }),
    
    icon: v.string(),
    color: v.string(), // Tailwind color
    order: v.number(), // Display order within track
    
    // Course metadata
    difficulty: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced")
    ),
    estimatedHours: v.number(),
    totalLessons: v.number(),
    
    // Concepts taught
    concepts: v.array(v.string()), // ["variables", "loops", "functions"]
    
    // Prerequisites (other course IDs)
    prerequisites: v.array(v.id("courses")),
    
    isPublished: v.boolean(),
  })
    .index("by_ageTrack", ["ageTrack"])
    .index("by_order", ["ageTrack", "order"]),

  // ============================================
  // Lessons (within courses)
  // ============================================
  lessons: defineTable({
    // New field - required for new lessons
    courseId: v.optional(v.id("courses")), // Optional during migration
    // DEPRECATED: Old field kept for migration
    classId: v.optional(v.id("classes")),
    
    title: v.object({
      en: v.string(),
      vi: v.string(),
      pl: v.string(),
    }),
    description: v.object({
      en: v.string(),
      vi: v.string(),
      pl: v.string(),
    }),
    
    type: v.union(
      v.literal("theory"),
      v.literal("python_challenge"), // Grid robot game!
      v.literal("quiz"),
      v.literal("project"),
      v.literal("block_puzzle"), // Drag-and-drop code block arrangement
      // DEPRECATED: Old types kept for migration
      v.literal("exercise"),
      v.literal("code_along")
    ),
    
    order: v.number(),
    estimatedMinutes: v.number(),
    xpReward: v.number(),
    
    // Demo/Free lesson - accessible without subscription
    isFree: v.optional(v.boolean()),
    
    // For theory lessons
    content: v.optional(v.object({
      en: v.string(),
      vi: v.string(),
      pl: v.string(),
    })),
    
    // DEPRECATED: Old field kept for migration
    codeExamples: v.optional(v.array(v.object({
      code: v.string(),
      language: v.string(),
      explanation: v.object({
        en: v.string(),
        vi: v.string(),
        pl: v.string(),
      }),
    }))),
    
    // For python_challenge lessons - reference to challenge
    challengeId: v.optional(v.id("pythonChallenges")),
    
    // For quiz lessons
    questions: v.optional(v.array(v.object({
      id: v.string(),
      type: v.union(
        v.literal("multiple_choice"),
        v.literal("fill_blank"),
        v.literal("code_completion"),
        v.literal("true_false")
      ),
      question: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
      codeSnippet: v.optional(v.string()),
      options: v.optional(v.array(v.object({
        en: v.string(),
        vi: v.string(),
        pl: v.string(),
      }))),
      correctAnswer: v.string(),
      explanation: v.optional(v.object({
        en: v.string(),
        vi: v.string(),
        pl: v.string(),
      })),
      points: v.number(),
    }))),
    
    // For block_puzzle lessons - code block arrangement questions
    blockPuzzleQuestions: v.optional(v.array(v.object({
      id: v.string(),
      title: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
      instruction: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
      blocks: v.array(v.object({
        id: v.string(),
        code: v.string(),
        correctOrder: v.number(),
      })),
      explanation: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
      points: v.number(),
    }))),
  })
    .index("by_course", ["courseId"])
    .index("by_course_order", ["courseId", "order"]),

  // ============================================
  // Python Challenges (Grid Robot Game)
  // ============================================
  pythonChallenges: defineTable({
    // Challenge info
    title: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
    description: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
    
    // Concepts being taught
    concepts: v.array(v.string()), // ["variables", "print", "if_else", "for_loop"]
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    
    // Grid configuration
    grid: v.object({
      width: v.number(),  // 5-10 typically
      height: v.number(), // 5-10 typically
      robotStart: v.object({ x: v.number(), y: v.number() }),
      robotDirection: v.union(
        v.literal("up"),
        v.literal("down"),
        v.literal("left"),
        v.literal("right")
      ),
      goals: v.array(v.object({
        x: v.number(),
        y: v.number(),
        type: v.union(v.literal("star"), v.literal("gem"), v.literal("flag")),
      })),
      obstacles: v.array(v.object({
        x: v.number(),
        y: v.number(),
        type: v.union(v.literal("wall"), v.literal("water"), v.literal("fire")),
      })),
      collectibles: v.optional(v.array(v.object({
        x: v.number(),
        y: v.number(),
        type: v.string(), // "coin", "key", etc.
      }))),
    }),
    
    // Step-by-step challenge structure
    steps: v.array(v.object({
      order: v.number(),
      instruction: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
      // What code is expected (for validation)
      expectedPattern: v.string(), // Regex pattern or exact match
      // Hints if stuck
      hints: v.array(v.object({ en: v.string(), vi: v.string(), pl: v.string() })),
      // Code template (what's already written)
      starterCode: v.optional(v.string()),
    })),
    
    // Full solution (for reference/validation)
    solution: v.string(),
    
    // Available commands for this challenge
    availableCommands: v.array(v.string()),
    // ["robot.move_forward()", "robot.turn_left()", "robot.turn_right()", "robot.pick_up()"]
    
    // Success criteria
    successConditions: v.object({
      reachGoal: v.boolean(),
      collectAll: v.optional(v.boolean()),
      maxSteps: v.optional(v.number()),
      maxLines: v.optional(v.number()),
    }),
    
    xpReward: v.number(),
  }),

  // ============================================
  // User Progress - Course Level
  // ============================================
  courseProgress: defineTable({
    userId: v.id("users"),
    courseId: v.id("courses"),
    
    status: v.union(
      v.literal("not_started"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    
    lessonsCompleted: v.number(),
    totalLessons: v.number(),
    
    xpEarned: v.number(),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
  })
    .index("by_user", ["userId"])
    .index("by_user_course", ["userId", "courseId"]),

  // ============================================
  // User Progress - Lesson Level
  // ============================================
  lessonProgress: defineTable({
    userId: v.id("users"),
    lessonId: v.id("lessons"),
    courseId: v.optional(v.id("courses")), // Optional during migration
    // DEPRECATED: Old field kept for migration
    classId: v.optional(v.id("classes")),
    
    status: v.union(
      v.literal("not_started"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    
    // For quizzes
    score: v.optional(v.number()),
    attempts: v.number(),
    
    // For python challenges
    challengeStepsCompleted: v.optional(v.number()),
    challengeCode: v.optional(v.string()), // User's latest code
    
    xpEarned: v.number(),
    timeSpentSeconds: v.number(),
    
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
  })
    .index("by_user", ["userId"])
    .index("by_user_lesson", ["userId", "lessonId"])
    .index("by_user_course", ["userId", "courseId"]),

  // ============================================
  // Subscription Events (Audit Log)
  // ============================================
  subscriptionEvents: defineTable({
    userId: v.id("users"),
    eventType: v.union(
      v.literal("subscription_created"),
      v.literal("subscription_updated"),
      v.literal("subscription_canceled"),
      v.literal("subscription_expired"),
      v.literal("payment_succeeded"),
      v.literal("payment_failed"),
      v.literal("admin_grant"),
      v.literal("admin_revoke")
    ),
    stripeEventId: v.optional(v.string()),
    adminId: v.optional(v.id("users")),
    details: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_stripeEvent", ["stripeEventId"]),

  // ============================================
  // DEPRECATED: Dojo Classes (Hidden for now)
  // Kept in schema for future use
  // ============================================
  dojoClasses: defineTable({
    name: v.string(),
    description: v.string(),
    code: v.string(),
    teacherId: v.id("users"),
    icon: v.string(),
    color: v.string(),
    isActive: v.boolean(),
    maxStudents: v.number(),
    createdAt: v.number(),
  })
    .index("by_code", ["code"])
    .index("by_teacher", ["teacherId"]),

  dojoClassMembers: defineTable({
    dojoClassId: v.id("dojoClasses"),
    userId: v.id("users"),
    role: v.union(v.literal("student"), v.literal("teacher")),
    points: v.number(),
    joinedAt: v.number(),
  })
    .index("by_class", ["dojoClassId"])
    .index("by_user", ["userId"])
    .index("by_class_user", ["dojoClassId", "userId"]),

  pointAwards: defineTable({
    dojoClassId: v.id("dojoClasses"),
    studentId: v.id("users"),
    teacherId: v.id("users"),
    points: v.number(),
    reason: v.string(),
    awardedAt: v.number(),
  })
    .index("by_class", ["dojoClassId"])
    .index("by_student", ["studentId"]),

  // ============================================
  // Game/Class Access Permissions
  // Admins can grant specific game/unit access to users
  // ============================================
  gameAccess: defineTable({
    userId: v.id("users"),
    // Game identifier (e.g., "code-playground", "quiz-master", etc.)
    gameId: v.string(),
    // Unit/category within the game (e.g., 0, 1, 2 for different units)
    // Use -1 for "all units" access
    unitIndex: v.number(),
    // Who granted the access
    grantedBy: v.id("users"),
    grantedAt: v.number(),
    // Optional expiry
    expiresAt: v.optional(v.number()),
    // Reason for granting
    reason: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_user_game", ["userId", "gameId"])
    .index("by_user_game_unit", ["userId", "gameId", "unitIndex"]),

  // ============================================
  // DEPRECATED: Old structure (kept for migration)
  // ============================================
  levels: defineTable({
    code: v.string(),
    name: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
    description: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
    order: v.number(),
    color: v.string(),
    icon: v.string(),
    requiredXP: v.number(),
  })
    .index("by_order", ["order"])
    .index("by_code", ["code"]),

  classes: defineTable({
    levelId: v.id("levels"),
    levelCode: v.string(),
    name: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
    description: v.object({ en: v.string(), vi: v.string(), pl: v.string() }),
    icon: v.string(),
    order: v.number(),
    totalLessons: v.number(),
    estimatedMinutes: v.number(),
    xpReward: v.number(),
    requiredClassId: v.optional(v.id("classes")),
    requiredStars: v.number(),
  })
    .index("by_level", ["levelId"])
    .index("by_level_code", ["levelCode"])
    .index("by_order", ["order"]),

  classProgress: defineTable({
    userId: v.id("users"),
    classId: v.id("classes"),
    status: v.union(
      v.literal("locked"),
      v.literal("available"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    lessonsCompleted: v.number(),
    totalLessons: v.number(),
    bestQuizScore: v.number(),
    quizAttempts: v.number(),
    starsEarned: v.number(),
    xpEarned: v.number(),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
  })
    .index("by_user", ["userId"])
    .index("by_user_class", ["userId", "classId"]),

  // ============================================
  // Game Level Progress (Code Playground)
  // Persists completed levels, stars, XP for users
  // ============================================
  gameLevelProgress: defineTable({
    userId: v.id("users"),
    gameId: v.string(), // e.g., "code-playground"
    levelId: v.string(), // e.g., "level-1-1"
    
    completed: v.boolean(),
    stars: v.number(), // 0-3 stars
    moves: v.optional(v.number()), // Number of moves used
    isOptimal: v.boolean(), // Whether they achieved optimal solution
    xpEarned: v.number(), // Total XP earned for this level
    
    bestMoves: v.optional(v.number()), // Best (lowest) moves achieved
    bestStars: v.number(), // Best stars achieved
    attempts: v.number(), // Number of attempts
    
    completedAt: v.number(),
    lastAttemptAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_game", ["userId", "gameId"])
    .index("by_user_game_level", ["userId", "gameId", "levelId"]),

  // ============================================
  // User Achievements
  // Tracks unlocked achievements for badges
  // ============================================
  userAchievements: defineTable({
    userId: v.id("users"),
    achievementId: v.string(), // e.g., "first-star", "10-stars", "speed-demon"
    unlockedAt: v.number(),
    metadata: v.optional(v.object({
      value: v.optional(v.number()), // e.g., number of stars when unlocked
      levelId: v.optional(v.string()), // level where it was unlocked
    })),
  })
    .index("by_user", ["userId"])
    .index("by_user_achievement", ["userId", "achievementId"]),

  // ============================================
  // AI Usage Tracking (Daily Quota)
  // ============================================
  aiUsage: defineTable({
    clerkId: v.string(),
    date: v.string(), // YYYY-MM-DD (UTC)
    count: v.number(),
    lastUsedAt: v.number(),
    route: v.optional(v.string()),
  })
    .index("by_clerkId_date", ["clerkId", "date"]),

  // ============================================
  // Typewriter - Python Typing Practice Results
  // Tracks WPM, accuracy, and progress for typing trainer
  // ============================================
  typingResults: defineTable({
    userId: v.id("users"),
    
    // Core metrics
    wpm: v.number(),                    // Words per minute
    accuracy: v.number(),               // Percentage (0-100)
    rawWpm: v.number(),                 // WPM without accuracy adjustment
    
    // Session info
    difficulty: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced")
    ),
    duration: v.number(),               // Seconds (30s default)
    
    // Detailed stats
    correctChars: v.number(),
    incorrectChars: v.number(),
    totalChars: v.number(),
    
    // Timeline data for progress graph (WPM at each second)
    wpmTimeline: v.optional(v.array(v.number())),
    
    completedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_difficulty", ["userId", "difficulty"])
    .index("by_completedAt", ["completedAt"]),

  // ============================================
  // Rate Limiting - Bot Flood Prevention
  // ============================================
  rateLimits: defineTable({
    identifier: v.string(),           // userId or IP address
    action: v.string(),               // e.g., "typewriter:save", "game:submit"
    timestamp: v.number(),            // When the action occurred
  })
    .index("by_identifier_action", ["identifier", "action"])
    .index("by_timestamp", ["timestamp"]),
});
