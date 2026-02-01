// ============================================
// Typewriter - Python Code Snippets
// Organized by difficulty tier for typing practice
// ============================================

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface TypingSnippet {
  code: string;
  concept: string;
  level?: number; // Maps to Sproutly mission levels
}

// ============================================
// BEGINNER: Basic Python syntax
// Level 1-2 concepts: Variables, strings, print, basic math
// ============================================
export const beginnerSnippets: TypingSnippet[] = [
  // Variables and Assignment
  { code: 'name = "Sprout"', concept: "string assignment", level: 1 },
  { code: 'age = 14', concept: "integer assignment", level: 1 },
  { code: 'message = "Hello, World!"', concept: "string assignment", level: 1 },
  { code: 'score = 100', concept: "integer assignment", level: 2 },
  { code: 'points = 50 + 25', concept: "math expression", level: 2 },
  { code: 'total = 100 - 30', concept: "subtraction", level: 2 },
  { code: 'result = 5 * 10', concept: "multiplication", level: 2 },
  { code: 'average = 100 / 4', concept: "division", level: 2 },
  
  // Print statements
  { code: 'print("Hello!")', concept: "print function", level: 1 },
  { code: 'print(name)', concept: "print variable", level: 1 },
  { code: 'print("Score:", score)', concept: "print multiple", level: 1 },
  { code: 'print(f"Hello, {name}!")', concept: "f-string", level: 1 },
  { code: 'print(f"Points: {points}")', concept: "f-string", level: 1 },
  { code: 'print(100 + 50)', concept: "print expression", level: 2 },
  
  // Input
  { code: 'data = input()', concept: "basic input", level: 3 },
  { code: 'name = input("Name: ")', concept: "input with prompt", level: 3 },
  { code: 'answer = input("Enter: ")', concept: "input with prompt", level: 3 },
  { code: 'age = int(input())', concept: "input to int", level: 3 },
  
  // Basic Boolean
  { code: 'is_ready = True', concept: "boolean true", level: 4 },
  { code: 'is_active = False', concept: "boolean false", level: 4 },
  { code: 'has_key = True', concept: "boolean naming", level: 4 },
  { code: 'is_safe = power > 60', concept: "comparison", level: 4 },
  { code: 'is_equal = x == y', concept: "equality check", level: 4 },
  
  // Simple comparisons
  { code: 'x > 10', concept: "greater than", level: 4 },
  { code: 'y < 100', concept: "less than", level: 4 },
  { code: 'a >= 5', concept: "greater or equal", level: 4 },
  { code: 'b <= 20', concept: "less or equal", level: 4 },
  { code: 'c != 0', concept: "not equal", level: 4 },
];

// ============================================
// INTERMEDIATE: Control flow and functions
// Level 3-4 concepts: If/else, loops, functions
// ============================================
export const intermediateSnippets: TypingSnippet[] = [
  // If statements
  { code: 'if x > 10:', concept: "if condition", level: 4 },
  { code: 'if name == "Sprout":', concept: "string comparison", level: 4 },
  { code: 'if is_ready:', concept: "boolean check", level: 4 },
  { code: 'if not is_done:', concept: "negation", level: 4 },
  { code: 'if x > 0 and y > 0:', concept: "and operator", level: 4 },
  { code: 'if a == 1 or b == 1:', concept: "or operator", level: 4 },
  
  // If/else
  { code: 'if power > 50:\n    print("Strong!")\nelse:\n    print("Weak")', concept: "if/else block", level: 4 },
  { code: 'result = "Pass" if score >= 60 else "Fail"', concept: "ternary", level: 4 },
  
  // For loops
  { code: 'for i in range(5):', concept: "range loop", level: 5 },
  { code: 'for i in range(10):', concept: "range loop", level: 5 },
  { code: 'for i in range(1, 10):', concept: "range with start", level: 5 },
  { code: 'for i in range(0, 10, 2):', concept: "range with step", level: 5 },
  { code: 'for item in items:', concept: "iterate list", level: 5 },
  { code: 'for char in "Python":', concept: "iterate string", level: 5 },
  { code: 'for x in data:', concept: "iterate data", level: 5 },
  
  // While loops
  { code: 'while x > 0:', concept: "while loop", level: 5 },
  { code: 'while True:', concept: "infinite loop", level: 5 },
  { code: 'while count < 10:', concept: "counter loop", level: 5 },
  { code: 'while not done:', concept: "condition loop", level: 5 },
  
  // Functions
  { code: 'def greet():', concept: "function def", level: 5 },
  { code: 'def add(a, b):', concept: "function params", level: 5 },
  { code: 'def calculate(x):', concept: "single param", level: 5 },
  { code: 'return result', concept: "return statement", level: 5 },
  { code: 'return x + y', concept: "return expression", level: 5 },
  { code: 'return True', concept: "return boolean", level: 5 },
  
  // Lists
  { code: 'items = []', concept: "empty list", level: 5 },
  { code: 'numbers = [1, 2, 3, 4, 5]', concept: "list literal", level: 5 },
  { code: 'names = ["a", "b", "c"]', concept: "string list", level: 5 },
  { code: 'items.append(x)', concept: "list append", level: 5 },
  { code: 'items.pop()', concept: "list pop", level: 5 },
  { code: 'len(items)', concept: "list length", level: 5 },
  { code: 'items[0]', concept: "list index", level: 5 },
  { code: 'items[-1]', concept: "negative index", level: 5 },
];

// ============================================
// ADVANCED: Classes, comprehensions, advanced patterns
// Level 5+ concepts: OOP, comprehensions, decorators
// ============================================
export const advancedSnippets: TypingSnippet[] = [
  // Classes
  { code: 'class Player:', concept: "class definition" },
  { code: 'class Robot(Entity):', concept: "inheritance" },
  { code: 'def __init__(self):', concept: "constructor" },
  { code: 'def __init__(self, name):', concept: "constructor param" },
  { code: 'self.name = name', concept: "instance variable" },
  { code: 'self.health = 100', concept: "instance variable" },
  { code: 'def move(self, x, y):', concept: "method definition" },
  { code: 'def attack(self, target):', concept: "method definition" },
  { code: 'player = Player()', concept: "instantiation" },
  { code: 'robot = Robot("Alpha")', concept: "instantiation param" },
  
  // List comprehensions
  { code: '[x for x in range(10)]', concept: "basic comprehension" },
  { code: '[x * 2 for x in data]', concept: "transform comprehension" },
  { code: '[x for x in items if x > 0]', concept: "filter comprehension" },
  { code: '[i ** 2 for i in range(5)]', concept: "square comprehension" },
  { code: '{x: x ** 2 for x in range(5)}', concept: "dict comprehension" },
  { code: '{x for x in items}', concept: "set comprehension" },
  
  // Lambda and map/filter
  { code: 'lambda x: x * 2', concept: "lambda" },
  { code: 'lambda x, y: x + y', concept: "lambda multi-param" },
  { code: 'map(lambda x: x * 2, items)', concept: "map with lambda" },
  { code: 'filter(lambda x: x > 0, items)', concept: "filter with lambda" },
  { code: 'sorted(items, key=lambda x: x.name)', concept: "sorted with key" },
  
  // Advanced patterns
  { code: 'if __name__ == "__main__":', concept: "main guard" },
  { code: 'with open("file.txt") as f:', concept: "context manager" },
  { code: 'try:\n    result = x / y\nexcept ZeroDivisionError:', concept: "try/except" },
  { code: 'raise ValueError("Invalid")', concept: "raise exception" },
  { code: '@staticmethod', concept: "static decorator" },
  { code: '@classmethod', concept: "class decorator" },
  { code: '@property', concept: "property decorator" },
  
  // Async/await
  { code: 'async def fetch_data():', concept: "async function" },
  { code: 'await response.json()', concept: "await expression" },
  { code: 'async for item in stream:', concept: "async for" },
  
  // Unpacking and slicing
  { code: 'a, b, c = items', concept: "unpacking" },
  { code: 'first, *rest = items', concept: "star unpacking" },
  { code: 'items[1:5]', concept: "slice" },
  { code: 'items[::2]', concept: "slice step" },
  { code: 'items[::-1]', concept: "reverse slice" },
  
  // Type hints
  { code: 'def add(a: int, b: int) -> int:', concept: "type hints" },
  { code: 'name: str = "Sprout"', concept: "variable annotation" },
  { code: 'items: list[int] = []', concept: "list annotation" },
  { code: 'data: dict[str, int] = {}', concept: "dict annotation" },
];

// ============================================
// Helper Functions
// ============================================

/**
 * Get snippets by difficulty
 */
export function getSnippetsByDifficulty(difficulty: Difficulty): TypingSnippet[] {
  switch (difficulty) {
    case "beginner":
      return beginnerSnippets;
    case "intermediate":
      return intermediateSnippets;
    case "advanced":
      return advancedSnippets;
    default:
      return beginnerSnippets;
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
 * Generate a typing test text from snippets
 * Returns a string of code snippets joined by spaces
 */
export function generateTypingText(
  difficulty: Difficulty,
  minLength: number = 200
): string {
  const snippets = getSnippetsByDifficulty(difficulty);
  const shuffled = shuffleArray(snippets);
  
  let text = "";
  let index = 0;
  
  while (text.length < minLength) {
    const snippet = shuffled[index % shuffled.length];
    // Use single-line versions of code (replace newlines with spaces for typing)
    const code = snippet.code.replace(/\n\s*/g, " ");
    text += (text ? " " : "") + code;
    index++;
  }
  
  return text.trim();
}

/**
 * Get snippets for specific Sproutly level
 */
export function getSnippetsForLevel(level: number): TypingSnippet[] {
  const allSnippets = [
    ...beginnerSnippets,
    ...intermediateSnippets,
    ...advancedSnippets,
  ];
  
  return allSnippets.filter((s) => s.level === level);
}
