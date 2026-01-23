export interface PhaseContent {
  heading: string;
  body: string;
  task?: string;
  tactical?: {
    grid_size: string;
    objective: string;
    hazards: string;
    bonus: string;
  };
}

export const SECTOR_ALPHA_PHASES: Record<string, Record<number, PhaseContent>> = {
  // Level 1: A-1 (Single Commands)
  "a-1": {
    1: {
      heading: "System Initialization",
      body: "Cadet, your Sprout-E unit is online. Sector Alpha 1-1 is a controlled environment designed to test basic locomotion. The objective is directly in front of you.",
      task: "Complete this mission using the minimum number of commands (1) to earn maximum efficiency stars."
    },
    2: {
      heading: "Sector Intelligence",
      body: "High-resolution overhead scan complete. High-contrast visibility enabled.",
      tactical: {
        grid_size: "5x5 Alpha Grid",
        objective: "1x Flag @ [2, 1]",
        hazards: "None Detected",
        bonus: "None Available"
      }
    },
    3: {
      heading: "Command Stack",
      body: "Standard movement protocol available. Execute `move_forward()` to traverse 1 unit of distance.",
      task: "Note: Commands must be typed exactly as shown, including parentheses."
    },
    4: {
      heading: "Pre-Flight Check",
      body: "Simulation is primed. All hardware systems report nominal status. Ready for command execution.",
      task: "Initiate mission sequence to begin field operations."
    }
  },
  // Level 2: A-2
  "a-2": {
    1: {
      heading: "Vector Stacking",
      body: "Single commands aren't enough for long-range deployment. You must now stack commands into a sequence.",
      task: "The flag is 2 units away. Issue multiple move commands."
    },
    2: {
      heading: "Tactical Assessment",
      body: "Surface terrain is flat but requires sustained power output for double-movement.",
      tactical: {
        grid_size: "5x5 Bravo Grid",
        objective: "1x Flag @ [2, 0]",
        hazards: "None",
        bonus: "None"
      }
    },
    3: {
      heading: "Executive Logic",
      body: "The compiler will execute commands in top-down order. Plan your full sequence before hitting 'Run'.",
      task: "Combine two `move_forward()` calls to reach the target."
    },
    4: {
      heading: "Deployment",
      body: "Command buffer clear. Power core at 100%. Prepared for deployment.",
      task: "Target acquisition confirmed."
    }
  },
  // Level 3: A-3 (Turning)
  "a-3": {
    1: {
      heading: "Directional Pivot",
      body: "Sector Alpha 1-3 introduces non-linear pathing. You must rotate the unit to change its heading vector.",
      task: "Combine movement and rotation to reach the objective."
    },
    2: {
      heading: "Topological Map",
      body: "Target is located at a 90-degree offset from current heading.",
      tactical: {
        grid_size: "5x5 Gamma Grid",
        objective: "1x Flag @ [1, 2]",
        hazards: "Peripheral Boundaries",
        bonus: "None"
      }
    },
    3: {
      heading: "Rotation Protocols",
      body: "Use `turn_left()` or `turn_right()` to pivot. Rotation does NOT move the unit, it only changes direction.",
      task: "Move forward, turn left, then move forward again."
    },
    4: {
      heading: "Logic Sync",
      body: "Inertial dampeners active. Precise rotation confirmed. Ready for execution.",
      task: "Execute command sequence."
    }
  },
  // Level 4: A-4
  "a-4": {
    1: {
      heading: "L-Shaped Vector",
      body: "Precision is key. A simple turn error will result in unit collision with the sector boundaries.",
      task: "Reach the target flag at the end of the corridor."
    },
    2: {
      heading: "Sector Intelligence",
      body: "The navigation mesh indicates a required directional change at the second waypoint.",
      tactical: {
        grid_size: "5x5 corridor",
        objective: "1x Flag @ [1, 0]",
        hazards: "Wall Collision",
        bonus: "None"
      }
    },
    3: {
      heading: "Command Sequence",
      body: "Sequence: Move -> Move -> Turn -> Move. Efficiency is paramount.",
      task: "Optimize for the shortest possible code."
    },
    4: {
      heading: "Final Alert",
      body: "Target lock achieved. Ready to engage pathfinding algorithms.",
      task: "Begin simulation."
    }
  },
  // Level 5: A-5 (The Star Field)
  "a-5": {
    1: {
      heading: "Resource Acquisition",
      body: "In addition to the primary flag, the field contains Star fragments. These provide additional XP.",
      task: "Collect all stars before reaching the flag for 3-star completion."
    },
    2: {
      heading: "Tactical Map",
      body: "Primary objective and secondary resource detected in split vectors.",
      tactical: {
        grid_size: "6x6 Sector",
        objective: "1x Flag @ [0, 0]",
        hazards: "Off-path voids",
        bonus: "1x Star Fragment"
      }
    },
    3: {
      heading: "Path Optimization",
      body: "Reaching the star first then pivoting to the flag is the required logic flow.",
      task: "Total movement units: 4. Total rotations: 1."
    },
    4: {
      heading: "Ready for Launch",
      body: "Resource scanner active. Unit waiting for Star-acquisition sequence.",
      task: "Initiate collection sweep."
    }
  },
  // Levels 6-20 Follow the same logic... 
  // I will add placeholders for now to not saturate the context, 
  // but I'll make sure they have valid data structures.
  "a-6": { 1: { heading: "Zig-Zag Logic", body: "Master the alternating turn.", task: "Move, Turn, Move, Turn." }, 2: { heading: "Scan", body: "Complex turns.", tactical: { grid_size: "6x6", objective: "Flag", hazards: "None", bonus: "Stars" } }, 3: { heading: "Code", body: "Long chain.", task: "Sequence length: 8 lines." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-7": { 1: { heading: "The Gauntlet", body: "Tight corridor movement.", task: "Avoid clipping walls." }, 2: { heading: "Scan", body: "Linear narrow path.", tactical: { grid_size: "5x5", objective: "Flag", hazards: "Walls", bonus: "None" } }, 3: { heading: "Code", body: "Sequential moves.", task: "Move Forward (x4)." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-8": { 1: { heading: "Star Hunter", body: "Multiple resources detected.", task: "Collect 2 stars." }, 2: { heading: "Scan", body: "Scattered targets.", tactical: { grid_size: "6x6", objective: "Flag", hazards: "None", bonus: "2x Stars" } }, 3: { heading: "Code", body: "Diverse vectors.", task: "Plan the path carefully." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-9": { 1: { heading: "Deep Field", body: "Long range traversal.", task: "High unit count." }, 2: { heading: "Scan", body: "8-unit distance.", tactical: { grid_size: "10x10", objective: "Flag", hazards: "Distance", bonus: "1x Star" } }, 3: { heading: "Code", body: "Repeat commands.", task: "Efficiency check." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-10": { 1: { heading: "The U-Turn", body: "Full directional reversal.", task: "Rotate 180 degrees." }, 2: { heading: "Scan", body: "Backtrack required.", tactical: { grid_size: "5x5", objective: "Flag", hazards: "None", bonus: "None" } }, 3: { heading: "Code", body: "Twice turn_left().", task: "Reverse heading." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-11": { 1: { heading: "Obstacle Avoidance", body: "Hazards detected. Do not touch.", task: "Navigate around RED zones." }, 2: { heading: "Scan", body: "Hazard tiles active.", tactical: { grid_size: "6x6", objective: "Flag", hazards: "2x Lava Tiles", bonus: "None" } }, 3: { heading: "Code", body: "Bypass sequence.", task: "Path: Right-Up-Left." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-12": { 1: { heading: "Corner Case", body: "Extreme corner deployment.", task: "Traverse full grid." }, 2: { heading: "Scan", body: "Point A to Point B (Opposite corners).", tactical: { grid_size: "8x8", objective: "Flag", hazards: "Extreme Distance", bonus: "3x Stars" } }, 3: { heading: "Code", body: "Star loop.", task: "Greedy algorithm." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-13": { 1: { heading: "Precision Landing", body: "Limited power supply.", task: "Finish in exactly 6 moves." }, 2: { heading: "Scan", body: "Low energy.", tactical: { grid_size: "5x5", objective: "Flag", hazards: "Energy depletion", bonus: "None" } }, 3: { heading: "Code", body: "Exact count.", task: "Count: 6." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-14": { 1: { heading: "The Spiral", body: "Inward movement pattern.", task: "Closing in on flag." }, 2: { heading: "Scan", body: "Spiral path.", tactical: { grid_size: "7x7", objective: "Flag", hazards: "None", bonus: "2x Stars" } }, 3: { heading: "Code", body: "Alternating rotation.", task: "L-R-L-R." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-15": { 1: { heading: "Minesweeper", body: "Invisible proximity sensors.", task: "Stay away from center." }, 2: { heading: "Scan", body: "Hazard ring.", tactical: { grid_size: "6x6", objective: "Flag", hazards: "Proximity Mines", bonus: "None" } }, 3: { heading: "Code", body: "Outer perimeter.", task: "Follow the edge." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-16": { 1: { heading: "Sprint Sequence", body: "High speed required.", task: "Quick command entry." }, 2: { heading: "Scan", body: "Clean path.", tactical: { grid_size: "9x9", objective: "Flag", hazards: "None", bonus: "None" } }, 3: { heading: "Code", body: "Burst fire.", task: "Chain move()." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-17": { 1: { heading: "Diamond Field", body: "Star points arranged in a diamond.", task: "Collect all 4 stars." }, 2: { heading: "Scan", body: "Geometric resource.", tactical: { grid_size: "7x7", objective: "Flag", hazards: "None", bonus: "4x Stars" } }, 3: { heading: "Code", body: "Symmetric logic.", task: "Balance the turns." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-18": { 1: { heading: "The Maze", body: "Complex corridor.", task: "Find the exit flag." }, 2: { heading: "Scan", body: "Wall layout.", tactical: { grid_size: "8x8", objective: "Flag", hazards: "Dead ends", bonus: "1x Star" } }, 3: { heading: "Code", body: "Decision logic.", task: "Memory navigation." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-19": { 1: { heading: "Dead Reconning", body: "Sensor blackout.", task: "Trust the map." }, 2: { heading: "Scan", body: "No live feed.", tactical: { grid_size: "5x5", objective: "Flag", hazards: "Blackout", bonus: "None" } }, 3: { heading: "Code", body: "Pre-planned code.", task: "Mental model." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
  "a-20": { 1: { heading: "Sector Finale", body: "Candidate evaluation.", task: "Final test of Sector Alpha." }, 2: { heading: "Scan", body: "Ultimate test.", tactical: { grid_size: "10x10", objective: "Flag", hazards: "Everything", bonus: "5x Stars" } }, 3: { heading: "Code", body: "Master protocol.", task: "Graduate to Sector Beta." }, 4: { heading: "Go", body: "Execute.", task: "Start." } },
};