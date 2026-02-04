/**
 * 🧪 NEURAL OVERLOAD STRESS TEST
 * Security verification for Sproutsly hardening
 * 
 * Run: npx ts-node scripts/stress-test.ts
 * Or: Copy test functions into browser console
 */

// ============================================
// TEST 1: "SPEED DAEMON" - WPM Validation Check
// ============================================
/**
 * This test attempts to submit an impossible score:
 * - 2 second duration
 * - 1000 characters typed
 * - Expected WPM: (1000/5) / (2/60) = 6000 WPM
 * 
 * EXPECTED: Server rejects with "WPM exceeds human limit"
 */
export const speedDaemonTest = {
  name: "Speed Daemon - Impossible WPM",
  payload: {
    startTime: Date.now() - 2000, // 2 seconds ago
    endTime: Date.now(),
    correctChars: 1000,
    incorrectChars: 0,
    totalChars: 1000,
    difficulty: "advanced" as const,
  },
  expectedError: "WPM",
  expectedToFail: true,
};

// ============================================
// TEST 2: "BROKEN STOPWATCH" - Duration Validation
// ============================================
/**
 * This test attempts to submit with <5 second duration:
 * - 1 second duration
 * - 50 characters (10 WPM - valid speed)
 * 
 * EXPECTED: Server rejects with "Duration too short"
 */
export const brokenStopwatchTest = {
  name: "Broken Stopwatch - Duration Too Short",
  payload: {
    startTime: Date.now() - 1000, // 1 second ago
    endTime: Date.now(),
    correctChars: 50,
    incorrectChars: 0,
    totalChars: 50,
    difficulty: "beginner" as const,
  },
  expectedError: "Duration too short",
  expectedToFail: true,
};

// ============================================
// TEST 3: "NEGATIVE NANCY" - Invalid Character Counts
// ============================================
/**
 * This test attempts negative character counts
 * 
 * EXPECTED: Server rejects with "Invalid character counts"
 */
export const negativeNancyTest = {
  name: "Negative Nancy - Invalid Characters",
  payload: {
    startTime: Date.now() - 60000, // 1 minute ago
    endTime: Date.now(),
    correctChars: -100,
    incorrectChars: 10,
    totalChars: -90,
    difficulty: "beginner" as const,
  },
  expectedError: "Invalid",
  expectedToFail: true,
};

// ============================================
// TEST 4: "MATH CHEATER" - Correct > Total
// ============================================
/**
 * This test has more correct chars than total
 * 
 * EXPECTED: Server rejects with "Correct chars cannot exceed total"
 */
export const mathCheaterTest = {
  name: "Math Cheater - Correct > Total",
  payload: {
    startTime: Date.now() - 60000,
    endTime: Date.now(),
    correctChars: 500,
    incorrectChars: 0,
    totalChars: 400, // Less than correct!
    difficulty: "intermediate" as const,
  },
  expectedError: "cannot exceed",
  expectedToFail: true,
};

// ============================================
// TEST 5: "LEGITIMATE USER" - Valid Submission
// ============================================
/**
 * A completely valid submission
 * - 60 second duration
 * - 300 characters (60 WPM - very normal)
 * - 95% accuracy
 * 
 * EXPECTED: Server accepts
 */
export const legitimateUserTest = {
  name: "Legitimate User - Valid Submission",
  payload: {
    startTime: Date.now() - 60000, // 1 minute ago
    endTime: Date.now(),
    correctChars: 285, // 95% of 300
    incorrectChars: 15,
    totalChars: 300,
    difficulty: "intermediate" as const,
  },
  expectedError: null,
  expectedToFail: false,
};

// ============================================
// BROWSER CONSOLE TEST SCRIPT
// ============================================
/**
 * Copy this into browser console when logged in:
 * 
 * ```javascript
 * // Test 1: Speed Daemon (should fail)
 * const speedTest = await window.__CONVEX_STATE__.client.mutation(
 *   window.__CONVEX_STATE__.api.typewriter.saveTypingResult,
 *   {
 *     startTime: Date.now() - 2000,
 *     endTime: Date.now(),
 *     correctChars: 1000,
 *     incorrectChars: 0,
 *     totalChars: 1000,
 *     difficulty: "advanced",
 *   }
 * );
 * console.log("Speed Daemon Result:", speedTest);
 * ```
 */

// ============================================
// VALIDATION MATH REFERENCE
// ============================================
/**
 * WPM Formula: (characters / 5) / (minutes)
 * 
 * Test Cases:
 * | Duration | Chars | WPM    | Valid? |
 * |----------|-------|--------|--------|
 * | 2 sec    | 1000  | 6000   | ❌ NO  |
 * | 1 sec    | 50    | 600    | ❌ NO (too short) |
 * | 60 sec   | 300   | 60     | ✅ YES |
 * | 60 sec   | 1500  | 300    | ✅ YES (at limit) |
 * | 60 sec   | 1600  | 320    | ❌ NO (>300) |
 * | 5 sec    | 25    | 60     | ✅ YES (min duration) |
 */

console.log("🧪 NEURAL OVERLOAD STRESS TEST - Validation Reference Loaded");
console.log("Run individual tests with the Convex client or use the browser console scripts above.");
