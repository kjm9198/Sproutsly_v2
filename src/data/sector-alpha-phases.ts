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
      body: "Cadet, your Sprout-E unit is online. Sector Alpha Uplink is a controlled environment designed to test basic locomotion. The objective is directly in front of you.",
      task: "Complete this mission using the minimum number of commands (1) to earn maximum efficiency stars."
    },
    2: {
      heading: "Sector Intelligence",
      body: "High-resolution overhead scan complete. Neural link established with target coordinator.",
      tactical: {
        grid_size: "3x3 Grid",
        objective: "1x Uplink Core @ [2, 1]",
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
  "a-2": {
    1: {
      heading: "Vector Stacking",
      body: "Single commands aren't enough for long-range deployment. You must now stack commands into a sequence.",
      task: "The Uplink Core is 2 units away. Issue multiple move commands."
    },
    2: {
      heading: "Tactical Assessment",
      body: "Surface terrain is flat but requires sustained power output for double-movement vectors.",
      tactical: {
        grid_size: "5x3 Grid",
        objective: "1x Uplink Core @ [2, 0]",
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
      body: "Command buffer clear. Power core at 100%. Prepared for synchronization.",
      task: "Target acquisition confirmed."
    }
  },
  "a-3": {
    1: {
      heading: "Directional Pivot",
      body: "Sector Alpha 1-3 introduces non-linear pathing. You must rotate the unit to change its heading vector.",
      task: "Combine movement and rotation to reach the objective."
    },
    2: {
      heading: "Topological Map",
      body: "Uplink Core is located at a 90-degree offset from current heading.",
      tactical: {
        grid_size: "3x3 Gamma Grid",
        objective: "1x Uplink Core @ [1, 2]",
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
  "a-4": {
    1: {
      heading: "Linear Trajectory",
      body: "Precision is key. A simple turn error will result in unit collision with the sector boundaries.",
      task: "Reach the target Uplink Core at the end of the corridor."
    },
    2: {
      heading: "Sector Intelligence",
      body: "The navigation mesh indicates a required directional change at the second waypoint.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core @ [1, 0]",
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
  "a-5": {
    1: {
      heading: "Node Acquisition",
      body: "In addition to the primary Core, the field contains Neural Nodes. These are vital for system upgrades.",
      task: "Extract all Neural Nodes before reaching the Core for 3-star completion."
    },
    2: {
      heading: "Tactical Map",
      body: "Primary Core and Neural Node detected in split vectors.",
      tactical: {
        grid_size: "4x4 Grid",
        objective: "1x Uplink Core @ [0, 0]",
        hazards: "Off-path voids",
        bonus: "1x Neural Node"
      }
    },
    3: {
      heading: "Path Optimization",
      body: "Reaching the Node first then pivoting to the Core is the required logic flow.",
      task: "Total movement units: 4. Total rotations: 1."
    },
    4: {
      heading: "Ready for Launch",
      body: "Resource scanner active. Unit waiting for Node-acquisition sequence.",
      task: "Initiate collection sweep."
    }
  },
  "a-6": {
    1: {
      heading: "Zig-Zag Logic",
      body: "Mastering alternating turns is essential for navigating narrow data corridors.",
      task: "Combine multiple turns and moves to stay on path."
    },
    2: {
      heading: "Scan",
      body: "Complex turn requirement detected in the central sector.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "None Detected",
        bonus: "Neural Nodes Available"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Long-chain command buffer active. Ensure your code sequence is efficient.",
      task: "Sequence length: 8-10 lines recommended."
    },
    4: {
      heading: "Go",
      body: "Buffer loaded. Ready to execute the zig-zag bypass.",
      task: "Initiate Sequence."
    }
  },
  "a-7": {
    1: {
      heading: "The Gauntlet",
      body: "Tight corridor movement. Any deviation will cause a collision with the firewall boundaries.",
      task: "Execute a series of precise forward movements."
    },
    2: {
      heading: "Scan",
      body: "Linear narrow path detected. High friction zones on boundaries.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Boundary Walls",
        bonus: "None"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Sequential moves required. No turns are needed for this pathing.",
      task: "Move Forward (x4)."
    },
    4: {
      heading: "Go",
      body: "Corridor clear. Ready for high-speed traversal.",
      task: "Start Transmission."
    }
  },
  "a-8": {
    1: {
      heading: "Node Hunter",
      body: "Multiple Neural Nodes detected. These data points are scattered across the sector.",
      task: "Collect all 2 Neural Nodes before the Uplink."
    },
    2: {
      heading: "Scan",
      body: "Scattered targets identified. Plan the most efficient route.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "None",
        bonus: "2x Neural Nodes"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Diverse vectors required. Use a mix of turns to reach both nodes.",
      task: "Efficiency calculation: 10 moves optimal."
    },
    4: {
      heading: "Go",
      body: "Targeting parameters updated. Ready for extraction.",
      task: "Begin Collection."
    }
  },
  "a-9": {
    1: {
      heading: "Deep Field Traversal",
      body: "Long range deployment. You must traverse the full length of the sector.",
      task: "Maintain heading for maximum distance."
    },
    2: {
      heading: "Scan",
      body: "8-unit distance path detected. Monitoring battery levels.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Traversal Distance",
        bonus: "1x Neural Node"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Repetitive command stacking. Ensure the count is exact.",
      task: "Check optimal move limit: 9."
    },
    4: {
      heading: "Go",
      body: "Path confirmed. Ready for long-range downlink.",
      task: "Execute Drive."
    }
  },
  "a-10": {
    1: {
      heading: "The U-Turn Override",
      body: "Full directional reversal is required. The target is behind your initial heading.",
      task: "Rotate 180 degrees using back-to-back turns."
    },
    2: {
      heading: "Scan",
      body: "Backtrack protocol required due to sector lockout.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "None",
        bonus: "None"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Applying two `turn_left()` or `turn_right()` calls in sequence.",
      task: "Reverse heading vector."
    },
    4: {
      heading: "Go",
      body: "Orientation calibrated. Ready for reversal.",
      task: "Initiate Flip."
    }
  },
  "a-11": {
    1: {
      heading: "Binary Overload",
      body: "Hazards detected. Corrupted sectors will cause immediate system integrity failure if touched.",
      task: "Navigate around the RED hazard zones."
    },
    2: {
      heading: "Scan",
      body: "High-density hazard tiles active in the central corridor.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Binary Corruption (RED)",
        bonus: "None"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Bypass sequence required. Do not attempt direct diagonal crossing.",
      task: "Path: Right-Up-Left recommended."
    },
    4: {
      heading: "Go",
      body: "Firewall stable. Ready for hazard-field navigation.",
      task: "Start Mission."
    }
  },
  "a-12": {
    1: {
      heading: "Encrypted Vectors",
      body: "Extreme corner deployment. You must traverse the full diagonal of the sector grid.",
      task: "Navigate from start to opposite corner."
    },
    2: {
      heading: "Scan",
      body: "Maximum distance traversal required. Monitoring energy flux.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Extreme Distance",
        bonus: "3x Neural Nodes"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Node collection loop active. Ensure all nodes are extracted before uplink.",
      task: "Greedy optimization: collect as you move."
    },
    4: {
      heading: "Go",
      body: "Vector analysis complete. Ready for full-grid sweep.",
      task: "Execute Scan."
    }
  },
  "a-13": {
    1: {
      heading: "Multi-Node Sync",
      body: "Power supply is being limited by the sector firewall. Minimal movement is required.",
      task: "Reach the target Core in exactly the optimal move count."
    },
    2: {
      heading: "Scan",
      body: "Low energy threshold detected. Unit will power down if efficiency is lost.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Energy Depletion",
        bonus: "None"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Exact count required. Do not add redundant commands.",
      task: "Optimal moves: 6."
    },
    4: {
      heading: "Go",
      body: "Logic gates open. Ready for high-efficiency run.",
      task: "Initiate Pulse."
    }
  },
  "a-14": {
    1: {
      heading: "Circuit Saturation",
      body: "Inward movement pattern required. The sector grid is closing in.",
      task: "Spiral inward toward the central target."
    },
    2: {
      heading: "Scan",
      body: "Spiral path detected. Sequential rotations will become more frequent.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Sector Lockout",
        bonus: "2x Neural Nodes"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Alternating rotation sequence: Left-Right-Left-Right.",
      task: "Execute the inward spiral sequence."
    },
    4: {
      heading: "Go",
      body: "Inertia locked. Ready for spiral approach.",
      task: "Begin Descent."
    }
  },
  "a-15": {
    1: {
      heading: "Firewall Leap",
      body: "New hardware upgrade detected. You can now use `jump()` to clear physical barriers.",
      task: "Use jump() to clear the firewall walls and reach the node."
    },
    2: {
      heading: "Scan",
      body: "Physical barriers (BLUE) detected. Standard movement will be blocked.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Firewall Walls (BLUE)",
        bonus: "1x Neural Node"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Protocol `jump()` moves you two spaces forward and over walls.",
      task: "Note: You cannot jump over hazards."
    },
    4: {
      heading: "Go",
      body: "Hydraulics calibrated. Ready for vertical traversal.",
      task: "Initiate Leap."
    }
  },
  "a-16": {
    1: {
      heading: "Vertical Barriers",
      body: "Sector Alpha 1-16 is a high-security gated sector. Direct paths are blocked by multiple wall layers.",
      task: "Use a sequence of jumps to reach the uplink."
    },
    2: {
      heading: "Scan",
      body: "Multi-layered firewall detected. Standard locomotion is inefficient.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Dense Wall Grid",
        bonus: "None"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Burst traversal: chain multiple `jump()` commands to move fast.",
      task: "Efficiency check: Jump saves one command per barrier."
    },
    4: {
      heading: "Go",
      body: "Path sensors active. Ready for barrier bypass.",
      task: "Execute Sprint."
    }
  },
  "a-17": {
    1: {
      heading: "Hybrid Kinetics",
      body: "Combining all active protocols. You must jump over walls and turn around hazards.",
      task: "Collect all data nodes and reach the core target."
    },
    2: {
      heading: "Scan",
      body: "Geometric hazard and wall arrangement identified in the central sector.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Binary Corruption",
        bonus: "4x Neural Nodes"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Symmetric logic: Balance your turns to stay within the movement limit.",
      task: "Use jumps to bypass central walls."
    },
    4: {
      heading: "Go",
      body: "Systems synchronized. Ready for hybrid execution.",
      task: "Start Mission."
    }
  },
  "a-18": {
    1: {
      heading: "Momentum Shift",
      body: "Complex corridor navigation. The path is non-linear and obscured by dead ends.",
      task: "Find the route to the exit Uplink Core."
    },
    2: {
      heading: "Scan",
      body: "Labyrinthine wall layout detected. Internal mapping processor active.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Dead End Flux",
        bonus: "1x Neural Node"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Decision logic required. Trust the tactical overlay to guide your command sequence.",
      task: "Memory navigation: Remember the jump points."
    },
    4: {
      heading: "Go",
      body: "Mapping complete. Ready for labyrinth traversal.",
      task: "Engage Logic."
    }
  },
  "a-19": {
    1: {
      heading: "Core Override",
      body: "The final approach to the Sector Alpha core. All navigation sensors and live feeds are being jammed.",
      task: "Trust the code you have written. Sensor blackout imminent."
    },
    2: {
      heading: "Scan",
      body: "Warning: Low visibility environment. Static interference detected.",
      tactical: {
        grid_size: "5x5 Grid",
        objective: "1x Uplink Core",
        hazards: "Sensor Interference",
        bonus: "None"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Pre-planned sequence. Manual overrides are disabled during execution.",
      task: "Develop a mental model of the grid before running."
    },
    4: {
      heading: "Go",
      body: "Encryption keys verified. Ready for the final override.",
      task: "Lock and Execute."
    }
  },
  "a-20": {
    1: {
      heading: "The Ultimate Exploit",
      body: "Candidate Evaluation Finale. The corruption leader has been localized. You must eliminate the threat to save the network.",
      task: "Secure the Logic Blade, Neutralize the Leader, and Override the Core."
    },
    2: {
      heading: "Scan",
      body: "Ultimate confrontation detected. High-value target located at central node.",
      tactical: {
        grid_size: "6x6 Core",
        objective: "1x Uplink Core",
        hazards: "Apex Corruption",
        bonus: "Mastery Stars"
      }
    },
    3: {
      heading: "Code Protocol",
      body: "Protocol `fight()` enabled. Requires the achromatic Logic Blade to execute.",
      task: "Final Mastery: Sequence move, jump, and fight commands."
    },
    4: {
      heading: "Go",
      body: "Cadet, this is the final step. Graduation to Sector Beta depends on this success.",
      task: "TERMINATE CORRUPTION."
    }
  },
};