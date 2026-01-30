import { MISSION_REGISTRY } from "@/lib/mission-registry";

export interface MissionIntel {
  id: string;
  trackId: 'python' | 'sql';
  visualLogic?: {
    nodes: Array<{ id: string; label: string; type?: string; position: { x: number; y: number } }>;
    edges: Array<{ id: string; source: string; target: string; animated?: boolean; style?: Record<string, string>; label?: string }>;
  };
  liveDemo?: {
    type: "chart" | "console" | "value" | "playground-box" | "playground-painter" | "playground-backpack" | "playground-tuple" | "playground-sql";
    initialData: unknown;
  };
  // Link to the content registry
  registryId?: string;
}

export const FRIENDLY_MISSIONS: MissionIntel[] = [
  // --- MODULE 1: IGNITION ---
  {
    id: "py-01-01",
    registryId: "py-01-01",
    trackId: 'python',
    visualLogic: {
      nodes: [
        { id: 'raw-data', label: '"Sprout-E"', type: 'string', position: { x: 50, y: 150 } },
        { id: 'vacuum', label: 'ASSIGN (=)', type: 'process-node', position: { x: 225, y: 150 } },
        { id: 'mem-slot', label: 'pilot_name', type: 'memory-slot', position: { x: 400, y: 150 } }
      ],
      edges: [
        { 
            id: 'e1', 
            source: 'raw-data', 
            target: 'vacuum', 
            animated: true, 
            label: 'Sucking Data',
            style: { stroke: '#10b981', strokeWidth: '2' } 
        },
        { 
            id: 'e2', 
            source: 'vacuum', 
            target: 'mem-slot', 
            animated: true, 
            style: { stroke: '#10b981', strokeDasharray: '5,5' } 
        }
      ]
    },
    liveDemo: { 
        type: "playground-box", 
        initialData: {
            animation: "initialization-sequence",
            duration: 3000
        } 
    }
  },
  {
    id: "py-01-02",
    registryId: "py-01-02",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'calc', label: 'Calculator', position: { x: 150, y: 50 } },
            { id: 'op', label: 'fuel * dist', position: { x: 150, y: 150 } },
            { id: 'res', label: 'Result', position: { x: 150, y: 250 } }
        ],
        edges: [
            { id: 'e1', source: 'calc', target: 'op' },
            { id: 'e2', source: 'op', target: 'res' }
        ]
    }
  },
  {
    id: "py-01-03",
    registryId: "py-01-03",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'input', label: 'Scanner (input)', type: 'process-node', position: { x: 50, y: 150 } },
            { id: 'beam', label: 'Link Stream', type: 'hologram', position: { x: 225, y: 150 } },
            { id: 'store', label: 'Storage (Var)', type: 'memory-slot', position: { x: 400, y: 150 } }
        ],
        edges: [
            { 
                id: 'e1', 
                source: 'input', 
                target: 'beam', 
                animated: true, 
                style: { stroke: '#22d3ee', strokeWidth: '2' } 
            },
            { 
                id: 'e2', 
                source: 'beam', 
                target: 'store', 
                animated: true, 
                style: { stroke: '#22d3ee', strokeDasharray: '5,5' } 
            }
        ]
    }
  },
  {
    id: "py-01-boss",
    registryId: "py-01-boss",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'lock', label: 'Security Gate', position: { x: 150, y: 50 } },
            { id: 'key', label: 'Logic Key', position: { x: 150, y: 150 } },
            { id: 'open', label: 'Unlock', position: { x: 150, y: 250 } }
        ],
        edges: [
            { id: 'e1', source: 'lock', target: 'key' },
            { id: 'e2', source: 'key', target: 'open' }
        ]
    }
  },

  // --- MODULE 2: NAVIGATION ---
  {
    id: "py-02-01",
    registryId: "py-02-01",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'start', label: 'Start', position: { x: 150, y: 50 } },
            { id: 'if', label: 'Fuel < 10?', position: { x: 150, y: 150 } },
            { id: 'true', label: 'Land', position: { x: 50, y: 250 } },
            { id: 'false', label: 'Fly On', position: { x: 250, y: 250 } }
        ],
        edges: [
            { id: 'e1', source: 'start', target: 'if' },
            { id: 'e2', source: 'if', target: 'true', label: 'Yes' },
            { id: 'e3', source: 'if', target: 'false', label: 'No' }
        ]
    }
  },
  {
    id: "py-02-02",
    registryId: "py-02-02",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'bool', label: 'Boolean', position: { x: 150, y: 50 } },
            { id: 'check', label: 'True / False', position: { x: 150, y: 150 } },
            { id: 'res', label: 'Flag Set', position: { x: 150, y: 250 } }
        ],
        edges: [
            { id: 'e1', source: 'bool', target: 'check' },
            { id: 'e2', source: 'check', target: 'res' }
        ]
    }
  },

  // --- MODULE 3: LOOPS ---
  {
    id: "py-03-01",
    registryId: "py-03-01",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'start', label: 'i = 0', position: { x: 150, y: 50 } },
            { id: 'check', label: 'i < 5?', position: { x: 150, y: 150 } },
            { id: 'action', label: 'Do Work', position: { x: 50, y: 250 } },
            { id: 'inc', label: 'i++', position: { x: 250, y: 250 } }
        ],
        edges: [
            { id: 'e1', source: 'start', target: 'check' },
            { id: 'e2', source: 'check', target: 'action' },
            { id: 'e3', source: 'action', target: 'inc' },
            { id: 'e4', source: 'inc', target: 'check' }
        ]
    }
  },
  {
    id: "py-03-02",
    registryId: "py-03-02",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'start', label: 'While', position: { x: 150, y: 50 } },
            { id: 'cond', label: 'Condition?', position: { x: 150, y: 150 } },
            { id: 'run', label: 'Running', position: { x: 150, y: 250 } }
        ],
        edges: [
            { id: 'e1', source: 'start', target: 'cond' },
            { id: 'e2', source: 'cond', target: 'run' },
            { id: 'e3', source: 'run', target: 'cond' }
        ]
    }
  },

  // --- MODULE 4: DATA ---
  {
    id: "py-04-01",
    registryId: "py-04-01",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'list', label: '[ ] List', position: { x: 150, y: 50 } },
            { id: '0', label: '0: Item A', position: { x: 50, y: 150 } },
            { id: '1', label: '1: Item B', position: { x: 250, y: 150 } }
        ],
        edges: [
            { id: 'e1', source: 'list', target: '0' },
            { id: 'e2', source: 'list', target: '1' }
        ]
    },
    liveDemo: { type: "playground-backpack", initialData: null }
  },
  {
    id: "py-04-02",
    registryId: "py-04-02",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'tup', label: '( ) Tuple', position: { x: 150, y: 50 } },
            { id: 'lock', label: 'Immutable', position: { x: 150, y: 150 } },
            { id: 'val', label: 'Value', position: { x: 150, y: 250 } }
        ],
        edges: [
            { id: 'e1', source: 'tup', target: 'lock' },
            { id: 'e2', source: 'lock', target: 'val' }
        ]
    }
  },
  {
    id: "py-04-03",
    registryId: "py-04-03",
    trackId: 'python',
    visualLogic: {
        nodes: [
            { id: 'dict', label: '{ } Dict', position: { x: 150, y: 50 } },
            { id: 'key', label: 'Key', position: { x: 50, y: 150 } },
            { id: 'val', label: 'Value', position: { x: 250, y: 150 } }
        ],
        edges: [
            { id: 'e1', source: 'dict', target: 'key' },
            { id: 'e2', source: 'dict', target: 'val' }
        ]
    }
  }
];

export const getMissionWithIntel = (id: string, lang: 'en' | 'pl' | 'vi' = 'en') => {
    // 1. Find registry data - Case Insensitive
    const registryData = MISSION_REGISTRY.find(m => m.id.toLowerCase() === id.toLowerCase());
    // 2. Find visual logic (fallback to generic if not found)
    const visualData = FRIENDLY_MISSIONS.find(m => m.id.toLowerCase() === id.toLowerCase() || m.registryId?.toLowerCase() === id.toLowerCase());

    if (!registryData) return null;

    return {
        ...registryData,
        title: registryData.title[lang],
        description: registryData.description[lang],
        careerContext: registryData.careerContext[lang],
        objective: registryData.objective[lang],
        icon: registryData.category === 'boss' ? 'Crown' : 'Box',
        visualLogic: visualData?.visualLogic,
        liveDemo: visualData?.liveDemo,
        trackId: registryData.trackId
    };
};
