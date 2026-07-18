import { query, mutation, internalMutation } from "./_generated/server";
import { v } from "convex/values";
import { getCurrentAuthUser } from "./auth";
import { validateSuperAdmin, requireSystemLock } from "./securityUtils";

// Type for interface language
type InterfaceLanguage = "en" | "vi" | "pl";

// Helper to get localized text
function getLocalizedText(
  text: { en: string; vi: string; pl: string },
  lang: InterfaceLanguage
): string {
  return text[lang] || text.en;
}

// ============================================
// User Queries & Mutations
// ============================================

export const getCurrentUser = query({
  args: {},
  async handler(ctx) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    return user;
  },
});

// Auto-sync user from Clerk to Convex
// Call this when user signs in to ensure they exist in DB
export const syncCurrentUser = mutation({
  args: {},
  async handler(ctx) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    // Check if user already exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (existingUser) {
      // Update display name if changed
      if (existingUser.displayName !== identity.name) {
        await ctx.db.patch(existingUser._id, {
          displayName: identity.name || existingUser.displayName,
        });
      }
      return existingUser;
    }

    // Create new user from Clerk identity
    const email = identity.email || "";
    const username = identity.nickname || email.split("@")[0] || "user";
    const displayName = identity.name || username;

    // Check if this email should be admin
    const isAdmin = email === "kgm9197@gmail.com";

    const userId = await ctx.db.insert("users", {
      clerkId: identity.subject,
      email: email,
      username: username,
      displayName: displayName,
      role: isAdmin ? "admin" : "student",
      avatar: identity.pictureUrl,
      createdAt: Date.now(),
      ageTrack: "senior",
      interfaceLanguage: "en",
      subscription: {
        status: "none",
      },
      progress: {
        currentLevel: 1,
        totalXP: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastActiveDate: new Date().toISOString().split('T')[0],
      },
      achievements: [],
      dojoClasses: [],
    });

    return await ctx.db.get(userId);
  },
});

export const createOrUpdateUser = internalMutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    username: v.string(),
    displayName: v.string(),
    role: v.union(v.literal("student"), v.literal("admin")),
    avatar: v.optional(v.string()),
    ageTrack: v.optional(v.union(v.literal("junior"), v.literal("senior"))),
  },
  async handler(ctx, args) {
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (existingUser) {
      await ctx.db.patch(existingUser._id, {
        displayName: args.displayName,
        avatar: args.avatar,
      });
      return existingUser._id;
    }

    return await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      username: args.username,
      displayName: args.displayName,
      role: args.role,
      avatar: args.avatar,
      createdAt: Date.now(),
      ageTrack: args.ageTrack || "junior",
      interfaceLanguage: "en",
      subscription: {
        status: "none",
      },
      progress: {
        currentLevel: 1,
        totalXP: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastActiveDate: new Date().toISOString().split('T')[0],
      },
      achievements: [],
      dojoClasses: [],
    });
  },
});

export const updateInterfaceLanguage = mutation({
  args: {
    language: v.union(v.literal("en"), v.literal("vi"), v.literal("pl")),
  },
  async handler(ctx, args) {
    // SECURITY: Derive userId from auth token, never trust client
    const user = await getCurrentAuthUser(ctx);
    
    await ctx.db.patch(user._id, {
      interfaceLanguage: args.language,
    });
  },
});

// ============================================
// AI Usage Limits (Daily Quota)
// ============================================

const AI_DAILY_LIMIT = 3;

export const checkAndIncrementAiUsage = mutation({
  args: {
    route: v.optional(v.string()),
  },
  async handler(ctx, args) {
    const user = await getCurrentAuthUser(ctx);
    const date = new Date().toISOString().split("T")[0];

    const existing = await ctx.db
      .query("aiUsage")
      .withIndex("by_clerkId_date", (q) =>
        q.eq("clerkId", user.clerkId).eq("date", date)
      )
      .first();

    if (!existing) {
      await ctx.db.insert("aiUsage", {
        clerkId: user.clerkId,
        date,
        count: 1,
        lastUsedAt: Date.now(),
        route: args.route,
      });

      return {
        allowed: true,
        remaining: AI_DAILY_LIMIT - 1,
        limit: AI_DAILY_LIMIT,
      };
    }

    if (existing.count >= AI_DAILY_LIMIT) {
      return {
        allowed: false,
        remaining: 0,
        limit: AI_DAILY_LIMIT,
      };
    }

    const newCount = existing.count + 1;
    await ctx.db.patch(existing._id, {
      count: newCount,
      lastUsedAt: Date.now(),
      route: args.route,
    });

    return {
      allowed: true,
      remaining: Math.max(AI_DAILY_LIMIT - newCount, 0),
      limit: AI_DAILY_LIMIT,
    };
  },
});

// ============================================
// Levels Queries
// ============================================

export const getLevels = query({
  args: {
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const levels = await ctx.db
      .query("levels")
      .withIndex("by_order")
      .collect();

    return levels.map(level => ({
      ...level,
      name: getLocalizedText(level.name, lang),
      description: getLocalizedText(level.description, lang),
    }));
  },
});

export const getLevel = query({
  args: {
    levelId: v.id("levels"),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const level = await ctx.db.get(args.levelId);
    if (!level) return null;

    return {
      ...level,
      name: getLocalizedText(level.name, lang),
      description: getLocalizedText(level.description, lang),
    };
  },
});

// ============================================
// Classes Queries
// ============================================

export const getClasses = query({
  args: {
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const classes = await ctx.db
      .query("classes")
      .withIndex("by_order")
      .collect();

    return classes.map(cls => ({
      ...cls,
      name: getLocalizedText(cls.name, lang),
      description: getLocalizedText(cls.description, lang),
    }));
  },
});

export const getClassesByLevel = query({
  args: {
    levelCode: v.string(),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const classes = await ctx.db
      .query("classes")
      .withIndex("by_level_code", (q) => q.eq("levelCode", args.levelCode))
      .collect();

    return classes
      .sort((a, b) => a.order - b.order)
      .map(cls => ({
        ...cls,
        name: getLocalizedText(cls.name, lang),
        description: getLocalizedText(cls.description, lang),
      }));
  },
});

export const getClass = query({
  args: {
    classId: v.id("classes"),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const cls = await ctx.db.get(args.classId);
    if (!cls) return null;

    return {
      ...cls,
      name: getLocalizedText(cls.name, lang),
      description: getLocalizedText(cls.description, lang),
    };
  },
});

// ============================================
// Lessons Queries
// ============================================

export const getLessonsByClass = query({
  args: {
    classId: v.id("classes"),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    // Legacy function - filter manually since index was removed
    const allLessons = await ctx.db
      .query("lessons")
      .collect();
    
    const lessons = allLessons.filter(l => l.classId === args.classId);

    return lessons
      .sort((a, b) => a.order - b.order)
      .map(lesson => ({
        ...lesson,
        title: getLocalizedText(lesson.title, lang),
        description: getLocalizedText(lesson.description, lang),
        content: lesson.content ? lesson.content[lang] || lesson.content.en : undefined,
        codeExamples: lesson.codeExamples?.map(ex => ({
          code: ex.code,
          language: ex.language,
          explanation: getLocalizedText(ex.explanation, lang),
        })),
        questions: lesson.questions?.map(q => ({
          ...q,
          question: getLocalizedText(q.question, lang),
          options: q.options?.map(opt => getLocalizedText(opt, lang)),
          explanation: q.explanation ? getLocalizedText(q.explanation, lang) : undefined,
        })),
      }));
  },
});

export const getLesson = query({
  args: {
    lessonId: v.id("lessons"),
    language: v.optional(v.union(v.literal("en"), v.literal("vi"), v.literal("pl"))),
  },
  async handler(ctx, args) {
    const lang = args.language || "en";
    const lesson = await ctx.db.get(args.lessonId);
    if (!lesson) return null;

    return {
      ...lesson,
      title: getLocalizedText(lesson.title, lang),
      description: getLocalizedText(lesson.description, lang),
      content: lesson.content ? lesson.content[lang] || lesson.content.en : undefined,
      codeExamples: lesson.codeExamples?.map(ex => ({
        code: ex.code,
        language: ex.language,
        explanation: getLocalizedText(ex.explanation, lang),
      })),
      questions: lesson.questions?.map(q => ({
        ...q,
        question: getLocalizedText(q.question, lang),
        options: q.options?.map(opt => getLocalizedText(opt, lang)),
        explanation: q.explanation ? getLocalizedText(q.explanation, lang) : undefined,
      })),
    };
  },
});

// Get Python Challenge by ID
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
// Progress Queries & Mutations
// ============================================

export const getUserClassProgress = query({
  args: {},
  async handler(ctx) {
    const user = await getCurrentAuthUser(ctx);
    return await ctx.db
      .query("classProgress")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
  },
});

export const getUserLessonProgressForClass = query({
  args: {
    classId: v.id("classes"),
  },
  async handler(ctx, args) {
    const user = await getCurrentAuthUser(ctx);
    // Legacy function - filter manually since by_user_class index was removed from lessonProgress
    const allProgress = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
    
    return allProgress.filter(p => p.classId === args.classId);
  },
});

export const initializeUserProgress = mutation({
  args: {
    classId: v.id("classes"),
  },
  async handler(ctx, args) {
    // SECURITY: Derive userId from auth token
    const currentUser = await getCurrentAuthUser(ctx);
    const userId = currentUser._id;

    const existingProgress = await ctx.db
      .query("classProgress")
      .withIndex("by_user_class", (q) => 
        q.eq("userId", userId).eq("classId", args.classId)
      )
      .first();

    if (existingProgress) return existingProgress._id;

    const cls = await ctx.db.get(args.classId);
    if (!cls) throw new Error("Class not found");

    return await ctx.db.insert("classProgress", {
      userId: userId,
      classId: args.classId,
      status: "available",
      lessonsCompleted: 0,
      totalLessons: cls.totalLessons,
      bestQuizScore: 0,
      quizAttempts: 0,
      starsEarned: 0,
      xpEarned: 0,
    });
  },
});

export const completeLesson = mutation({
  args: {
    lessonId: v.id("lessons"),
    score: v.optional(v.number()),
    timeSpentSeconds: v.number(),
  },
  async handler(ctx, args) {
    // SECURITY: Derive userId from auth token, never trust client
    const currentUser = await getCurrentAuthUser(ctx);
    const userId = currentUser._id;
    
    const lesson = await ctx.db.get(args.lessonId);
    if (!lesson) throw new Error("Lesson not found");

    // Get or create lesson progress
    const lessonProgress = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) => 
        q.eq("userId", userId).eq("lessonId", args.lessonId)
      )
      .first();

    // XP Cap: If replayed (already completed), 0 XP
    const xpEarned = (lessonProgress && lessonProgress.status === "completed") 
      ? 0 
      : lesson.xpReward;

    if (lessonProgress) {
      await ctx.db.patch(lessonProgress._id, {
        status: "completed",
        score: args.score, // Update score if better? Ideally yes, but keeping simple for now
        attempts: lessonProgress.attempts + 1,
        // Only add XP if not capped (though 0 + 0 is safe)
        xpEarned: lessonProgress.xpEarned + (lessonProgress.status !== "completed" ? xpEarned : 0),
        timeSpentSeconds: lessonProgress.timeSpentSeconds + args.timeSpentSeconds,
        completedAt: Date.now(),
      });
    } else {
      await ctx.db.insert("lessonProgress", {
        userId: userId,
        lessonId: args.lessonId,
        classId: lesson.classId, // Optional, may be undefined for new lessons
        courseId: lesson.courseId, // Optional, for new lessons
        status: "completed",
        score: args.score,
        attempts: 1,
        xpEarned,
        timeSpentSeconds: args.timeSpentSeconds,
        startedAt: Date.now(),
        completedAt: Date.now(),
      });
    }

    // Update user's total XP and streak
    const user = await ctx.db.get(userId);
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      
      let newStreak = user.progress.currentStreak;
      if (user.progress.lastActiveDate === yesterday) {
        newStreak += 1;
      } else if (user.progress.lastActiveDate !== today) {
        newStreak = 1;
      }

      await ctx.db.patch(userId, {
        progress: {
          ...user.progress,
          totalXP: user.progress.totalXP + xpEarned,
          currentStreak: newStreak,
          longestStreak: Math.max(user.progress.longestStreak, newStreak),
          lastActiveDate: today,
        },
      });
    }

    // Update class progress (legacy) - only if lesson has classId
    if (lesson.classId) {
      const classProgress = await ctx.db
        .query("classProgress")
        .withIndex("by_user_class", (q) => 
          q.eq("userId", userId).eq("classId", lesson.classId!)
        )
        .first();

      if (classProgress) {
        // Get all lesson progress for this class by filtering
        const allUserProgress = await ctx.db
          .query("lessonProgress")
          .withIndex("by_user", (q) => q.eq("userId", userId))
          .collect();
        
        const lessonsInClass = allUserProgress.filter(
          p => p.classId === lesson.classId && p.status === "completed"
        );

        const lessonsCompleted = lessonsInClass.length;
        const isCompleted = lessonsCompleted >= classProgress.totalLessons;

        // Calculate stars from quiz scores
        const quizScores = lessonsInClass
          .filter(lp => lp.score !== undefined)
          .map(lp => lp.score as number);
        const avgScore = quizScores.length > 0 
          ? quizScores.reduce((a, b) => a + b, 0) / quizScores.length 
          : 0;
        const stars = avgScore >= 95 ? 3 : avgScore >= 80 ? 2 : avgScore >= 60 ? 1 : 0;

        await ctx.db.patch(classProgress._id, {
          lessonsCompleted,
          status: isCompleted ? "completed" : "in_progress",
          starsEarned: stars,
          bestQuizScore: Math.max(classProgress.bestQuizScore, args.score || 0),
          xpEarned: classProgress.xpEarned + xpEarned,
          completedAt: isCompleted ? Date.now() : undefined,
        });
      }
    }

    return { xpEarned };
  },
});

export const getUserStats = query({
  args: {},
  async handler(ctx) {
    const user = await getCurrentAuthUser(ctx);

    const classProgressList = await ctx.db
      .query("classProgress")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const completedClasses = classProgressList.filter(cp => cp.status === "completed").length;
    const totalLessonsCompleted = classProgressList.reduce((acc, cp) => acc + cp.lessonsCompleted, 0);
    const totalStars = classProgressList.reduce((acc, cp) => acc + cp.starsEarned, 0);

    return {
      totalXP: user.progress.totalXP,
      currentStreak: user.progress.currentStreak,
      longestStreak: user.progress.longestStreak,
      currentLevel: user.progress.currentLevel,
      completedClasses,
      totalLessonsCompleted,
      totalStars,
      interfaceLanguage: user.interfaceLanguage,
    };
  },
});

// ============================================
// Database Seeding
// ============================================

export const seedDatabase = mutation({
  args: {},
  async handler(ctx) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    // Check if already seeded
    const existingLevels = await ctx.db.query("levels").first();
    if (existingLevels) {
      return { message: "Database already seeded" };
    }

    // Seed difficulty levels
    const levels = [
      {
        code: "beginner",
        name: {
          en: "Beginner",
          vi: "Người mới bắt đầu",
          pl: "Początkujący",
        },
        description: {
          en: "Start your coding journey with fundamentals",
          vi: "Bắt đầu hành trình lập trình với những kiến thức cơ bản",
          pl: "Rozpocznij swoją przygodę z programowaniem od podstaw",
        },
        order: 1,
        color: "emerald",
        icon: "🌱",
        requiredXP: 0,
      },
      {
        code: "intermediate",
        name: {
          en: "Intermediate",
          vi: "Trung cấp",
          pl: "Średniozaawansowany",
        },
        description: {
          en: "Build upon basics with more complex concepts",
          vi: "Xây dựng dựa trên nền tảng với các khái niệm phức tạp hơn",
          pl: "Rozwijaj podstawy z bardziej złożonymi koncepcjami",
        },
        order: 2,
        color: "blue",
        icon: "🌿",
        requiredXP: 5000,
      },
      {
        code: "advanced",
        name: {
          en: "Advanced",
          vi: "Nâng cao",
          pl: "Zaawansowany",
        },
        description: {
          en: "Master advanced programming techniques",
          vi: "Thành thạo các kỹ thuật lập trình nâng cao",
          pl: "Opanuj zaawansowane techniki programowania",
        },
        order: 3,
        color: "purple",
        icon: "🌳",
        requiredXP: 15000,
      },
      {
        code: "expert",
        name: {
          en: "Expert",
          vi: "Chuyên gia",
          pl: "Ekspert",
        },
        description: {
          en: "Tackle real-world projects and challenges",
          vi: "Giải quyết các dự án và thử thách thực tế",
          pl: "Podejmij prawdziwe projekty i wyzwania",
        },
        order: 4,
        color: "amber",
        icon: "🏆",
        requiredXP: 30000,
      },
    ];

    for (const level of levels) {
      await ctx.db.insert("levels", level);
    }

    return { message: "Database seeded successfully" };
  },
});

// ============================================
// Dojo Classes
// ============================================

export const createDojoClass = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    icon: v.string(),
    color: v.string(),
    maxStudents: v.number(),
  },
  async handler(ctx, args) {
    const teacher = await getCurrentAuthUser(ctx);
    if (args.name.length > 100 || args.description.length > 1_000) {
      throw new Error("Class details are too long");
    }
    if (args.maxStudents < 1 || args.maxStudents > 100) {
      throw new Error("Class size must be between 1 and 100");
    }

    // Generate unique code
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    const dojoClassId = await ctx.db.insert("dojoClasses", {
      name: args.name,
      description: args.description,
      code,
      teacherId: teacher._id,
      icon: args.icon,
      color: args.color,
      isActive: true,
      maxStudents: args.maxStudents,
      createdAt: Date.now(),
    });

    // Add teacher as member
    await ctx.db.insert("dojoClassMembers", {
      dojoClassId,
      userId: teacher._id,
      role: "teacher",
      points: 0,
      joinedAt: Date.now(),
    });

    return { dojoClassId, code };
  },
});

export const joinDojoClass = mutation({
  args: {
    code: v.string(),
  },
  async handler(ctx, args) {
    // SECURITY: Derive userId from auth token
    const currentUser = await getCurrentAuthUser(ctx);
    const userId = currentUser._id;

    const dojoClass = await ctx.db
      .query("dojoClasses")
      .withIndex("by_code", (q) => q.eq("code", args.code.toUpperCase()))
      .first();

    if (!dojoClass) {
      throw new Error("Class not found");
    }

    if (!dojoClass.isActive) {
      throw new Error("Class is not accepting new students");
    }

    // Check if already a member
    const existingMember = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_class_user", (q) => 
        q.eq("dojoClassId", dojoClass._id).eq("userId", userId)
      )
      .first();

    if (existingMember) {
      throw new Error("Already a member of this class");
    }

    // Check max students
    const members = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_class", (q) => q.eq("dojoClassId", dojoClass._id))
      .collect();

    if (members.length >= dojoClass.maxStudents) {
      throw new Error("Class is full");
    }

    await ctx.db.insert("dojoClassMembers", {
      dojoClassId: dojoClass._id,
      userId: userId,
      role: "student",
      points: 0,
      joinedAt: Date.now(),
    });

    // Update user's dojoClasses array
    const user = await ctx.db.get(userId);
    if (user) {
      await ctx.db.patch(userId, {
        dojoClasses: [...user.dojoClasses, dojoClass._id],
      });
    }

    return { success: true, className: dojoClass.name };
  },
});

export const getDojoClass = query({
  args: {
    dojoClassId: v.id("dojoClasses"),
  },
  async handler(ctx, args) {
    const user = await getCurrentAuthUser(ctx);
    const membership = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_class_user", (q) =>
        q.eq("dojoClassId", args.dojoClassId).eq("userId", user._id)
      )
      .first();
    if (!membership) throw new Error("Not authorized to view this class");
    return await ctx.db.get(args.dojoClassId);
  },
});

export const getDojoClassByCode = query({
  args: {
    code: v.string(),
  },
  async handler(ctx, args) {
    await getCurrentAuthUser(ctx);
    const dojoClass = await ctx.db
      .query("dojoClasses")
      .withIndex("by_code", (q) => q.eq("code", args.code.toUpperCase()))
      .first();
    if (!dojoClass) return null;
    return {
      _id: dojoClass._id,
      name: dojoClass.name,
      description: dojoClass.description,
      icon: dojoClass.icon,
      color: dojoClass.color,
      isActive: dojoClass.isActive,
      maxStudents: dojoClass.maxStudents,
    };
  },
});

export const getDojoClassMembers = query({
  args: {
    dojoClassId: v.id("dojoClasses"),
  },
  async handler(ctx, args) {
    const currentUser = await getCurrentAuthUser(ctx);
    const membership = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_class_user", (q) =>
        q.eq("dojoClassId", args.dojoClassId).eq("userId", currentUser._id)
      )
      .first();
    if (!membership) throw new Error("Not authorized to view class members");

    const members = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_class", (q) => q.eq("dojoClassId", args.dojoClassId))
      .collect();

    // Get user details for each member
    const membersWithDetails = await Promise.all(
      members.map(async (member) => {
        const user = await ctx.db.get(member.userId);
        return {
          ...member,
          user: user ? {
            displayName: user.displayName,
            username: user.username,
            avatar: user.avatar,
          } : null,
        };
      })
    );

    return membersWithDetails;
  },
});

export const getUserDojoClasses = query({
  args: {},
  async handler(ctx) {
    const user = await getCurrentAuthUser(ctx);
    const memberships = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const classes = await Promise.all(
      memberships.map(async (membership) => {
        const dojoClass = await ctx.db.get(membership.dojoClassId);
        return {
          ...dojoClass,
          role: membership.role,
          points: membership.points,
        };
      })
    );

    return classes.filter(Boolean);
  },
});

export const awardPoints = mutation({
  args: {
    dojoClassId: v.id("dojoClasses"),
    studentId: v.id("users"),
    points: v.number(),
    reason: v.string(),
  },
  async handler(ctx, args) {
    // SECURITY: Derive teacherId from auth token
    const currentUser = await getCurrentAuthUser(ctx);
    const teacherId = currentUser._id;

    // Verify teacher is actually a teacher of this class
    const teacherMembership = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_class_user", (q) => 
        q.eq("dojoClassId", args.dojoClassId).eq("userId", teacherId)
      )
      .first();

    if (!teacherMembership || teacherMembership.role !== "teacher") {
      throw new Error("Not authorized to award points");
    }

    // SECURITY: Validate points bounds (prevent abuse)
    if (args.points < -100 || args.points > 100) {
      throw new Error("Points must be between -100 and 100");
    }

    // Update student's points in this class
    const studentMembership = await ctx.db
      .query("dojoClassMembers")
      .withIndex("by_class_user", (q) => 
        q.eq("dojoClassId", args.dojoClassId).eq("userId", args.studentId)
      )
      .first();

    if (!studentMembership) {
      throw new Error("Student not found in class");
    }

    await ctx.db.patch(studentMembership._id, {
      points: studentMembership.points + args.points,
    });

    // Record the award
    await ctx.db.insert("pointAwards", {
      dojoClassId: args.dojoClassId,
      studentId: args.studentId,
      teacherId: teacherId,
      points: args.points,
      reason: args.reason,
      awardedAt: Date.now(),
    });

    return { success: true };
  },
});

// ============================================
// Game Access Management (Admin Only)
// ============================================

// Get all users with their game access (for admin panel)
export const adminGetUsersWithGameAccess = query({
  args: {},
  async handler(ctx) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    // Check if current user is admin
    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!currentUser || currentUser.role !== "admin") {
      return [];
    }

    // Get all users
    const users = await ctx.db.query("users").collect();

    // Get all game access entries
    const allGameAccess = await ctx.db.query("gameAccess").collect();

    // Map users with their game access
    return users.map((user) => {
      const userAccess = allGameAccess.filter(
        (access) => access.userId === user._id
      );
      return {
        _id: user._id,
        email: user.email,
        displayName: user.displayName,
        username: user.username,
        role: user.role,
        ageTrack: user.ageTrack,
        createdAt: user.createdAt,
        progress: user.progress,
        gameAccess: userAccess,
      };
    });
  },
});

// Get game access for a specific user
export const getUserGameAccess = query({
  args: {
    userId: v.optional(v.id("users")),
    gameId: v.optional(v.string()),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    // Get current user
    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!currentUser) return [];

    // If userId is provided and current user is admin, get that user's access
    // Otherwise get current user's access
    const targetUserId = 
      args.userId && currentUser.role === "admin" 
        ? args.userId 
        : currentUser._id;

    let accessQuery = ctx.db
      .query("gameAccess")
      .withIndex("by_user", (q) => q.eq("userId", targetUserId));

    const accessList = await accessQuery.collect();

    // Filter by gameId if provided
    if (args.gameId) {
      return accessList.filter((access) => access.gameId === args.gameId);
    }

    return accessList;
  },
});

// Check if user has access to a specific game/unit
export const checkGameAccess = query({
  args: {
    gameId: v.string(),
    unitIndex: v.number(),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return { hasAccess: false, isAdmin: false };

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!currentUser) return { hasAccess: false, isAdmin: false };

    // Admins always have access
    if (currentUser.role === "admin") {
      return { hasAccess: true, isAdmin: true };
    }

    // Check for specific unit access
    const specificAccess = await ctx.db
      .query("gameAccess")
      .withIndex("by_user_game_unit", (q) => 
        q.eq("userId", currentUser._id)
          .eq("gameId", args.gameId)
          .eq("unitIndex", args.unitIndex)
      )
      .first();

    if (specificAccess) {
      // Check if expired
      if (specificAccess.expiresAt && specificAccess.expiresAt < Date.now()) {
        return { hasAccess: false, isAdmin: false };
      }
      return { hasAccess: true, isAdmin: false };
    }

    // Check for "all units" access (unitIndex -1)
    const allUnitsAccess = await ctx.db
      .query("gameAccess")
      .withIndex("by_user_game_unit", (q) => 
        q.eq("userId", currentUser._id)
          .eq("gameId", args.gameId)
          .eq("unitIndex", -1)
      )
      .first();

    if (allUnitsAccess) {
      if (allUnitsAccess.expiresAt && allUnitsAccess.expiresAt < Date.now()) {
        return { hasAccess: false, isAdmin: false };
      }
      return { hasAccess: true, isAdmin: false };
    }

    return { hasAccess: false, isAdmin: false };
  },
});

// Grant game access to a user (Admin only)
export const adminGrantGameAccess = mutation({
  args: {
    userId: v.id("users"),
    gameId: v.string(),
    unitIndex: v.number(), // -1 for all units
    expiresAt: v.optional(v.number()),
    reason: v.optional(v.string()),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!currentUser || currentUser.role !== "admin") {
      throw new Error("Not authorized - admin only");
    }

    // Check if access already exists
    const existingAccess = await ctx.db
      .query("gameAccess")
      .withIndex("by_user_game_unit", (q) => 
        q.eq("userId", args.userId)
          .eq("gameId", args.gameId)
          .eq("unitIndex", args.unitIndex)
      )
      .first();

    if (existingAccess) {
      // Update existing access
      await ctx.db.patch(existingAccess._id, {
        grantedBy: currentUser._id,
        grantedAt: Date.now(),
        expiresAt: args.expiresAt,
        reason: args.reason,
      });
      return existingAccess._id;
    }

    // Create new access
    return await ctx.db.insert("gameAccess", {
      userId: args.userId,
      gameId: args.gameId,
      unitIndex: args.unitIndex,
      grantedBy: currentUser._id,
      grantedAt: Date.now(),
      expiresAt: args.expiresAt,
      reason: args.reason,
    });
  },
});

// Revoke game access from a user (Admin only)
export const adminRevokeGameAccess = mutation({
  args: {
    userId: v.id("users"),
    gameId: v.string(),
    unitIndex: v.number(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!currentUser || currentUser.role !== "admin") {
      throw new Error("Not authorized - admin only");
    }

    const existingAccess = await ctx.db
      .query("gameAccess")
      .withIndex("by_user_game_unit", (q) => 
        q.eq("userId", args.userId)
          .eq("gameId", args.gameId)
          .eq("unitIndex", args.unitIndex)
      )
      .first();

    if (existingAccess) {
      await ctx.db.delete(existingAccess._id);
      return { success: true };
    }

    return { success: false, message: "Access not found" };
  },
});

// Bulk grant game access (Admin only) - grant all units at once
export const adminGrantAllGameAccess = mutation({
  args: {
    userId: v.id("users"),
    gameId: v.string(),
    expiresAt: v.optional(v.number()),
    reason: v.optional(v.string()),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!currentUser || currentUser.role !== "admin") {
      throw new Error("Not authorized - admin only");
    }

    // Grant access with unitIndex -1 (all units)
    const existingAccess = await ctx.db
      .query("gameAccess")
      .withIndex("by_user_game_unit", (q) => 
        q.eq("userId", args.userId)
          .eq("gameId", args.gameId)
          .eq("unitIndex", -1)
      )
      .first();

    if (existingAccess) {
      await ctx.db.patch(existingAccess._id, {
        grantedBy: currentUser._id,
        grantedAt: Date.now(),
        expiresAt: args.expiresAt,
        reason: args.reason,
      });
      return existingAccess._id;
    }

    return await ctx.db.insert("gameAccess", {
      userId: args.userId,
      gameId: args.gameId,
      unitIndex: -1,
      grantedBy: currentUser._id,
      grantedAt: Date.now(),
      expiresAt: args.expiresAt,
      reason: args.reason,
    });
  },
});

// Revoke all game access for a user (Admin only)
export const adminRevokeAllGameAccess = mutation({
  args: {
    userId: v.id("users"),
    gameId: v.string(),
  },
  async handler(ctx, args) {
    // 🛡️ IRON VAULT: Triple-lock verification
    requireSystemLock();
    await validateSuperAdmin(ctx);
    
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const currentUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!currentUser || currentUser.role !== "admin") {
      throw new Error("Not authorized - admin only");
    }

    // Get all access entries for this user and game
    const accessEntries = await ctx.db
      .query("gameAccess")
      .withIndex("by_user_game", (q) => 
        q.eq("userId", args.userId).eq("gameId", args.gameId)
      )
      .collect();

    // Delete all of them
    for (const entry of accessEntries) {
      await ctx.db.delete(entry._id);
    }

    return { success: true, deletedCount: accessEntries.length };
  },
});

// ============================================
// Game Level Progress
// ============================================

// Get all game progress for a user
export const getUserGameProgress = query({
  args: {
    gameId: v.string(),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) return [];

    return await ctx.db
      .query("gameLevelProgress")
      .withIndex("by_user_game", (q) => 
        q.eq("userId", user._id).eq("gameId", args.gameId)
      )
      .collect();
  },
});

// Save game level completion
export const saveGameLevelProgress = mutation({
  args: {
    gameId: v.string(),
    levelId: v.string(),
    stars: v.number(),
    moves: v.optional(v.number()),
    isOptimal: v.boolean(),
    xpEarned: v.number(),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) throw new Error("User not found");

    const now = Date.now();

    // Check for existing progress
    const existing = await ctx.db
      .query("gameLevelProgress")
      .withIndex("by_user_game_level", (q) => 
        q.eq("userId", user._id).eq("gameId", args.gameId).eq("levelId", args.levelId)
      )
      .first();

    let additionalXP = args.xpEarned;
    let newStarsEarned = args.stars;

    if (existing) {
      // Only add XP if this is better performance OR first completion
      // Don't give double XP for replaying levels
      const improvedStars = args.stars > existing.bestStars;
      const improvedMoves = args.moves !== undefined && 
        (existing.bestMoves === undefined || args.moves < existing.bestMoves);
      
      // Calculate additional XP based on improvement
      if (improvedStars || improvedMoves) {
        // Give bonus XP for improvement (25% of base)
        additionalXP = Math.floor(args.xpEarned * 0.25);
      } else {
        // No additional XP for replay without improvement
        additionalXP = 0;
      }

      // Update with best stats
      await ctx.db.patch(existing._id, {
        completed: true,
        stars: args.stars,
        moves: args.moves,
        isOptimal: args.isOptimal || existing.isOptimal,
        xpEarned: existing.xpEarned + additionalXP,
        bestMoves: args.moves !== undefined 
          ? (existing.bestMoves !== undefined ? Math.min(existing.bestMoves, args.moves) : args.moves)
          : existing.bestMoves,
        bestStars: Math.max(existing.bestStars, args.stars),
        attempts: existing.attempts + 1,
        lastAttemptAt: now,
      });

      newStarsEarned = Math.max(0, args.stars - existing.bestStars);
    } else {
      // First time completing this level
      await ctx.db.insert("gameLevelProgress", {
        userId: user._id,
        gameId: args.gameId,
        levelId: args.levelId,
        completed: true,
        stars: args.stars,
        moves: args.moves,
        isOptimal: args.isOptimal,
        xpEarned: args.xpEarned,
        bestMoves: args.moves,
        bestStars: args.stars,
        attempts: 1,
        completedAt: now,
        lastAttemptAt: now,
      });
    }

    // Update user's total XP
    if (additionalXP > 0) {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      
      let newStreak = user.progress.currentStreak;
      if (user.progress.lastActiveDate === yesterday) {
        newStreak += 1;
      } else if (user.progress.lastActiveDate !== today) {
        newStreak = 1;
      }

      // Calculate new level based on XP thresholds
      const newTotalXP = user.progress.totalXP + additionalXP;
      const newLevel = calculateLevel(newTotalXP);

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
    }

    // Check and award achievements
    await checkAndAwardAchievements(ctx, user._id, args.gameId);

    return { 
      success: true, 
      xpAdded: additionalXP,
      newStarsEarned,
    };
  },
});

// Helper to calculate user level from XP
function calculateLevel(totalXP: number): number {
  // Level thresholds: each level requires more XP
  // Level 1: 0 XP, Level 2: 100 XP, Level 3: 300 XP, Level 4: 600 XP, etc.
  const thresholds = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500, 6600, 7800, 9100, 10500];
  let level = 1;
  for (let i = 0; i < thresholds.length; i++) {
    if (totalXP >= thresholds[i]) {
      level = i + 1;
    }
  }
  return level;
}

// Achievement definitions
const ACHIEVEMENTS = [
  { id: "first-star", name: "First Star", description: "Earn your first star", condition: (stars: number) => stars >= 1 },
  { id: "10-stars", name: "Star Collector", description: "Collect 10 stars", condition: (stars: number) => stars >= 10 },
  { id: "25-stars", name: "Star Master", description: "Collect 25 stars", condition: (stars: number) => stars >= 25 },
  { id: "50-stars", name: "Star Legend", description: "Collect 50 stars", condition: (stars: number) => stars >= 50 },
  { id: "100-stars", name: "Star Champion", description: "Collect 100 stars", condition: (stars: number) => stars >= 100 },
  { id: "first-level", name: "First Steps", description: "Complete your first level", condition: (levels: number) => levels >= 1 },
  { id: "5-levels", name: "Getting Started", description: "Complete 5 levels", condition: (levels: number) => levels >= 5 },
  { id: "10-levels", name: "On a Roll", description: "Complete 10 levels", condition: (levels: number) => levels >= 10 },
  { id: "25-levels", name: "Level Master", description: "Complete 25 levels", condition: (levels: number) => levels >= 25 },
  { id: "first-optimal", name: "Efficiency Expert", description: "Complete a level with optimal moves", condition: (optimal: number) => optimal >= 1 },
  { id: "5-optimal", name: "Optimization Pro", description: "Complete 5 levels with optimal moves", condition: (optimal: number) => optimal >= 5 },
  { id: "first-perfect", name: "Perfect Score", description: "Get 3 stars with optimal moves", condition: (perfect: number) => perfect >= 1 },
];

// Check and award achievements
async function checkAndAwardAchievements(
  ctx: any, 
  userId: any, 
  gameId: string
) {
  // Get all user's game progress
  const allProgress = await ctx.db
    .query("gameLevelProgress")
    .withIndex("by_user_game", (q: any) => 
      q.eq("userId", userId).eq("gameId", gameId)
    )
    .collect();

  // Calculate stats
  const totalStars = allProgress.reduce((sum: number, p: any) => sum + p.bestStars, 0);
  const completedLevels = allProgress.filter((p: any) => p.completed).length;
  const optimalLevels = allProgress.filter((p: any) => p.isOptimal).length;
  const perfectLevels = allProgress.filter((p: any) => p.bestStars === 3 && p.isOptimal).length;

  // Get existing achievements
  const existingAchievements = await ctx.db
    .query("userAchievements")
    .withIndex("by_user", (q: any) => q.eq("userId", userId))
    .collect();

  const existingIds = new Set(existingAchievements.map((a: any) => a.achievementId));

  // Check star achievements
  const starAchievements = ["first-star", "10-stars", "25-stars", "50-stars", "100-stars"];
  for (const achId of starAchievements) {
    if (!existingIds.has(achId)) {
      const achievement = ACHIEVEMENTS.find(a => a.id === achId);
      if (achievement && achievement.condition(totalStars)) {
        await ctx.db.insert("userAchievements", {
          userId,
          achievementId: achId,
          unlockedAt: Date.now(),
          metadata: { value: totalStars },
        });
      }
    }
  }

  // Check level achievements
  const levelAchievements = ["first-level", "5-levels", "10-levels", "25-levels"];
  for (const achId of levelAchievements) {
    if (!existingIds.has(achId)) {
      const achievement = ACHIEVEMENTS.find(a => a.id === achId);
      if (achievement && achievement.condition(completedLevels)) {
        await ctx.db.insert("userAchievements", {
          userId,
          achievementId: achId,
          unlockedAt: Date.now(),
          metadata: { value: completedLevels },
        });
      }
    }
  }

  // Check optimal achievements
  const optimalAchievements = ["first-optimal", "5-optimal"];
  for (const achId of optimalAchievements) {
    if (!existingIds.has(achId)) {
      const achievement = ACHIEVEMENTS.find(a => a.id === achId);
      if (achievement && achievement.condition(optimalLevels)) {
        await ctx.db.insert("userAchievements", {
          userId,
          achievementId: achId,
          unlockedAt: Date.now(),
          metadata: { value: optimalLevels },
        });
      }
    }
  }

  // Check perfect achievement
  if (!existingIds.has("first-perfect")) {
    const achievement = ACHIEVEMENTS.find(a => a.id === "first-perfect");
    if (achievement && achievement.condition(perfectLevels)) {
      await ctx.db.insert("userAchievements", {
        userId,
        achievementId: "first-perfect",
        unlockedAt: Date.now(),
        metadata: { value: perfectLevels },
      });
    }
  }
}

// Get user achievements
export const getUserAchievements = query({
  args: {},
  async handler(ctx) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) return [];

    return await ctx.db
      .query("userAchievements")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
  },
});

// Get user's total game stats (for profile/achievements page)
export const getUserGameStats = query({
  args: {
    gameId: v.optional(v.string()),
  },
  async handler(ctx, args) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) return null;

    // Get all game progress
    let allProgress;
    if (args.gameId) {
      allProgress = await ctx.db
        .query("gameLevelProgress")
        .withIndex("by_user_game", (q) => 
          q.eq("userId", user._id).eq("gameId", args.gameId!)
        )
        .collect();
    } else {
      allProgress = await ctx.db
        .query("gameLevelProgress")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .collect();
    }

    // Get achievements
    const achievements = await ctx.db
      .query("userAchievements")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    // Calculate stats
    const totalStars = allProgress.reduce((sum, p) => sum + p.bestStars, 0);
    const completedLevels = allProgress.filter(p => p.completed).length;
    const optimalLevels = allProgress.filter(p => p.isOptimal).length;
    const perfectLevels = allProgress.filter(p => p.bestStars === 3 && p.isOptimal).length;
    const totalGameXP = allProgress.reduce((sum, p) => sum + p.xpEarned, 0);
    const totalAttempts = allProgress.reduce((sum, p) => sum + p.attempts, 0);

    // Calculate average score (stars as percentage)
    const avgScore = completedLevels > 0 
      ? Math.round((totalStars / (completedLevels * 3)) * 100) 
      : 0;

    // Calculate total time (rough estimate based on attempts)
    const estimatedMinutes = totalAttempts * 2; // ~2 min per attempt

    // Achievement display info (without functions - Convex can't serialize functions)
    const achievementInfo = ACHIEVEMENTS.map(a => ({
      id: a.id,
      name: a.name,
      description: a.description,
    }));

    return {
      user: {
        displayName: user.displayName,
        username: user.username,
        avatar: user.avatar,
        createdAt: user.createdAt,
        progress: user.progress,
      },
      stats: {
        totalStars,
        completedLevels,
        optimalLevels,
        perfectLevels,
        totalGameXP,
        totalAttempts,
        avgScore,
        estimatedMinutes,
      },
      achievements: achievements.map(a => ({
        achievementId: a.achievementId,
        unlockedAt: a.unlockedAt,
      })),
      allAchievements: achievementInfo,
    };
  },
});

// Get list of completed game levels
export const getGameProgression = query({
  args: {},
  async handler(ctx) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) return [];

    return await ctx.db
      .query("gameLevelProgress")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
  },
});

// ============================================
// Leaderboard
// ============================================

export const getLeaderboard = query({
  args: {
    limit: v.optional(v.number()),
  },
  async handler(ctx, args) {
    const limit = args.limit || 10;
    
    // Get all users with their progress
    const users = await ctx.db.query("users").collect();
    
    // Sort by total XP descending
    const sortedUsers = users
      .filter(user => user.progress && user.progress.totalXP > 0)
      .sort((a, b) => (b.progress?.totalXP || 0) - (a.progress?.totalXP || 0))
      .slice(0, limit);
    
    // Calculate level from XP
    const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
    
    // Return leaderboard data
    return sortedUsers.map((user, index) => ({
      rank: index + 1,
      userId: user._id,
      displayName: user.displayName || user.username,
      username: user.username,
      avatar: user.avatar,
      totalXP: user.progress?.totalXP || 0,
      level: calculateLevel(user.progress?.totalXP || 0),
      streak: user.progress?.currentStreak || 0,
    }));
  },
});

// ============================================
// Sidebar Live Telemetry
// ============================================

/**
 * Get sidebar statistics for real-time progress tracking
 * Returns aggregated stats for LOGIC, SYNTAX, SPEED/LOOPS
 */
export const getSidebarStats = query({
  args: {},
  async handler(ctx) {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return {
        logic: 0,      // Mission Hub completion
        syntax: 0,     // Game Hub levels cleared
        speed: 0,      // Typewriter WPM or optimal completion
        rank: "#-",
        streak: 0,
        neuralSync: 0,
      };
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
      .first();

    if (!user) {
      return {
        logic: 0,
        syntax: 0,
        speed: 0,
        rank: "#-",
        streak: 0,
        neuralSync: 0,
      };
    }

    // Get all game progress for Game Hub
    const gameProgress = await ctx.db
      .query("gameLevelProgress")
      .withIndex("by_user_game", (q) => 
        q.eq("userId", user._id).eq("gameId", "basic-movement")
      )
      .collect();

    // Get mission progress (lesson progress for Python curriculum)
    const missionProgress = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    // Calculate stats
    const completedGameLevels = gameProgress.filter(p => p.completed).length;
    const totalGameLevels = 20; // Sector A (10) + Sector B (10)
    const optimalLevels = gameProgress.filter(p => p.isOptimal).length;
    
    const completedMissions = missionProgress.filter(p => p.status === "completed").length;
    const totalMissions = 30; // Estimate based on curriculum

    // LOGIC: Mission Hub progress (0-100%)
    const logic = totalMissions > 0 
      ? Math.min(100, Math.round((completedMissions / totalMissions) * 100))
      : 0;

    // SYNTAX: Game Hub completion rate (0-100%)
    const syntax = totalGameLevels > 0 
      ? Math.min(100, Math.round((completedGameLevels / totalGameLevels) * 100))
      : 0;

    // SPEED/LOOPS: Optimal solution rate (0-100%)
    const speed = completedGameLevels > 0
      ? Math.min(100, Math.round((optimalLevels / completedGameLevels) * 100))
      : 0;

    // Neural Sync: Average of all three metrics
    const neuralSync = Math.round((logic + syntax + speed) / 3);

    // Get global rank
    const allUsers = await ctx.db.query("users").collect();
    const sortedUsers = allUsers
      .filter(u => u.progress && u.progress.totalXP > 0)
      .sort((a, b) => (b.progress?.totalXP || 0) - (a.progress?.totalXP || 0));
    
    const userRank = sortedUsers.findIndex(u => u._id === user._id);
    const rank = userRank >= 0 ? `#${userRank + 1}` : "#-";

    return {
      logic,
      syntax,
      speed,
      rank,
      streak: user.progress?.currentStreak || 0,
      neuralSync,
    };
  },
});
