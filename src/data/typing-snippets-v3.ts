/**
 * Typewriter 2.0 - Dynamic Template Snippet System
 * 
 * Templates use placeholders that get randomized each session:
 * - {NAME} → Random name from pool
 * - {AGE} → Random age (18-65)
 * - {NUM} → Random number (1-100)
 * - {SMALL} → Random small number (1-10)
 * - {PRICE} → Random price (9.99-99.99)
 * - {WORD} → Random word from pool
 * - {FRUIT} → Random fruit
 * - {COLOR} → Random color
 * - {ANIMAL} → Random animal
 * - {CITY} → Random city
 */

// ============================================
// Randomization Pools
// ============================================
const NAMES = [
  "Alex", "Luna", "Max", "Zara", "Kai", "Nova", "Leo", "Maya", 
  "Finn", "Ruby", "Oscar", "Ivy", "Jasper", "Stella", "Milo", "Aria",
  "Felix", "Cleo", "Hugo", "Nora", "Atlas", "Sage", "River", "Sky"
];

const WORDS = [
  "hello", "world", "python", "code", "learn", "grow", "create", "build",
  "dream", "spark", "quest", "pixel", "cyber", "quantum", "stellar", "cosmic"
];

const FRUITS = [
  "apple", "banana", "cherry", "mango", "orange", "grape", "lemon", "kiwi",
  "peach", "plum", "berry", "melon", "lime", "pear", "fig", "coconut"
];

const COLORS = [
  "red", "blue", "green", "purple", "orange", "pink", "cyan", "gold",
  "silver", "teal", "coral", "indigo", "violet", "amber", "emerald", "ruby"
];

const ANIMALS = [
  "cat", "dog", "fox", "owl", "bear", "wolf", "hawk", "deer",
  "lion", "tiger", "eagle", "panda", "koala", "otter", "raven", "phoenix"
];

const CITIES = [
  "Tokyo", "Paris", "London", "Sydney", "Dubai", "Seoul", "Milan", "Oslo",
  "Cairo", "Lima", "Delhi", "Rome", "Berlin", "Madrid", "Vienna", "Prague"
];

// ============================================
// Randomization Helpers
// ============================================
const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;
const randFloat = (min: number, max: number, decimals = 2): number => 
  parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

// ============================================
// Template Processing
// ============================================
export const processTemplate = (template: string): string => {
  return template
    .replace(/{NAME}/g, () => pick(NAMES))
    .replace(/{AGE}/g, () => String(randInt(18, 65)))
    .replace(/{NUM}/g, () => String(randInt(1, 100)))
    .replace(/{SMALL}/g, () => String(randInt(1, 10)))
    .replace(/{PRICE}/g, () => String(randFloat(9.99, 99.99)))
    .replace(/{WORD}/g, () => pick(WORDS))
    .replace(/{FRUIT}/g, () => pick(FRUITS))
    .replace(/{COLOR}/g, () => pick(COLORS))
    .replace(/{ANIMAL}/g, () => pick(ANIMALS))
    .replace(/{CITY}/g, () => pick(CITIES));
};

// ============================================
// Types
// ============================================
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface TemplateBlock {
  id: string;
  concept: string;
  difficulty: Difficulty;
  lines: string[]; // Templates with placeholders
}

// ============================================
// BEGINNER TEMPLATES
// ============================================
export const BEGINNER_TEMPLATES: TemplateBlock[] = [
  // Print statements
  {
    id: "b-print-1",
    concept: "Basic Print",
    difficulty: "beginner",
    lines: [
      'print("Hello, {NAME}!")',
      'print("Welcome to {CITY}")',
      'print("I love {FRUIT}s")',
    ],
  },
  {
    id: "b-print-2",
    concept: "Print Numbers",
    difficulty: "beginner",
    lines: [
      'print({NUM})',
      'print({NUM} + {SMALL})',
      'print("The answer is", {NUM})',
    ],
  },
  {
    id: "b-print-3",
    concept: "Print Messages",
    difficulty: "beginner",
    lines: [
      'print("Good morning!")',
      'print("Today is a great day")',
      'print("Let\'s write some code")',
    ],
  },
  // Variables
  {
    id: "b-var-1",
    concept: "String Variables",
    difficulty: "beginner",
    lines: [
      'name = "{NAME}"',
      'city = "{CITY}"',
      'print(name, "lives in", city)',
    ],
  },
  {
    id: "b-var-2",
    concept: "Number Variables",
    difficulty: "beginner",
    lines: [
      'age = {AGE}',
      'score = {NUM}',
      'print("Age:", age, "Score:", score)',
    ],
  },
  {
    id: "b-var-3",
    concept: "Variable Assignment",
    difficulty: "beginner",
    lines: [
      'x = {SMALL}',
      'y = {SMALL}',
      'total = x + y',
      'print(total)',
    ],
  },
  {
    id: "b-var-4",
    concept: "Mixed Variables",
    difficulty: "beginner",
    lines: [
      'player = "{NAME}"',
      'points = {NUM}',
      'level = {SMALL}',
      'print(player, "has", points, "points")',
    ],
  },
  // Math
  {
    id: "b-math-1",
    concept: "Addition",
    difficulty: "beginner",
    lines: [
      'a = {SMALL}',
      'b = {SMALL}',
      'result = a + b',
      'print(a, "+", b, "=", result)',
    ],
  },
  {
    id: "b-math-2",
    concept: "Multiplication",
    difficulty: "beginner",
    lines: [
      'width = {SMALL}',
      'height = {SMALL}',
      'area = width * height',
      'print("Area:", area)',
    ],
  },
  {
    id: "b-math-3",
    concept: "Division",
    difficulty: "beginner",
    lines: [
      'total = {NUM}',
      'parts = {SMALL}',
      'each = total / parts',
      'print("Each part:", each)',
    ],
  },
  // Booleans
  {
    id: "b-bool-1",
    concept: "Boolean Values",
    difficulty: "beginner",
    lines: [
      'is_active = True',
      'is_admin = False',
      'print("Active:", is_active)',
    ],
  },
  {
    id: "b-bool-2",
    concept: "Comparisons",
    difficulty: "beginner",
    lines: [
      'x = {SMALL}',
      'y = {SMALL}',
      'print(x, ">", y, "is", x > y)',
    ],
  },
  // Input simulation
  {
    id: "b-input-1",
    concept: "User Input",
    difficulty: "beginner",
    lines: [
      'name = "{NAME}"',
      'print("Hello,", name)',
      'print("Nice to meet you!")',
    ],
  },
  {
    id: "b-input-2",
    concept: "Age Input",
    difficulty: "beginner",
    lines: [
      'age = {AGE}',
      'birth_year = 2026 - age',
      'print("Born in:", birth_year)',
    ],
  },
  // F-strings
  {
    id: "b-fstring-1",
    concept: "F-Strings Intro",
    difficulty: "beginner",
    lines: [
      'name = "{NAME}"',
      'age = {AGE}',
      'print(f"{name} is {age} years old")',
    ],
  },
  {
    id: "b-fstring-2",
    concept: "F-Strings Math",
    difficulty: "beginner",
    lines: [
      'price = {PRICE}',
      'qty = {SMALL}',
      'print(f"Total: ${price * qty:.2f}")',
    ],
  },
];

// ============================================
// INTERMEDIATE TEMPLATES
// ============================================
export const INTERMEDIATE_TEMPLATES: TemplateBlock[] = [
  // Lists
  {
    id: "i-list-1",
    concept: "Create Lists",
    difficulty: "intermediate",
    lines: [
      'fruits = ["{FRUIT}", "{FRUIT}", "{FRUIT}"]',
      'print(fruits)',
      'print("First:", fruits[0])',
    ],
  },
  {
    id: "i-list-2",
    concept: "List Operations",
    difficulty: "intermediate",
    lines: [
      'numbers = [{SMALL}, {SMALL}, {SMALL}]',
      'numbers.append({SMALL})',
      'print("Sum:", sum(numbers))',
    ],
  },
  {
    id: "i-list-3",
    concept: "List Length",
    difficulty: "intermediate",
    lines: [
      'colors = ["{COLOR}", "{COLOR}", "{COLOR}"]',
      'print(f"We have {len(colors)} colors")',
      'colors.append("{COLOR}")',
      'print(f"Now we have {len(colors)}")',
    ],
  },
  {
    id: "i-list-4",
    concept: "List Slicing",
    difficulty: "intermediate",
    lines: [
      'items = ["{WORD}", "{WORD}", "{WORD}", "{WORD}"]',
      'first_two = items[:2]',
      'last_two = items[-2:]',
      'print(first_two, last_two)',
    ],
  },
  // For Loops
  {
    id: "i-for-1",
    concept: "Basic For Loop",
    difficulty: "intermediate",
    lines: [
      'for i in range({SMALL}):',
      '    print(f"Step {i}")',
    ],
  },
  {
    id: "i-for-2",
    concept: "Loop Over List",
    difficulty: "intermediate",
    lines: [
      'names = ["{NAME}", "{NAME}", "{NAME}"]',
      'for name in names:',
      '    print(f"Hello, {name}!")',
    ],
  },
  {
    id: "i-for-3",
    concept: "Loop with Range",
    difficulty: "intermediate",
    lines: [
      'total = 0',
      'for i in range(1, {SMALL}):',
      '    total += i',
      'print(f"Sum: {total}")',
    ],
  },
  {
    id: "i-for-4",
    concept: "Enumerate",
    difficulty: "intermediate",
    lines: [
      'cities = ["{CITY}", "{CITY}", "{CITY}"]',
      'for i, city in enumerate(cities):',
      '    print(f"{i + 1}. {city}")',
    ],
  },
  // While Loops
  {
    id: "i-while-1",
    concept: "While Loop",
    difficulty: "intermediate",
    lines: [
      'count = 0',
      'while count < {SMALL}:',
      '    print(count)',
      '    count += 1',
    ],
  },
  {
    id: "i-while-2",
    concept: "While with Condition",
    difficulty: "intermediate",
    lines: [
      'power = 1',
      'while power < {NUM}:',
      '    power *= 2',
      'print(f"Result: {power}")',
    ],
  },
  // Conditionals
  {
    id: "i-if-1",
    concept: "If Statement",
    difficulty: "intermediate",
    lines: [
      'score = {NUM}',
      'if score >= 50:',
      '    print("You passed!")',
    ],
  },
  {
    id: "i-if-2",
    concept: "If-Else",
    difficulty: "intermediate",
    lines: [
      'age = {AGE}',
      'if age >= 18:',
      '    print("Adult")',
      'else:',
      '    print("Minor")',
    ],
  },
  {
    id: "i-if-3",
    concept: "If-Elif-Else",
    difficulty: "intermediate",
    lines: [
      'grade = {NUM}',
      'if grade >= 90:',
      '    print("A")',
      'elif grade >= 80:',
      '    print("B")',
      'else:',
      '    print("C")',
    ],
  },
  // Functions
  {
    id: "i-func-1",
    concept: "Define Function",
    difficulty: "intermediate",
    lines: [
      'def greet(name):',
      '    return f"Hello, {name}!"',
      '',
      'print(greet("{NAME}"))',
    ],
  },
  {
    id: "i-func-2",
    concept: "Function with Math",
    difficulty: "intermediate",
    lines: [
      'def double(x):',
      '    return x * 2',
      '',
      'result = double({SMALL})',
      'print(f"Doubled: {result}")',
    ],
  },
  {
    id: "i-func-3",
    concept: "Multiple Parameters",
    difficulty: "intermediate",
    lines: [
      'def add(a, b):',
      '    return a + b',
      '',
      'total = add({SMALL}, {SMALL})',
      'print(f"Sum: {total}")',
    ],
  },
  // Dictionaries
  {
    id: "i-dict-1",
    concept: "Create Dictionary",
    difficulty: "intermediate",
    lines: [
      'person = {',
      '    "name": "{NAME}",',
      '    "age": {AGE}',
      '}',
      'print(person["name"])',
    ],
  },
  {
    id: "i-dict-2",
    concept: "Dictionary Methods",
    difficulty: "intermediate",
    lines: [
      'scores = {"{NAME}": {NUM}, "{NAME}": {NUM}}',
      'print(scores.keys())',
      'print(scores.values())',
    ],
  },
];

// ============================================
// ADVANCED TEMPLATES
// ============================================
export const ADVANCED_TEMPLATES: TemplateBlock[] = [
  // Classes
  {
    id: "a-class-1",
    concept: "Basic Class",
    difficulty: "advanced",
    lines: [
      'class Player:',
      '    def __init__(self, name):',
      '        self.name = name',
      '        self.score = 0',
      '',
      'player = Player("{NAME}")',
      'print(player.name)',
    ],
  },
  {
    id: "a-class-2",
    concept: "Class Methods",
    difficulty: "advanced",
    lines: [
      'class Counter:',
      '    def __init__(self):',
      '        self.count = 0',
      '',
      '    def increment(self):',
      '        self.count += 1',
      '        return self.count',
    ],
  },
  {
    id: "a-class-3",
    concept: "Class with Properties",
    difficulty: "advanced",
    lines: [
      'class Product:',
      '    def __init__(self, name, price):',
      '        self.name = name',
      '        self.price = price',
      '',
      'item = Product("{FRUIT}", {PRICE})',
      'print(f"{item.name}: ${item.price}")',
    ],
  },
  // List Comprehensions
  {
    id: "a-comp-1",
    concept: "List Comprehension",
    difficulty: "advanced",
    lines: [
      'numbers = [{SMALL}, {SMALL}, {SMALL}, {SMALL}]',
      'doubled = [x * 2 for x in numbers]',
      'print(doubled)',
    ],
  },
  {
    id: "a-comp-2",
    concept: "Filtered Comprehension",
    difficulty: "advanced",
    lines: [
      'values = [{NUM}, {NUM}, {NUM}, {NUM}]',
      'big = [x for x in values if x > 50]',
      'print(f"Large values: {big}")',
    ],
  },
  {
    id: "a-comp-3",
    concept: "Dict Comprehension",
    difficulty: "advanced",
    lines: [
      'names = ["{NAME}", "{NAME}", "{NAME}"]',
      'scores = {name: {NUM} for name in names}',
      'print(scores)',
    ],
  },
  // Lambda
  {
    id: "a-lambda-1",
    concept: "Lambda Function",
    difficulty: "advanced",
    lines: [
      'square = lambda x: x ** 2',
      'result = square({SMALL})',
      'print(f"Squared: {result}")',
    ],
  },
  {
    id: "a-lambda-2",
    concept: "Lambda with Filter",
    difficulty: "advanced",
    lines: [
      'numbers = [{NUM}, {NUM}, {NUM}, {NUM}]',
      'evens = list(filter(lambda x: x % 2 == 0, numbers))',
      'print(f"Even: {evens}")',
    ],
  },
  // Try/Except
  {
    id: "a-try-1",
    concept: "Try Except",
    difficulty: "advanced",
    lines: [
      'try:',
      '    result = {NUM} / {SMALL}',
      '    print(f"Result: {result}")',
      'except ZeroDivisionError:',
      '    print("Cannot divide by zero!")',
    ],
  },
  {
    id: "a-try-2",
    concept: "Try Except Finally",
    difficulty: "advanced",
    lines: [
      'try:',
      '    value = int("{NUM}")',
      '    print(f"Parsed: {value}")',
      'except ValueError:',
      '    print("Invalid number")',
      'finally:',
      '    print("Done processing")',
    ],
  },
  // Decorators
  {
    id: "a-dec-1",
    concept: "Simple Decorator",
    difficulty: "advanced",
    lines: [
      'def loud(func):',
      '    def wrapper(*args):',
      '        return func(*args).upper()',
      '    return wrapper',
      '',
      '@loud',
      'def greet(name):',
      '    return f"hello {name}"',
    ],
  },
  // Context Managers
  {
    id: "a-with-1",
    concept: "With Statement",
    difficulty: "advanced",
    lines: [
      'data = "{NAME},{AGE},{CITY}"',
      'filename = "data.txt"',
      'print(f"Would write: {data}")',
      'print(f"To file: {filename}")',
    ],
  },
  // Generators
  {
    id: "a-gen-1",
    concept: "Generator Expression",
    difficulty: "advanced",
    lines: [
      'squares = (x**2 for x in range({SMALL}))',
      'result = list(squares)',
      'print(f"Squares: {result}")',
    ],
  },
  // String Methods
  {
    id: "a-str-1",
    concept: "String Methods",
    difficulty: "advanced",
    lines: [
      'text = "{NAME} loves {FRUIT}"',
      'upper = text.upper()',
      'words = text.split()',
      'print(f"Words: {len(words)}")',
    ],
  },
  // Unpacking
  {
    id: "a-unpack-1",
    concept: "Tuple Unpacking",
    difficulty: "advanced",
    lines: [
      'point = ({SMALL}, {SMALL})',
      'x, y = point',
      'print(f"X: {x}, Y: {y}")',
    ],
  },
  {
    id: "a-unpack-2",
    concept: "Multiple Assignment",
    difficulty: "advanced",
    lines: [
      'a, b, c = {SMALL}, {SMALL}, {SMALL}',
      'total = a + b + c',
      'print(f"Sum of {a}, {b}, {c} = {total}")',
    ],
  },
];

// ============================================
// Helper Functions
// ============================================

/**
 * Get templates for a specific difficulty
 */
export const getTemplatesByDifficulty = (difficulty: Difficulty): TemplateBlock[] => {
  switch (difficulty) {
    case "beginner":
      return BEGINNER_TEMPLATES;
    case "intermediate":
      return INTERMEDIATE_TEMPLATES;
    case "advanced":
      return ADVANCED_TEMPLATES;
  }
};

/**
 * Shuffle an array (Fisher-Yates)
 */
const shuffle = <T>(arr: T[]): T[] => {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

/**
 * Generate a fresh session with randomized data
 * Returns processed lines ready to type
 */
export const generateSession = (
  difficulty: Difficulty,
  targetLines?: number
): string[] => {
  const templates = getTemplatesByDifficulty(difficulty);
  const shuffled = shuffle(templates);
  
  const lines: string[] = [];
  let templateIndex = 0;
  
  // Keep adding lines until we hit target or run out (then loop)
  while (!targetLines || lines.length < targetLines) {
    const template = shuffled[templateIndex % shuffled.length];
    
    // Process each line in the template with fresh random data
    for (const templateLine of template.lines) {
      const processed = processTemplate(templateLine);
      // Skip empty lines
      if (processed.trim()) {
        lines.push(processed);
      }
      
      if (targetLines && lines.length >= targetLines) break;
    }
    
    templateIndex++;
    
    // Safety: if we've gone through all templates twice without target, break
    if (!targetLines && templateIndex >= shuffled.length * 2) break;
  }
  
  return targetLines ? lines.slice(0, targetLines) : lines;
};

/**
 * Generate infinite lines - returns a generator function
 */
export const createLineGenerator = (difficulty: Difficulty) => {
  let templates = shuffle(getTemplatesByDifficulty(difficulty));
  let templateIndex = 0;
  let lineIndex = 0;
  
  return (): string | null => {
    if (templateIndex >= templates.length) {
      // Reshuffle and restart with fresh random data
      templates = shuffle(getTemplatesByDifficulty(difficulty));
      templateIndex = 0;
    }
    
    const template = templates[templateIndex];
    
    // Skip empty lines
    while (lineIndex < template.lines.length) {
      const processed = processTemplate(template.lines[lineIndex]);
      lineIndex++;
      
      if (processed.trim()) {
        return processed;
      }
    }
    
    // Move to next template
    templateIndex++;
    lineIndex = 0;
    
    // Recursively get next line
    return null; // Signal to call again
  };
};

/**
 * Get word count from lines
 */
export const countWords = (lines: string[]): number => {
  return lines.reduce((count, line) => {
    // Count words including operators and symbols
    return count + line.split(/\s+/).filter(w => w.length > 0).length;
  }, 0);
};

/**
 * Parse indentation from a line
 */
export const getIndentation = (line: string): string => {
  const match = line.match(/^(\s*)/);
  return match ? match[1] : "";
};

/**
 * Get content without leading indentation
 */
export const getLineContent = (line: string): string => {
  return line.trimStart();
};
