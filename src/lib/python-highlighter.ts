// ============================================
// Python Syntax Highlighter
// Lightweight regex tokenizer for Sproutsly theme
// ============================================

export type TokenType =
  | "keyword"
  | "builtin"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "punctuation"
  | "function"
  | "parameter"
  | "text";

export interface Token {
  type: TokenType;
  value: string;
  start: number;
  end: number;
}

// Python keywords
const KEYWORDS = new Set([
  "False", "None", "True", "and", "as", "assert", "async", "await",
  "break", "class", "continue", "def", "del", "elif", "else", "except",
  "finally", "for", "from", "global", "if", "import", "in", "is",
  "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try",
  "while", "with", "yield",
]);

// Python built-in functions
const BUILTINS = new Set([
  "abs", "all", "any", "bin", "bool", "bytes", "callable", "chr",
  "dict", "dir", "divmod", "enumerate", "eval", "exec", "filter",
  "float", "format", "frozenset", "getattr", "globals", "hasattr",
  "hash", "help", "hex", "id", "input", "int", "isinstance", "issubclass",
  "iter", "len", "list", "locals", "map", "max", "min", "next", "object",
  "oct", "open", "ord", "pow", "print", "property", "range", "repr",
  "reversed", "round", "set", "setattr", "slice", "sorted", "staticmethod",
  "str", "sum", "super", "tuple", "type", "vars", "zip",
]);

/**
 * Tokenize a line of Python code
 */
export function tokenizePython(code: string): Token[] {
  const tokens: Token[] = [];
  let pos = 0;

  while (pos < code.length) {
    let matched = false;

    // Skip whitespace (but preserve it as text)
    const wsMatch = code.slice(pos).match(/^(\s+)/);
    if (wsMatch) {
      tokens.push({
        type: "text",
        value: wsMatch[1],
        start: pos,
        end: pos + wsMatch[1].length,
      });
      pos += wsMatch[1].length;
      continue;
    }

    // Comments
    if (code[pos] === "#") {
      const rest = code.slice(pos);
      tokens.push({
        type: "comment",
        value: rest,
        start: pos,
        end: code.length,
      });
      break;
    }

    // Strings (single, double, f-strings)
    const stringMatch = code.slice(pos).match(
      /^(f?r?"""[\s\S]*?"""|f?r?'''[\s\S]*?'''|f?r?"(?:[^"\\]|\\.)*"|f?r?'(?:[^'\\]|\\.)*')/
    );
    if (stringMatch) {
      tokens.push({
        type: "string",
        value: stringMatch[1],
        start: pos,
        end: pos + stringMatch[1].length,
      });
      pos += stringMatch[1].length;
      matched = true;
      continue;
    }

    // Numbers (int, float, hex, binary)
    const numMatch = code.slice(pos).match(
      /^(0[xX][0-9a-fA-F]+|0[bB][01]+|0[oO][0-7]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)/
    );
    if (numMatch) {
      tokens.push({
        type: "number",
        value: numMatch[1],
        start: pos,
        end: pos + numMatch[1].length,
      });
      pos += numMatch[1].length;
      matched = true;
      continue;
    }

    // Identifiers (keywords, builtins, functions, variables)
    const idMatch = code.slice(pos).match(/^([a-zA-Z_][a-zA-Z0-9_]*)/);
    if (idMatch) {
      const word = idMatch[1];
      let type: TokenType = "text";

      if (KEYWORDS.has(word)) {
        type = "keyword";
      } else if (BUILTINS.has(word)) {
        type = "builtin";
      } else if (code[pos + word.length] === "(") {
        type = "function";
      } else if (word === "self" || word === "cls") {
        type = "parameter";
      }

      tokens.push({
        type,
        value: word,
        start: pos,
        end: pos + word.length,
      });
      pos += word.length;
      matched = true;
      continue;
    }

    // Operators
    const opMatch = code.slice(pos).match(
      /^(==|!=|<=|>=|<|>|\+=|-=|\*=|\/=|%=|\*\*=|\/\/=|&=|\|=|\^=|>>=|<<=|@=|\+|-|\*\*|\/\/|\/|%|@|&|\||\^|~|<<|>>)/
    );
    if (opMatch) {
      tokens.push({
        type: "operator",
        value: opMatch[1],
        start: pos,
        end: pos + opMatch[1].length,
      });
      pos += opMatch[1].length;
      matched = true;
      continue;
    }

    // Punctuation
    const punctMatch = code.slice(pos).match(/^([()[\]{},.:;=])/);
    if (punctMatch) {
      tokens.push({
        type: "punctuation",
        value: punctMatch[1],
        start: pos,
        end: pos + punctMatch[1].length,
      });
      pos += punctMatch[1].length;
      matched = true;
      continue;
    }

    // Fallback: single character
    if (!matched) {
      tokens.push({
        type: "text",
        value: code[pos],
        start: pos,
        end: pos + 1,
      });
      pos++;
    }
  }

  return tokens;
}

/**
 * Get Tailwind CSS class for a token type (Sproutsly theme)
 */
export function getTokenColor(type: TokenType): string {
  switch (type) {
    case "keyword":
      return "text-indigo-400"; // def, class, return, if
    case "builtin":
      return "text-purple-400"; // print, len, range
    case "string":
      return "text-emerald-400"; // "text"
    case "number":
      return "text-amber-400"; // 42, 3.14
    case "comment":
      return "text-slate-500"; // # note
    case "operator":
      return "text-pink-400"; // +, -, *, ==
    case "punctuation":
      return "text-slate-400"; // (, ), :, ,
    case "function":
      return "text-cyan-400"; // user-defined functions
    case "parameter":
      return "text-orange-400"; // self, cls
    default:
      return "text-slate-200"; // base text
  }
}

/**
 * Render a line of Python code as an array of colored spans
 * Returns an array of { text, className } objects
 */
export function highlightLine(code: string): { text: string; className: string }[] {
  if (code.length === 0) {
    // Empty line - render a single space for cursor visibility
    return [{ text: " ", className: "text-slate-200" }];
  }

  const tokens = tokenizePython(code);
  return tokens.map((token) => ({
    text: token.value,
    className: getTokenColor(token.type),
  }));
}

/**
 * Get individual characters with their colors for typing
 */
export function getCharactersWithColors(
  code: string
): { char: string; className: string }[] {
  if (code.length === 0) {
    return [{ char: " ", className: "text-slate-200" }];
  }

  const tokens = tokenizePython(code);
  const chars: { char: string; className: string }[] = [];

  for (const token of tokens) {
    const color = getTokenColor(token.type);
    for (const char of token.value) {
      chars.push({ char, className: color });
    }
  }

  return chars;
}
