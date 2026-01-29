import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getCurrentAuthUser } from "./auth";

/**
 * Reports a failed mission attempt.
 * Handles life deduction and cooldown triggering.
 */
export const reportFailure = mutation({
  handler: async (ctx) => {
    const user = await getCurrentAuthUser(ctx);
    
    // 1. Check Pro/Admin Status
    const isPro = user.subscription?.status === "active" || user.role === "admin";
    // For development and testing of the game loop, we will still decrement lives 
    // but we could bypass the cooldown later if needed.
    
    // 2. Initialize gameState if missing
    const currentState = user.gameState || { lives: 3, cooldownExpiresAt: undefined };
    
    // 3. Logic: If already in cooldown, deny execution (though frontend should block too)
    if (currentState.cooldownExpiresAt && Date.now() < currentState.cooldownExpiresAt) {
      return {
        success: false,
        lives: 0,
        cooldownExpiresAt: currentState.cooldownExpiresAt,
        message: "System Overloaded. Cooldown active."
      };
    }

    // 4. Decrement Lives
    let newLives = (currentState.lives ?? 3) - 1;
    let newCooldown = undefined;

    if (newLives <= 0) {
      newLives = 0;
      // Set 15 minute cooldown
      newCooldown = Date.now() + (15 * 60 * 1000); 
    }

    // 5. Update DB
    await ctx.db.patch(user._id, {
      gameState: {
        lives: newLives,
        cooldownExpiresAt: newCooldown
      }
    });

    return {
      success: true,
      lives: newLives,
      cooldownExpiresAt: newCooldown,
      isGameOver: newLives === 0
    };
  }
});

/**
 * Checks system integrity and restores lives if cooldown has passed.
 */
export const checkIntegrity = mutation({
  handler: async (ctx) => {
    const user = await getCurrentAuthUser(ctx);
    const currentState = user.gameState;

    if (!currentState) {
       // Initialize if fresh user
       await ctx.db.patch(user._id, { gameState: { lives: 3 } });
       return { lives: 3, cooldownExpiresAt: undefined };
    }

    // Check if cooldown expired
    if (currentState.cooldownExpiresAt && Date.now() > currentState.cooldownExpiresAt) {
      // Restore lives
      await ctx.db.patch(user._id, {
        gameState: {
          lives: 3,
          cooldownExpiresAt: undefined
        }
      });
      return { lives: 3, cooldownExpiresAt: undefined, restored: true };
    }

    return currentState;
  }
});

/**
 * Force restores systems to full integrity.
 * Used when joining a level to ensure the player starts fresh.
 */
export const restoreIntegrity = mutation({
  handler: async (ctx) => {
    const user = await getCurrentAuthUser(ctx);
    await ctx.db.patch(user._id, {
      gameState: {
        lives: 3,
        cooldownExpiresAt: undefined
      }
    });
    return { success: true, lives: 3 };
  }
});
