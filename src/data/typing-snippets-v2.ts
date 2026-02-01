// ============================================
// Typewriter 2.0 - Python Code Blocks
// Multi-line, structured code for IDE-style typing
// ============================================

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface CodeBlock {
  id: string;
  title: string;
  concept: string;
  difficulty: Difficulty;
  lines: string[]; // Each line is a separate typing challenge
}

// ============================================
// BEGINNER: Basic Python syntax
// Level 1-2 concepts: Variables, strings, print, basic math
// ============================================
export const beginnerBlocks: CodeBlock[] = [
  {
    id: "b-1",
    title: "Hello World",
    concept: "print statement",
    difficulty: "beginner",
    lines: [
      'print("Hello, World!")',
    ],
  },
  {
    id: "b-2",
    title: "Variable Assignment",
    concept: "string variables",
    difficulty: "beginner",
    lines: [
      'name = "Sprout"',
      'print(name)',
    ],
  },
  {
    id: "b-3",
    title: "Multiple Variables",
    concept: "variable assignment",
    difficulty: "beginner",
    lines: [
      'x = 10',
      'y = 20',
      'total = x + y',
      'print(total)',
    ],
  },
  {
    id: "b-4",
    title: "String Formatting",
    concept: "f-strings",
    difficulty: "beginner",
    lines: [
      'name = "Agent"',
      'level = 5',
      'print(f"Welcome, {name}!")',
      'print(f"Your level is {level}")',
    ],
  },
  {
    id: "b-5",
    title: "Basic Math",
    concept: "arithmetic operators",
    difficulty: "beginner",
    lines: [
      'a = 100',
      'b = 25',
      'sum = a + b',
      'diff = a - b',
      'product = a * b',
      'quotient = a / b',
    ],
  },
  {
    id: "b-6",
    title: "User Input",
    concept: "input function",
    difficulty: "beginner",
    lines: [
      'name = input("Enter your name: ")',
      'print(f"Hello, {name}!")',
    ],
  },
  {
    id: "b-7",
    title: "Type Conversion",
    concept: "int conversion",
    difficulty: "beginner",
    lines: [
      'age_str = input("Enter age: ")',
      'age = int(age_str)',
      'print(f"Next year: {age + 1}")',
    ],
  },
  {
    id: "b-8",
    title: "Boolean Values",
    concept: "boolean assignment",
    difficulty: "beginner",
    lines: [
      'is_active = True',
      'is_complete = False',
      'print(is_active)',
    ],
  },
  {
    id: "b-9",
    title: "Comparison",
    concept: "comparison operators",
    difficulty: "beginner",
    lines: [
      'score = 85',
      'passing = 60',
      'result = score > passing',
      'print(f"Passed: {result}")',
    ],
  },
  {
    id: "b-10",
    title: "Simple Calculation",
    concept: "expression",
    difficulty: "beginner",
    lines: [
      'price = 29.99',
      'quantity = 3',
      'total = price * quantity',
      'print(f"Total: ${total}")',
    ],
  },
];

// ============================================
// INTERMEDIATE: Control flow and functions
// Level 3-4 concepts: If/else, loops, functions
// ============================================
export const intermediateBlocks: CodeBlock[] = [
  {
    id: "i-1",
    title: "If Statement",
    concept: "conditional logic",
    difficulty: "intermediate",
    lines: [
      'power = 75',
      'if power > 50:',
      '    print("Strong!")',
    ],
  },
  {
    id: "i-2",
    title: "If/Else",
    concept: "branching",
    difficulty: "intermediate",
    lines: [
      'health = 30',
      'if health > 50:',
      '    status = "healthy"',
      'else:',
      '    status = "critical"',
      'print(status)',
    ],
  },
  {
    id: "i-3",
    title: "If/Elif/Else",
    concept: "multiple branches",
    difficulty: "intermediate",
    lines: [
      'score = 85',
      'if score >= 90:',
      '    grade = "A"',
      'elif score >= 80:',
      '    grade = "B"',
      'elif score >= 70:',
      '    grade = "C"',
      'else:',
      '    grade = "F"',
    ],
  },
  {
    id: "i-4",
    title: "For Loop Range",
    concept: "iteration",
    difficulty: "intermediate",
    lines: [
      'for i in range(5):',
      '    print(i)',
    ],
  },
  {
    id: "i-5",
    title: "For Loop List",
    concept: "list iteration",
    difficulty: "intermediate",
    lines: [
      'items = ["sword", "shield", "potion"]',
      'for item in items:',
      '    print(f"Found: {item}")',
    ],
  },
  {
    id: "i-6",
    title: "While Loop",
    concept: "while iteration",
    difficulty: "intermediate",
    lines: [
      'count = 0',
      'while count < 5:',
      '    print(count)',
      '    count += 1',
    ],
  },
  {
    id: "i-7",
    title: "Simple Function",
    concept: "function definition",
    difficulty: "intermediate",
    lines: [
      'def greet():',
      '    print("Hello, Agent!")',
      '',
      'greet()',
    ],
  },
  {
    id: "i-8",
    title: "Function Parameters",
    concept: "function with args",
    difficulty: "intermediate",
    lines: [
      'def greet(name):',
      '    print(f"Hello, {name}!")',
      '',
      'greet("Sprout")',
    ],
  },
  {
    id: "i-9",
    title: "Function Return",
    concept: "return values",
    difficulty: "intermediate",
    lines: [
      'def add(a, b):',
      '    return a + b',
      '',
      'result = add(10, 20)',
      'print(result)',
    ],
  },
  {
    id: "i-10",
    title: "List Operations",
    concept: "list methods",
    difficulty: "intermediate",
    lines: [
      'inventory = []',
      'inventory.append("key")',
      'inventory.append("map")',
      'print(f"Items: {len(inventory)}")',
    ],
  },
  {
    id: "i-11",
    title: "Calculate Area",
    concept: "math function",
    difficulty: "intermediate",
    lines: [
      'def calculate_area(radius):',
      '    pi = 3.14159',
      '    return pi * (radius ** 2)',
      '',
      'area = calculate_area(5)',
      'print(f"Area: {area}")',
    ],
  },
  {
    id: "i-12",
    title: "Sum Function",
    concept: "loop in function",
    difficulty: "intermediate",
    lines: [
      'def sum_list(numbers):',
      '    total = 0',
      '    for n in numbers:',
      '        total += n',
      '    return total',
    ],
  },
];

// ============================================
// ADVANCED: Classes, comprehensions, advanced patterns
// Level 5+ concepts: OOP, comprehensions, decorators
// ============================================
export const advancedBlocks: CodeBlock[] = [
  {
    id: "a-1",
    title: "List Comprehension",
    concept: "comprehension",
    difficulty: "advanced",
    lines: [
      'numbers = [1, 2, 3, 4, 5]',
      'squares = [x ** 2 for x in numbers]',
      'print(squares)',
    ],
  },
  {
    id: "a-2",
    title: "Filtered Comprehension",
    concept: "conditional comprehension",
    difficulty: "advanced",
    lines: [
      'values = [1, 2, 3, 4, 5, 6]',
      'evens = [x for x in values if x % 2 == 0]',
      'print(evens)',
    ],
  },
  {
    id: "a-3",
    title: "Simple Class",
    concept: "class definition",
    difficulty: "advanced",
    lines: [
      'class Player:',
      '    def __init__(self, name):',
      '        self.name = name',
      '        self.health = 100',
    ],
  },
  {
    id: "a-4",
    title: "Class with Method",
    concept: "instance methods",
    difficulty: "advanced",
    lines: [
      'class Robot:',
      '    def __init__(self, name):',
      '        self.name = name',
      '',
      '    def greet(self):',
      '        print(f"I am {self.name}")',
    ],
  },
  {
    id: "a-5",
    title: "Class Instantiation",
    concept: "creating objects",
    difficulty: "advanced",
    lines: [
      'class Agent:',
      '    def __init__(self, codename):',
      '        self.codename = codename',
      '',
      'agent = Agent("Shadow")',
      'print(agent.codename)',
    ],
  },
  {
    id: "a-6",
    title: "Try/Except",
    concept: "error handling",
    difficulty: "advanced",
    lines: [
      'try:',
      '    result = 10 / 0',
      'except ZeroDivisionError:',
      '    print("Cannot divide by zero!")',
    ],
  },
  {
    id: "a-7",
    title: "Dictionary Operations",
    concept: "dict comprehension",
    difficulty: "advanced",
    lines: [
      'items = ["a", "b", "c"]',
      'indexed = {i: v for i, v in enumerate(items)}',
      'print(indexed)',
    ],
  },
  {
    id: "a-8",
    title: "Lambda Function",
    concept: "anonymous functions",
    difficulty: "advanced",
    lines: [
      'numbers = [1, 2, 3, 4, 5]',
      'doubled = list(map(lambda x: x * 2, numbers))',
      'print(doubled)',
    ],
  },
  {
    id: "a-9",
    title: "Main Guard",
    concept: "script entry",
    difficulty: "advanced",
    lines: [
      'def main():',
      '    print("Running main...")',
      '',
      'if __name__ == "__main__":',
      '    main()',
    ],
  },
  {
    id: "a-10",
    title: "File Context Manager",
    concept: "with statement",
    difficulty: "advanced",
    lines: [
      'with open("data.txt", "r") as file:',
      '    content = file.read()',
      '    print(content)',
    ],
  },
  {
    id: "a-11",
    title: "Inheritance",
    concept: "class inheritance",
    difficulty: "advanced",
    lines: [
      'class Entity:',
      '    def __init__(self, name):',
      '        self.name = name',
      '',
      'class Hero(Entity):',
      '    def __init__(self, name, power):',
      '        super().__init__(name)',
      '        self.power = power',
    ],
  },
  {
    id: "a-12",
    title: "Property Decorator",
    concept: "decorators",
    difficulty: "advanced",
    lines: [
      'class Circle:',
      '    def __init__(self, radius):',
      '        self._radius = radius',
      '',
      '    @property',
      '    def area(self):',
      '        return 3.14 * self._radius ** 2',
    ],
  },
];

// ============================================
// Helper Functions
// ============================================

/**
 * Get all blocks by difficulty
 */
export function getBlocksByDifficulty(difficulty: Difficulty): CodeBlock[] {
  switch (difficulty) {
    case "beginner":
      return beginnerBlocks;
    case "intermediate":
      return intermediateBlocks;
    case "advanced":
      return advancedBlocks;
    default:
      return beginnerBlocks;
  }
}

/**
 * Shuffle array (Fisher-Yates)
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Get a random selection of blocks for a typing session
 */
export function getSessionBlocks(
  difficulty: Difficulty,
  count: number = 5
): CodeBlock[] {
  const blocks = getBlocksByDifficulty(difficulty);
  const shuffled = shuffleArray(blocks);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Calculate total lines in a session
 */
export function getTotalLines(blocks: CodeBlock[]): number {
  return blocks.reduce((sum, block) => sum + block.lines.length, 0);
}

/**
 * Get the leading whitespace (indentation) of a line
 */
export function getIndentation(line: string): string {
  const match = line.match(/^(\s*)/);
  return match ? match[1] : "";
}

/**
 * Get the content of a line without leading whitespace
 */
export function getLineContent(line: string): string {
  return line.trimStart();
}
