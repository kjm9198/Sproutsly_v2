/**
 * Python Output Simulator
 * 
 * Simulates Python execution for the Typewriter console.
 * Handles: print(), variable assignments, basic math expressions.
 * Tracks variable state across lines within a session.
 */

export interface SimulatorState {
  variables: Record<string, unknown>;
  outputs: ConsoleOutput[];
}

export interface ConsoleOutput {
  id: string;
  type: "output" | "assignment" | "info" | "error";
  content: string;
  timestamp: number;
}

/**
 * Create a new simulator state
 */
export const createSimulatorState = (): SimulatorState => ({
  variables: {},
  outputs: [],
});

/**
 * Generate unique ID for outputs
 */
const generateId = (): string => Math.random().toString(36).substring(2, 9);

/**
 * Safely evaluate a simple math expression
 */
const evaluateMath = (expr: string, variables: Record<string, unknown>): number | null => {
  try {
    // Replace variable names with their values
    let processedExpr = expr;
    for (const [name, value] of Object.entries(variables)) {
      if (typeof value === "number") {
        processedExpr = processedExpr.replace(new RegExp(`\\b${name}\\b`, "g"), String(value));
      }
    }
    
    // Only allow safe math operations
    if (!/^[\d\s+\-*/().]+$/.test(processedExpr)) {
      return null;
    }
    
    // Evaluate using Function (safer than eval for math)
    const result = new Function(`return ${processedExpr}`)();
    return typeof result === "number" && isFinite(result) ? result : null;
  } catch {
    return null;
  }
};

/**
 * Extract string from quotes (single or double)
 */
const extractString = (str: string): string | null => {
  // Handle f-strings
  if (str.startsWith('f"') || str.startsWith("f'")) {
    const quote = str[1];
    const endQuote = str.lastIndexOf(quote);
    if (endQuote > 1) {
      return str.substring(2, endQuote);
    }
  }
  
  // Handle regular strings
  if ((str.startsWith('"') && str.endsWith('"')) || 
      (str.startsWith("'") && str.endsWith("'"))) {
    return str.slice(1, -1);
  }
  
  return null;
};

/**
 * Process f-string with variable interpolation
 */
const processFString = (fstring: string, variables: Record<string, unknown>): string => {
  return fstring.replace(/\{([^}]+)\}/g, (match, expr) => {
    // Handle format specifiers like {value:.2f}
    const [varExpr, format] = expr.split(":");
    
    // Try to get variable value
    const trimmedExpr = varExpr.trim();
    
    // Check if it's a direct variable
    if (trimmedExpr in variables) {
      const value = variables[trimmedExpr];
      if (format && format.includes("f") && typeof value === "number") {
        const decimals = parseInt(format.match(/\.(\d+)/)?.[1] || "2");
        return value.toFixed(decimals);
      }
      return String(value);
    }
    
    // Try to evaluate as expression
    const mathResult = evaluateMath(trimmedExpr, variables);
    if (mathResult !== null) {
      if (format && format.includes("f")) {
        const decimals = parseInt(format.match(/\.(\d+)/)?.[1] || "2");
        return mathResult.toFixed(decimals);
      }
      return String(mathResult);
    }
    
    return match; // Return original if can't process
  });
};

/**
 * Parse print statement arguments
 */
const parsePrintArgs = (argsStr: string, variables: Record<string, unknown>): string => {
  const parts: string[] = [];
  let current = "";
  let inString = false;
  let stringChar = "";
  let parenDepth = 0;
  
  for (let i = 0; i < argsStr.length; i++) {
    const char = argsStr[i];
    
    if (!inString && (char === '"' || char === "'")) {
      inString = true;
      stringChar = char;
      current += char;
    } else if (inString && char === stringChar && argsStr[i - 1] !== "\\") {
      inString = false;
      current += char;
    } else if (!inString && char === "(") {
      parenDepth++;
      current += char;
    } else if (!inString && char === ")") {
      parenDepth--;
      current += char;
    } else if (!inString && char === "," && parenDepth === 0) {
      parts.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  if (current.trim()) {
    parts.push(current.trim());
  }
  
  // Evaluate each part
  const evaluated = parts.map(part => {
    const trimmed = part.trim();
    
    // Check for f-string
    if (trimmed.startsWith('f"') || trimmed.startsWith("f'")) {
      const content = extractString(trimmed);
      if (content) {
        return processFString(content, variables);
      }
    }
    
    // Check for regular string
    const str = extractString(trimmed);
    if (str !== null) {
      return str;
    }
    
    // Check if it's a variable
    if (trimmed in variables) {
      const val = variables[trimmed];
      if (Array.isArray(val)) {
        return JSON.stringify(val);
      }
      return String(val);
    }
    
    // Try math evaluation
    const mathResult = evaluateMath(trimmed, variables);
    if (mathResult !== null) {
      return String(mathResult);
    }
    
    // Check for boolean literals
    if (trimmed === "True") return "True";
    if (trimmed === "False") return "False";
    
    // Return as-is
    return trimmed;
  });
  
  return evaluated.join(" ");
};

/**
 * Execute a single line and update state
 */
export const executeLine = (
  line: string,
  state: SimulatorState
): { state: SimulatorState; output: ConsoleOutput | null } => {
  const trimmedLine = line.trim();
  const timestamp = Date.now();
  
  // Skip empty lines and comments
  if (!trimmedLine || trimmedLine.startsWith("#")) {
    return { state, output: null };
  }
  
  // Skip class/function definitions, control flow statements (they don't produce immediate output)
  if (
    trimmedLine.startsWith("class ") ||
    trimmedLine.startsWith("def ") ||
    trimmedLine.startsWith("if ") ||
    trimmedLine.startsWith("elif ") ||
    trimmedLine.startsWith("else:") ||
    trimmedLine.startsWith("for ") ||
    trimmedLine.startsWith("while ") ||
    trimmedLine.startsWith("try:") ||
    trimmedLine.startsWith("except") ||
    trimmedLine.startsWith("finally:") ||
    trimmedLine.startsWith("with ") ||
    trimmedLine.startsWith("@") ||
    trimmedLine.startsWith("return ") ||
    trimmedLine.startsWith("import ") ||
    trimmedLine.startsWith("from ")
  ) {
    const output: ConsoleOutput = {
      id: generateId(),
      type: "info",
      content: `✓ ${trimmedLine.split("(")[0].split(":")[0]}`,
      timestamp,
    };
    return {
      state: { ...state, outputs: [...state.outputs, output] },
      output,
    };
  }
  
  // Handle print statements
  const printMatch = trimmedLine.match(/^print\((.*)\)$/);
  if (printMatch) {
    const content = parsePrintArgs(printMatch[1], state.variables);
    const output: ConsoleOutput = {
      id: generateId(),
      type: "output",
      content: `>>> ${content}`,
      timestamp,
    };
    return {
      state: { ...state, outputs: [...state.outputs, output] },
      output,
    };
  }
  
  // Handle variable assignments
  const assignMatch = trimmedLine.match(/^(\w+)\s*=\s*(.+)$/);
  if (assignMatch) {
    const [, varName, valueExpr] = assignMatch;
    const trimmedValue = valueExpr.trim();
    let value: unknown;
    let displayValue: string;
    
    // Check for string
    const strValue = extractString(trimmedValue);
    if (strValue !== null) {
      value = strValue;
      displayValue = `"${strValue}"`;
    }
    // Check for f-string
    else if (trimmedValue.startsWith('f"') || trimmedValue.startsWith("f'")) {
      const fContent = extractString(trimmedValue);
      if (fContent) {
        value = processFString(fContent, state.variables);
        displayValue = `"${value}"`;
      } else {
        value = trimmedValue;
        displayValue = trimmedValue;
      }
    }
    // Check for list
    else if (trimmedValue.startsWith("[") && trimmedValue.endsWith("]")) {
      try {
        // Simple list parsing
        const inner = trimmedValue.slice(1, -1);
        const items = inner.split(",").map(item => {
          const t = item.trim();
          const s = extractString(t);
          if (s !== null) return s;
          const n = parseFloat(t);
          if (!isNaN(n)) return n;
          if (t in state.variables) return state.variables[t];
          return t;
        });
        value = items;
        displayValue = JSON.stringify(items);
      } catch {
        value = trimmedValue;
        displayValue = trimmedValue;
      }
    }
    // Check for dict
    else if (trimmedValue.startsWith("{") && trimmedValue.endsWith("}")) {
      value = trimmedValue; // Store as string for now
      displayValue = trimmedValue;
    }
    // Check for boolean
    else if (trimmedValue === "True") {
      value = true;
      displayValue = "True";
    }
    else if (trimmedValue === "False") {
      value = false;
      displayValue = "False";
    }
    // Check for lambda
    else if (trimmedValue.startsWith("lambda")) {
      value = trimmedValue;
      displayValue = "<function>";
    }
    // Check for tuple
    else if (trimmedValue.startsWith("(") && trimmedValue.endsWith(")")) {
      value = trimmedValue;
      displayValue = trimmedValue;
    }
    // Try math evaluation
    else {
      const mathResult = evaluateMath(trimmedValue, state.variables);
      if (mathResult !== null) {
        value = mathResult;
        displayValue = String(mathResult);
      } else {
        // Might be a variable reference
        if (trimmedValue in state.variables) {
          value = state.variables[trimmedValue];
          displayValue = String(value);
        } else {
          value = trimmedValue;
          displayValue = trimmedValue;
        }
      }
    }
    
    const newVariables = { ...state.variables, [varName]: value };
    const output: ConsoleOutput = {
      id: generateId(),
      type: "assignment",
      content: `${varName} = ${displayValue}`,
      timestamp,
    };
    
    return {
      state: { 
        ...state, 
        variables: newVariables,
        outputs: [...state.outputs, output] 
      },
      output,
    };
  }
  
  // Handle method calls like list.append(), etc.
  const methodMatch = trimmedLine.match(/^(\w+)\.(\w+)\((.*)\)$/);
  if (methodMatch) {
    const [, varName, method, args] = methodMatch;
    
    if (varName in state.variables) {
      const currentValue = state.variables[varName];
      
      // Handle list methods
      if (Array.isArray(currentValue)) {
        if (method === "append") {
          const argValue = extractString(args.trim()) ?? parseFloat(args.trim()) ?? args.trim();
          const newList = [...currentValue, argValue];
          const newVariables = { ...state.variables, [varName]: newList };
          const output: ConsoleOutput = {
            id: generateId(),
            type: "info",
            content: `${varName}.append(${args}) → len=${newList.length}`,
            timestamp,
          };
          return {
            state: { ...state, variables: newVariables, outputs: [...state.outputs, output] },
            output,
          };
        }
      }
    }
    
    // Generic method call
    const output: ConsoleOutput = {
      id: generateId(),
      type: "info",
      content: `✓ ${varName}.${method}()`,
      timestamp,
    };
    return {
      state: { ...state, outputs: [...state.outputs, output] },
      output,
    };
  }
  
  // Default: show as executed
  const output: ConsoleOutput = {
    id: generateId(),
    type: "info",
    content: `✓ Executed`,
    timestamp,
  };
  return {
    state: { ...state, outputs: [...state.outputs, output] },
    output,
  };
};

/**
 * Clear the console outputs
 */
export const clearConsole = (state: SimulatorState): SimulatorState => ({
  ...state,
  outputs: [],
});

/**
 * Reset entire simulator state
 */
export const resetSimulator = (): SimulatorState => createSimulatorState();
