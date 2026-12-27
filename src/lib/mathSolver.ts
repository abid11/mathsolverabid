/**
 * Safe, self-written client-side expression parser and linear/quadratic solver.
 * Never uses eval(), new Function(), or dynamic code execution.
 */

export type AngleUnit = 'deg' | 'rad';

export interface SolveStep {
  title: string;
  expression: string;
  explanation?: string;
}

export interface QuadraticDetails {
  a: number;
  b: number;
  c: number;
  discriminant: number;
  nature: 'two-real' | 'one-repeated' | 'two-complex';
  root1: string;
  root2: string;
  numericRoots: number[];
  vertex: { x: number; y: number };
}

export interface LinearDetails {
  slope: number;
  intercept: number;
  root: number;
}

export interface SolveSuccess {
  ok: true;
  kind: 'arithmetic' | 'linear' | 'quadratic' | 'identity' | 'contradiction';
  originalInput: string;
  normalizedInput: string;
  variable?: string;
  answer: string;
  simplified: string;
  steps: SolveStep[];
  quadratic?: QuadraticDetails;
  linear?: LinearDetails;
  verification?: string;
  angleUnit: AngleUnit;
}

export interface SolveError {
  ok: false;
  error: string;
  hint?: string;
}

export type SolveResult = SolveSuccess | SolveError;

type TokenType = 'number' | 'ident' | 'op' | 'lparen' | 'rparen' | 'bang' | 'percent';

interface Token {
  type: TokenType;
  value: string;
  numValue?: number;
  pos: number;
}

class MathParseError extends Error {
  hint?: string;
  constructor(message: string, hint?: string) {
    super(message);
    this.name = 'MathParseError';
    this.hint = hint;
  }
}

const KNOWN_FUNCTIONS = new Set(['sqrt', 'sin', 'cos', 'tan', 'log', 'ln', 'abs']);
const KNOWN_CONSTANTS = new Set(['pi', 'e']);

const EPS = 1e-10;

function cleanZero(n: number): number {
  if (Math.abs(n) < EPS) return 0;
  // Snap values very close to integers or clean floats
  const rounded = Math.round(n * 1e12) / 1e12;
  if (Math.abs(rounded - Math.round(rounded)) < 1e-11) {
    return Math.round(rounded);
  }
  return rounded;
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) {
    if (Number.isNaN(n)) return 'Undefined';
    return n > 0 ? '∞' : '-∞';
  }
  const v = cleanZero(n);
  if (Object.is(v, -0)) return '0';
  if (Number.isInteger(v)) {
    if (Math.abs(v) >= 1e15) {
      return v.toExponential(6).replace(/\.?0+e/, 'e');
    }
    return String(v);
  }
  if (Math.abs(v) >= 1e12 || (Math.abs(v) > 0 && Math.abs(v) < 1e-7)) {
    return v.toExponential(6).replace(/\.?0+e/, 'e');
  }
  // Format with up to 8 decimal places, trimming trailing zeros
  return Number(v.toFixed(8)).toString();
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function toExactFraction(value: number, maxDen = 1000): string | null {
  const v = cleanZero(value);
  if (!Number.isFinite(v) || Number.isInteger(v)) return null;
  let bestNum = 0;
  let bestDen = 1;
  let bestErr = Math.abs(v);
  for (let den = 2; den <= maxDen; den++) {
    const num = Math.round(v * den);
    const err = Math.abs(v - num / den);
    if (err < 1e-9 && err < bestErr) {
      bestErr = err;
      bestNum = num;
      bestDen = den;
      break;
    }
  }
  if (bestErr < 1e-9 && bestDen > 1) {
    const g = gcd(bestNum, bestDen);
    const n = bestNum / g;
    const d = bestDen / g;
    return `${n}/${d}`;
  }
  return null;
}

function formatNumberWithFraction(n: number): string {
  const dec = formatNumber(n);
  const frac = toExactFraction(n, 200);
  if (frac && !Number.isInteger(cleanZero(n))) {
    return `${dec} (${frac})`;
  }
  return dec;
}

function formatTermCoeff(coeff: number, variablePower: string, isFirst: boolean): string {
  const v = cleanZero(coeff);
  if (v === 0) return '';
  const abs = Math.abs(v);
  const sign = isFirst ? (v < 0 ? '-' : '') : v < 0 ? ' - ' : ' + ';
  if (variablePower === '') {
    return `${sign}${formatNumber(abs)}`;
  }
  const coeffStr = abs === 1 ? '' : formatNumber(abs);
  return `${sign}${coeffStr}${variablePower}`;
}

function formatQuadratic(a: number, b: number, c: number, variable: string): string {
  const parts: string[] = [];
  const t2 = formatTermCoeff(a, `${variable}^2`, parts.length === 0);
  if (t2) parts.push(t2);
  const t1 = formatTermCoeff(b, variable, parts.length === 0);
  if (t1) parts.push(t1);
  const t0 = formatTermCoeff(c, '', parts.length === 0);
  if (t0) parts.push(t0);
  return parts.length > 0 ? parts.join('') : '0';
}

function factorial(n: number): number {
  const v = cleanZero(n);
  if (!Number.isFinite(v) || v < 0 || !Number.isInteger(v)) {
    throw new MathParseError(
      `Cannot calculate factorial of ${formatNumber(n)}.`,
      'Factorial (!) only works with non-negative whole numbers like 0!, 5!, or (2+3)!.'
    );
  }
  if (v > 170) {
    throw new MathParseError(
      `Factorial of ${v} is too large to display accurately.`,
      'Try a whole number between 0 and 170.'
    );
  }
  let acc = 1;
  for (let i = 2; i <= v; i++) {
    acc *= i;
  }
  return acc;
}

function normalizeInputString(raw: string): string {
  let s = raw
    .trim()
    .replace(/×/g, '*')
    .replace(/·/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√\s*\(/g, 'sqrt(')
    .replace(/√\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\[/g, '(')
    .replace(/\]/g, ')')
    .replace(/\{/g, '(')
    .replace(/\}/g, ')');

  // Convert "15% of 200" or "12.5% of (40 + 60)" -> "(15/100)*(200)"
  s = s.replace(
    /(\d+(?:\.\d+)?)\s*%\s+of\s+/gi,
    '($1/100)*'
  );

  // Convert trailing "A + B%" / "A - B%" ONLY when standalone like "200 + 15%"
  // (Handled cleanly as exact intuitive shopping/percentage meaning: A * (1 + B/100)?)
  // Wait: mathematically in pure math calculators, 200 + 15% can be ambiguous (200.15 vs 230).
  // Converting standalone percentage literals inside tokenizer as (value / 100) is unambiguous and standard.
  return s;
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(input[i + 1] ?? ''))) {
      const start = i;
      let dotCount = 0;
      while (i < input.length && (/[0-9]/.test(input[i]) || input[i] === '.')) {
        if (input[i] === '.') dotCount++;
        i++;
      }
      if (dotCount > 1) {
        throw new MathParseError(
          `Invalid number "${input.slice(start, i)}" with multiple decimal points.`,
          'Check that each decimal number contains only one dot.'
        );
      }
      const rawNum = input.slice(start, i);
      const val = Number(rawNum);
      if (!Number.isFinite(val)) {
        throw new MathParseError(`Number "${rawNum}" is outside the supported range.`);
      }
      tokens.push({ type: 'number', value: rawNum, numValue: val, pos: start });
      continue;
    }

    if (/[a-zA-Z]/.test(ch)) {
      const start = i;
      while (i < input.length && /[a-zA-Z]/.test(input[i])) {
        i++;
      }
      const word = input.slice(start, i);
      const lower = word.toLowerCase();

      // Match known functions or constants cleanly
      if (KNOWN_FUNCTIONS.has(lower) || KNOWN_CONSTANTS.has(lower)) {
        tokens.push({ type: 'ident', value: lower, pos: start });
      } else if (word.length === 1) {
        tokens.push({ type: 'ident', value: lower, pos: start });
      } else {
        // Support sequences like "pix" -> "pi", "x", or "xy" if needed,
        // or prefix check for functions/constants glued together (e.g. "xsin", "2pi" already split)
        let cursor = 0;
        while (cursor < lower.length) {
          const rest = lower.slice(cursor);
          const fnMatch = ['sqrt', 'sin', 'cos', 'tan', 'log', 'ln', 'abs'].find((f) =>
            rest.startsWith(f)
          );
          if (fnMatch) {
            tokens.push({ type: 'ident', value: fnMatch, pos: start + cursor });
            cursor += fnMatch.length;
            continue;
          }
          if (rest.startsWith('pi')) {
            tokens.push({ type: 'ident', value: 'pi', pos: start + cursor });
            cursor += 2;
            continue;
          }
          tokens.push({ type: 'ident', value: rest[0], pos: start + cursor });
          cursor += 1;
        }
      }
      continue;
    }

    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      tokens.push({ type: 'op', value: ch, pos: i });
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen', value: ch, pos: i });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen', value: ch, pos: i });
      i++;
      continue;
    }
    if (ch === '!') {
      tokens.push({ type: 'bang', value: ch, pos: i });
      i++;
      continue;
    }
    if (ch === '%') {
      tokens.push({ type: 'percent', value: ch, pos: i });
      i++;
      continue;
    }

    throw new MathParseError(
      `Unsupported character "${ch}" found in your expression.`,
      'Use numbers, +, -, *, /, ^, parentheses, %, !, or functions like sqrt, sin, cos, tan, log, ln, abs.'
    );
  }

  return insertImplicitMultiplication(tokens);
}

function isValueEnd(t: Token): boolean {
  if (t.type === 'number' || t.type === 'rparen' || t.type === 'bang' || t.type === 'percent') {
    return true;
  }
  if (t.type === 'ident') {
    return !KNOWN_FUNCTIONS.has(t.value);
  }
  return false;
}

function isValueStart(t: Token): boolean {
  return t.type === 'number' || t.type === 'lparen' || t.type === 'ident';
}

function insertImplicitMultiplication(raw: Token[]): Token[] {
  const result: Token[] = [];
  for (let i = 0; i < raw.length; i++) {
    const curr = raw[i];
    if (result.length > 0) {
      const prev = result[result.length - 1];
      if (isValueEnd(prev) && isValueStart(curr)) {
        result.push({ type: 'op', value: '*', pos: curr.pos });
      }
    }
    result.push(curr);
  }
  return result;
}

// AST nodes for clean step-by-step evaluation and polynomial reduction
type AstNode =
  | { kind: 'number'; value: number }
  | { kind: 'const'; name: 'pi' | 'e' }
  | { kind: 'var'; name: string }
  | { kind: 'unary'; op: '+' | '-'; arg: AstNode }
  | { kind: 'postfix'; op: '!' | '%'; arg: AstNode }
  | { kind: 'binary'; op: '+' | '-' | '*' | '/' | '^'; left: AstNode; right: AstNode }
  | { kind: 'call'; fn: string; arg: AstNode };

class Parser {
  private tokens: Token[];
  private pos = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private consume(): Token {
    const t = this.tokens[this.pos];
    this.pos++;
    return t;
  }

  parse(): AstNode {
    if (this.tokens.length === 0) {
      throw new MathParseError('Please enter a mathematical expression or equation.');
    }
    const node = this.parseAddSub();
    if (this.pos < this.tokens.length) {
      const stray = this.tokens[this.pos];
      if (stray.type === 'rparen') {
        throw new MathParseError(
          'Extra closing parenthesis ")" found.',
          'Make sure every closing parenthesis has a matching opening parenthesis "(".'
        );
      }
      throw new MathParseError(
        `Unexpected "${stray.value}" in expression.`,
        'Check for missing operators or misplaced symbols.'
      );
    }
    return node;
  }

  private parseAddSub(): AstNode {
    let left = this.parseMulDiv();
    while (this.peek()?.type === 'op' && (this.peek()!.value === '+' || this.peek()!.value === '-')) {
      const op = this.consume().value as '+' | '-';
      const right = this.parseMulDiv();
      left = { kind: 'binary', op, left, right };
    }
    return left;
  }

  private parseMulDiv(): AstNode {
    let left = this.parseUnary();
    while (this.peek()?.type === 'op' && (this.peek()!.value === '*' || this.peek()!.value === '/')) {
      const op = this.consume().value as '*' | '/';
      const right = this.parseUnary();
      left = { kind: 'binary', op, left, right };
    }
    return left;
  }

  private parseUnary(): AstNode {
    const t = this.peek();
    if (t?.type === 'op' && (t.value === '+' || t.value === '-')) {
      const op = this.consume().value as '+' | '-';
      const arg = this.parseUnary();
      return { kind: 'unary', op, arg };
    }
    return this.parsePower();
  }

  private parsePower(): AstNode {
    const base = this.parsePostfix();
    if (this.peek()?.type === 'op' && this.peek()!.value === '^') {
      this.consume();
      // Right-associative power; allow unary sign in exponent like 2^-3
      const exp = this.parseUnary();
      return { kind: 'binary', op: '^', left: base, right: exp };
    }
    return base;
  }

  private parsePostfix(): AstNode {
    let node = this.parsePrimary();
    while (true) {
      const t = this.peek();
      if (t?.type === 'bang') {
        this.consume();
        node = { kind: 'postfix', op: '!', arg: node };
      } else if (t?.type === 'percent') {
        this.consume();
        node = { kind: 'postfix', op: '%', arg: node };
      } else {
        break;
      }
    }
    return node;
  }

  private parsePrimary(): AstNode {
    const t = this.peek();
    if (!t) {
      throw new MathParseError(
        'Expression ended unexpectedly.',
        'Check if there is a missing number or expression after an operator.'
      );
    }

    if (t.type === 'number') {
      this.consume();
      return { kind: 'number', value: t.numValue! };
    }

    if (t.type === 'lparen') {
      this.consume();
      if (this.peek()?.type === 'rparen') {
        throw new MathParseError('Empty parentheses "()" are not valid.');
      }
      const expr = this.parseAddSub();
      if (this.peek()?.type !== 'rparen') {
        throw new MathParseError(
          'Missing closing parenthesis ")".',
          'Add ")" to match every opening parenthesis "(".'
        );
      }
      this.consume();
      return expr;
    }

    if (t.type === 'ident') {
      this.consume();
      if (t.value === 'pi' || t.value === 'e') {
        return { kind: 'const', name: t.value };
      }
      if (KNOWN_FUNCTIONS.has(t.value)) {
        const next = this.peek();
        if (!next) {
          throw new MathParseError(
            `Function "${t.value}" needs an argument.`,
            `Try writing ${t.value}(9) or ${t.value}(30).`
          );
        }
        let arg: AstNode;
        if (next.type === 'lparen') {
          arg = this.parsePrimary();
        } else {
          // Support shorthand like sqrt144 or sin30
          arg = this.parsePower();
        }
        return { kind: 'call', fn: t.value, arg };
      }
      // Single-letter algebraic variable
      return { kind: 'var', name: t.value };
    }

    if (t.type === 'op') {
      throw new MathParseError(
        `Unexpected operator "${t.value}".`,
        'Check for double operators like "++" or "*/", or a missing number.'
      );
    }

    throw new MathParseError(`Unexpected symbol "${t.value}".`);
  }
}

function collectVariables(node: AstNode, found: Set<string>): void {
  switch (node.kind) {
    case 'var':
      found.add(node.name);
      break;
    case 'unary':
    case 'postfix':
    case 'call':
      collectVariables(node.arg, found);
      break;
    case 'binary':
      collectVariables(node.left, found);
      collectVariables(node.right, found);
      break;
    default:
      break;
  }
}

function astToString(node: AstNode): string {
  switch (node.kind) {
    case 'number':
      return formatNumber(node.value);
    case 'const':
      return node.name === 'pi' ? 'π' : 'e';
    case 'var':
      return node.name;
    case 'unary': {
      const inner = astToString(node.arg);
      if (node.arg.kind === 'binary') return `${node.op}(${inner})`;
      return `${node.op}${inner}`;
    }
    case 'postfix': {
      const inner = astToString(node.arg);
      if (node.arg.kind === 'binary' || node.arg.kind === 'unary') return `(${inner})${node.op}`;
      return `${inner}${node.op}`;
    }
    case 'call':
      return `${node.fn}(${astToString(node.arg)})`;
    case 'binary': {
      const lPrec = precedence(node.left);
      const rPrec = precedence(node.right);
      const myPrec = precedence(node);
      const leftStr =
        node.left.kind === 'binary' && (lPrec < myPrec || (node.op === '^' && lPrec === myPrec))
          ? `(${astToString(node.left)})`
          : astToString(node.left);
      const rightStr =
        node.right.kind === 'binary' &&
        (rPrec < myPrec || (rPrec === myPrec && (node.op === '-' || node.op === '/')))
          ? `(${astToString(node.right)})`
          : astToString(node.right);
      const opDisplay = node.op === '*' ? ' × ' : node.op === '/' ? ' ÷ ' : node.op === '^' ? '^' : ` ${node.op} `;
      return `${leftStr}${opDisplay}${rightStr}`;
    }
  }
}

function precedence(node: AstNode): number {
  if (node.kind !== 'binary') return 10;
  if (node.op === '+' || node.op === '-') return 1;
  if (node.op === '*' || node.op === '/') return 2;
  if (node.op === '^') return 3;
  return 10;
}

function evalFunction(fn: string, arg: number, angleUnit: AngleUnit): number {
  switch (fn) {
    case 'sqrt':
      if (arg < 0) {
        throw new MathParseError(
          `Cannot take the real square root of a negative number (${formatNumber(arg)}).`,
          'Enter a non-negative number inside sqrt(...).'
        );
      }
      return Math.sqrt(arg);
    case 'abs':
      return Math.abs(arg);
    case 'log':
      if (arg <= 0) {
        throw new MathParseError(
          `log(${formatNumber(arg)}) is undefined for zero or negative numbers.`,
          'Base-10 logarithm requires a positive input.'
        );
      }
      return Math.log10(arg);
    case 'ln':
      if (arg <= 0) {
        throw new MathParseError(
          `ln(${formatNumber(arg)}) is undefined for zero or negative numbers.`,
          'Natural logarithm requires a positive input.'
        );
      }
      return Math.log(arg);
    case 'sin': {
      const rad = angleUnit === 'deg' ? (arg * Math.PI) / 180 : arg;
      return cleanZero(Math.sin(rad));
    }
    case 'cos': {
      const rad = angleUnit === 'deg' ? (arg * Math.PI) / 180 : arg;
      return cleanZero(Math.cos(rad));
    }
    case 'tan': {
      if (angleUnit === 'deg') {
        const mod = ((arg % 180) + 180) % 180;
        if (Math.abs(mod - 90) < 1e-9) {
          throw new MathParseError(
            `tan(${formatNumber(arg)}°) is undefined.`,
            'Tangent has a vertical asymptote at 90°, 270°, and every odd multiple of 90°.'
          );
        }
        return cleanZero(Math.tan((arg * Math.PI) / 180));
      }
      const c = Math.cos(arg);
      if (Math.abs(c) < 1e-12) {
        throw new MathParseError(
          `tan(${formatNumber(arg)}) is undefined.`,
          'Tangent is undefined where cos(x) = 0.'
        );
      }
      return cleanZero(Math.tan(arg));
    }
    default:
      throw new MathParseError(`Unsupported function "${fn}".`);
  }
}

function evalAstNumeric(
  node: AstNode,
  angleUnit: AngleUnit,
  steps: SolveStep[]
): number {
  switch (node.kind) {
    case 'number':
      return node.value;
    case 'const': {
      const val = node.name === 'pi' ? Math.PI : Math.E;
      return val;
    }
    case 'var':
      throw new MathParseError(
        `Unexpected variable "${node.name}" without an equals sign.`,
        `To solve for ${node.name}, enter an equation such as 2${node.name}+5=15.`
      );
    case 'unary': {
      const val = evalAstNumeric(node.arg, angleUnit, steps);
      return node.op === '-' ? -val : val;
    }
    case 'postfix': {
      const val = evalAstNumeric(node.arg, angleUnit, steps);
      if (node.op === '!') {
        const res = factorial(val);
        steps.push({
          title: 'Evaluate factorial',
          expression: `${formatNumber(val)}! = ${formatNumber(res)}`,
        });
        return res;
      }
      const res = val / 100;
      steps.push({
        title: 'Convert percentage to decimal',
        expression: `${formatNumber(val)}% = ${formatNumber(res)}`,
      });
      return res;
    }
    case 'call': {
      const argVal = evalAstNumeric(node.arg, angleUnit, steps);
      const res = evalFunction(node.fn, argVal, angleUnit);
      const unitLabel =
        (node.fn === 'sin' || node.fn === 'cos' || node.fn === 'tan') && angleUnit === 'deg'
          ? '°'
          : '';
      steps.push({
        title: `Evaluate ${node.fn}`,
        expression: `${node.fn}(${formatNumber(argVal)}${unitLabel}) = ${formatNumber(res)}`,
      });
      return res;
    }
    case 'binary': {
      const left = evalAstNumeric(node.left, angleUnit, steps);
      const right = evalAstNumeric(node.right, angleUnit, steps);
      let res: number;
      if (node.op === '+') {
        res = left + right;
      } else if (node.op === '-') {
        res = left - right;
      } else if (node.op === '*') {
        res = left * right;
      } else if (node.op === '/') {
        if (Math.abs(right) < 1e-15) {
          throw new MathParseError(
            'Division by zero is undefined.',
            'Check your denominator to make sure it does not evaluate to 0.'
          );
        }
        res = left / right;
      } else {
        if (left < 0 && !Number.isInteger(cleanZero(right))) {
          throw new MathParseError(
            `Cannot raise a negative number (${formatNumber(left)}) to a non-integer power (${formatNumber(right)}).`,
            'Use a whole-number exponent or a non-negative base.'
          );
        }
        res = Math.pow(left, right);
        if (!Number.isFinite(res)) {
          throw new MathParseError('Result is too large or undefined to calculate.');
        }
      }

      const opName =
        node.op === '^'
          ? 'Evaluate exponent'
          : node.op === '*'
          ? 'Multiply'
          : node.op === '/'
          ? 'Divide'
          : node.op === '+'
          ? 'Add'
          : 'Subtract';
      const opSym = node.op === '*' ? '×' : node.op === '/' ? '÷' : node.op;
      steps.push({
        title: opName,
        expression: `${formatNumber(left)} ${opSym} ${formatNumber(right)} = ${formatNumber(res)}`,
      });
      return res;
    }
  }
}

// Polynomial arithmetic over degree <= 2: c2*x^2 + c1*x + c0
interface Poly {
  c0: number;
  c1: number;
  c2: number;
}

function isConstantPoly(p: Poly): boolean {
  return Math.abs(p.c1) < EPS && Math.abs(p.c2) < EPS;
}

function evalAstPoly(node: AstNode, variable: string, angleUnit: AngleUnit): Poly {
  switch (node.kind) {
    case 'number':
      return { c0: node.value, c1: 0, c2: 0 };
    case 'const':
      return { c0: node.name === 'pi' ? Math.PI : Math.E, c1: 0, c2: 0 };
    case 'var':
      if (node.name !== variable) {
        throw new MathParseError(
          `Found more than one variable (${variable} and ${node.name}).`,
          'Enter an equation with a single variable such as x.'
        );
      }
      return { c0: 0, c1: 1, c2: 0 };
    case 'unary': {
      const p = evalAstPoly(node.arg, variable, angleUnit);
      return node.op === '-' ? { c0: -p.c0, c1: -p.c1, c2: -p.c2 } : p;
    }
    case 'postfix': {
      const p = evalAstPoly(node.arg, variable, angleUnit);
      if (!isConstantPoly(p)) {
        throw new MathParseError(
          `Cannot apply "${node.op}" to an expression containing ${variable}.`,
          'Factorials and percentage suffixes are supported on constant numbers.'
        );
      }
      if (node.op === '!') return { c0: factorial(p.c0), c1: 0, c2: 0 };
      return { c0: p.c0 / 100, c1: 0, c2: 0 };
    }
    case 'call': {
      const p = evalAstPoly(node.arg, variable, angleUnit);
      if (!isConstantPoly(p)) {
        throw new MathParseError(
          `Equations with ${node.fn}(${variable}) are not supported yet.`,
          'Use linear or quadratic polynomial equations such as 2x+5=15 or x^2-5x+6=0.'
        );
      }
      return { c0: evalFunction(node.fn, p.c0, angleUnit), c1: 0, c2: 0 };
    }
    case 'binary': {
      const l = evalAstPoly(node.left, variable, angleUnit);
      const r = evalAstPoly(node.right, variable, angleUnit);
      if (node.op === '+') {
        return { c0: l.c0 + r.c0, c1: l.c1 + r.c1, c2: l.c2 + r.c2 };
      }
      if (node.op === '-') {
        return { c0: l.c0 - r.c0, c1: l.c1 - r.c1, c2: l.c2 - r.c2 };
      }
      if (node.op === '*') {
        // Check degree <= 2
        const c3 = l.c2 * r.c1 + l.c1 * r.c2;
        const c4 = l.c2 * r.c2;
        if (Math.abs(c3) > EPS || Math.abs(c4) > EPS) {
          throw new MathParseError(
            'This equation has degree higher than 2 (cubic or higher).',
            'This solver supports linear (degree 1) and quadratic (degree 2) equations.'
          );
        }
        return {
          c0: l.c0 * r.c0,
          c1: l.c0 * r.c1 + l.c1 * r.c0,
          c2: l.c0 * r.c2 + l.c1 * r.c1 + l.c2 * r.c0,
        };
      }
      if (node.op === '/') {
        if (!isConstantPoly(r)) {
          throw new MathParseError(
            `Dividing by an expression containing ${variable} is not supported.`,
            'Multiply both sides to write the equation in linear or quadratic form first.'
          );
        }
        if (Math.abs(r.c0) < 1e-15) {
          throw new MathParseError('Division by zero is undefined.');
        }
        return { c0: l.c0 / r.c0, c1: l.c1 / r.c0, c2: l.c2 / r.c0 };
      }
      // Power
      if (!isConstantPoly(r)) {
        throw new MathParseError(
          `Equations with ${variable} in the exponent are not supported yet.`,
          'Try a linear or quadratic equation like 2x+5=15 or x^2-5x+6=0.'
        );
      }
      if (isConstantPoly(l)) {
        if (l.c0 < 0 && !Number.isInteger(cleanZero(r.c0))) {
          throw new MathParseError('Cannot raise a negative number to a non-integer power.');
        }
        return { c0: Math.pow(l.c0, r.c0), c1: 0, c2: 0 };
      }
      const exp = cleanZero(r.c0);
      if (!Number.isInteger(exp) || exp < 0 || exp > 2) {
        throw new MathParseError(
          `Unsupported exponent (${formatNumber(exp)}) on variable ${variable}.`,
          'Only degree 1 and degree 2 polynomial equations (e.g. x and x^2) are supported.'
        );
      }
      if (exp === 0) return { c0: 1, c1: 0, c2: 0 };
      if (exp === 1) return l;
      // exp === 2
      if (Math.abs(l.c2) > EPS) {
        throw new MathParseError(
          'This equation produces a degree 4 term.',
          'Keep variable powers at degree 2 or lower (for example, (x+1)^2 = 9).'
        );
      }
      return {
        c0: l.c0 * l.c0,
        c1: 2 * l.c0 * l.c1,
        c2: l.c1 * l.c1,
      };
    }
  }
}

export function solveMath(rawInput: string, angleUnit: AngleUnit = 'deg'): SolveResult {
  const originalInput = rawInput.trim();
  if (!originalInput) {
    return {
      ok: false,
      error: 'Please enter a maths expression or equation to solve.',
      hint: 'Try 12*(3+4), 2x+5=15, or x^2-5x+6=0.',
    };
  }

  try {
    const normalized = normalizeInputString(originalInput);

    // Handle equations containing '='
    if (normalized.includes('=')) {
      const sides = normalized.split('=');
      if (sides.length !== 2) {
        return {
          ok: false,
          error: 'Equations can only contain one equals sign "=".',
          hint: 'Enter something like 2x+5=15 or x^2-5x+6=0.',
        };
      }
      const [rawLhs, rawRhs] = sides.map((s) => s.trim());
      if (!rawLhs || !rawRhs) {
        return {
          ok: false,
          error: 'Both sides of the equals sign need an expression.',
          hint: 'Make sure there is something before and after "=".',
        };
      }

      const lhsTokens = tokenize(rawLhs);
      const rhsTokens = tokenize(rawRhs);
      const lhsAst = new Parser(lhsTokens).parse();
      const rhsAst = new Parser(rhsTokens).parse();

      const vars = new Set<string>();
      collectVariables(lhsAst, vars);
      collectVariables(rhsAst, vars);

      if (vars.size > 1) {
        return {
          ok: false,
          error: `Found multiple variables (${Array.from(vars).join(', ')}).`,
          hint: 'Enter an equation with a single variable such as x.',
        };
      }

      const variable = vars.size === 1 ? Array.from(vars)[0] : 'x';
      const lhsPoly = evalAstPoly(lhsAst, variable, angleUnit);
      const rhsPoly = evalAstPoly(rhsAst, variable, angleUnit);

      const a = cleanZero(lhsPoly.c2 - rhsPoly.c2);
      const b = cleanZero(lhsPoly.c1 - rhsPoly.c1);
      const c = cleanZero(lhsPoly.c0 - rhsPoly.c0);

      const lhsStr = formatQuadratic(lhsPoly.c2, lhsPoly.c1, lhsPoly.c0, variable);
      const rhsStr = formatQuadratic(rhsPoly.c2, rhsPoly.c1, rhsPoly.c0, variable);
      const stdStr = formatQuadratic(a, b, c, variable);

      // No variable terms remain
      if (a === 0 && b === 0) {
        if (c === 0) {
          return {
            ok: true,
            kind: 'identity',
            originalInput,
            normalizedInput: normalized,
            variable: vars.size === 1 ? variable : undefined,
            answer: vars.size === 1 ? 'All real numbers' : 'True',
            simplified: `${lhsStr} = ${rhsStr}`,
            angleUnit,
            steps: [
              { title: 'Start with the equation', expression: `${astToString(lhsAst)} = ${astToString(rhsAst)}` },
              { title: 'Simplify both sides', expression: `${lhsStr} = ${rhsStr}` },
              { title: 'Subtract right side from left side', expression: '0 = 0', explanation: 'Both sides are identical for every value.' },
            ],
          };
        }
        return {
          ok: true,
          kind: 'contradiction',
          originalInput,
          normalizedInput: normalized,
          variable: vars.size === 1 ? variable : undefined,
          answer: vars.size === 1 ? 'No solution' : 'False',
          simplified: `${formatNumber(c)} = 0`,
          angleUnit,
          steps: [
            { title: 'Start with the equation', expression: `${astToString(lhsAst)} = ${astToString(rhsAst)}` },
            { title: 'Simplify both sides', expression: `${lhsStr} = ${rhsStr}` },
            {
              title: 'Subtract right side from left side',
              expression: `${formatNumber(c)} = 0`,
              explanation: 'This statement is never true, so the equation has no solution.',
            },
          ],
        };
      }

      // Linear equation: bx + c = 0
      if (a === 0) {
        const root = cleanZero(-c / b);
        const steps: SolveStep[] = [
          {
            title: 'Write down the equation',
            expression: `${astToString(lhsAst)} = ${astToString(rhsAst)}`,
          },
        ];

        if (lhsStr !== astToString(lhsAst) || rhsStr !== astToString(rhsAst)) {
          steps.push({
            title: 'Expand and simplify both sides',
            expression: `${lhsStr} = ${rhsStr}`,
          });
        }

        const rhsConst = cleanZero(-c);
        if (b !== 1 || c !== 0) {
          steps.push({
            title: 'Collect variable terms on the left and constants on the right',
            expression: `${formatQuadratic(0, b, 0, variable)} = ${formatNumber(rhsConst)}`,
            explanation:
              c !== 0
                ? `Move constant term ${c > 0 ? `+${formatNumber(c)}` : formatNumber(c)} across the equals sign.`
                : undefined,
          });
        }

        if (b !== 1) {
          steps.push({
            title: `Divide both sides by ${formatNumber(b)}`,
            expression: `${variable} = ${formatNumber(rhsConst)} ÷ ${formatNumber(b)}`,
          });
        }

        const formattedRoot = formatNumberWithFraction(root);
        steps.push({
          title: 'Final solution',
          expression: `${variable} = ${formattedRoot}`,
        });

        // Verification
        const checkLhs = cleanZero(lhsPoly.c2 * root * root + lhsPoly.c1 * root + lhsPoly.c0);
        const checkRhs = cleanZero(rhsPoly.c2 * root * root + rhsPoly.c1 * root + rhsPoly.c0);
        const verification = `LHS = ${formatNumber(checkLhs)}, RHS = ${formatNumber(checkRhs)}`;

        return {
          ok: true,
          kind: 'linear',
          originalInput,
          normalizedInput: normalized,
          variable,
          answer: `${variable} = ${formattedRoot}`,
          simplified: `${stdStr} = 0`,
          angleUnit,
          steps,
          verification,
          linear: {
            slope: b,
            intercept: c,
            root,
          },
        };
      }

      // Quadratic equation: ax^2 + bx + c = 0
      const disc = cleanZero(b * b - 4 * a * c);
      const vertexX = cleanZero(-b / (2 * a));
      const vertexY = cleanZero(a * vertexX * vertexX + b * vertexX + c);

      const steps: SolveStep[] = [
        {
          title: 'Write down the equation',
          expression: `${astToString(lhsAst)} = ${astToString(rhsAst)}`,
        },
        {
          title: 'Rewrite in standard quadratic form',
          expression: `${stdStr} = 0`,
          explanation: `Coefficients: a = ${formatNumber(a)}, b = ${formatNumber(b)}, c = ${formatNumber(c)}`,
        },
        {
          title: 'Calculate the discriminant (Δ = b² − 4ac)',
          expression: `Δ = (${formatNumber(b)})² − 4(${formatNumber(a)})(${formatNumber(c)}) = ${formatNumber(
            cleanZero(b * b)
          )} ${-4 * a * c >= 0 ? '+' : '−'} ${formatNumber(Math.abs(cleanZero(4 * a * c)))} = ${formatNumber(disc)}`,
          explanation:
            disc > 0
              ? 'Since Δ > 0, there are two distinct real roots.'
              : disc === 0
              ? 'Since Δ = 0, there is one repeated real root.'
              : 'Since Δ < 0, there are two complex conjugate roots.',
        },
      ];

      if (disc > 0) {
        const sqrtD = Math.sqrt(disc);
        const r1Raw = cleanZero((-b - sqrtD) / (2 * a));
        const r2Raw = cleanZero((-b + sqrtD) / (2 * a));
        const [low, high] = r1Raw <= r2Raw ? [r1Raw, r2Raw] : [r2Raw, r1Raw];

        const r1Str = formatNumberWithFraction(low);
        const r2Str = formatNumberWithFraction(high);

        steps.push({
          title: 'Apply the quadratic formula',
          expression: `${variable} = (−b ± √Δ) ÷ (2a) = (${formatNumber(cleanZero(-b))} ± √${formatNumber(disc)}) ÷ ${formatNumber(
            cleanZero(2 * a)
          )}`,
        });
        steps.push({
          title: 'Compute both roots',
          expression: `${variable}₁ = ${r1Str},   ${variable}₂ = ${r2Str}`,
        });

        const check1 = cleanZero(a * low * low + b * low + c);
        const check2 = cleanZero(a * high * high + b * high + c);
        const verification = `At ${variable} = ${formatNumber(low)}: ${formatNumber(check1)} = 0 · At ${variable} = ${formatNumber(high)}: ${formatNumber(check2)} = 0`;

        return {
          ok: true,
          kind: 'quadratic',
          originalInput,
          normalizedInput: normalized,
          variable,
          answer: `${variable} = ${formatNumber(low)} and ${variable} = ${formatNumber(high)}`,
          simplified: `${stdStr} = 0`,
          angleUnit,
          steps,
          verification,
          quadratic: {
            a,
            b,
            c,
            discriminant: disc,
            nature: 'two-real',
            root1: r1Str,
            root2: r2Str,
            numericRoots: [low, high],
            vertex: { x: vertexX, y: vertexY },
          },
        };
      }

      if (disc === 0) {
        const root = cleanZero(-b / (2 * a));
        const rStr = formatNumberWithFraction(root);
        steps.push({
          title: 'Apply the quadratic formula',
          expression: `${variable} = −b ÷ (2a) = ${formatNumber(cleanZero(-b))} ÷ ${formatNumber(cleanZero(2 * a))} = ${rStr}`,
          explanation: 'Both roots are equal (double root).',
        });
        const check = cleanZero(a * root * root + b * root + c);
        return {
          ok: true,
          kind: 'quadratic',
          originalInput,
          normalizedInput: normalized,
          variable,
          answer: `${variable} = ${rStr} (repeated root)`,
          simplified: `${stdStr} = 0`,
          angleUnit,
          steps,
          verification: `At ${variable} = ${formatNumber(root)}: ${formatNumber(check)} = 0`,
          quadratic: {
            a,
            b,
            c,
            discriminant: 0,
            nature: 'one-repeated',
            root1: rStr,
            root2: rStr,
            numericRoots: [root],
            vertex: { x: vertexX, y: vertexY },
          },
        };
      }

      // Complex roots
      const realPart = cleanZero(-b / (2 * a));
      const imagPart = cleanZero(Math.sqrt(Math.abs(disc)) / Math.abs(2 * a));
      const realStr = realPart === 0 ? '' : `${formatNumber(realPart)} `;
      const root1 = realPart === 0 ? `-${formatNumber(imagPart)}i` : `${realStr}- ${formatNumber(imagPart)}i`;
      const root2 = realPart === 0 ? `${formatNumber(imagPart)}i` : `${realStr}+ ${formatNumber(imagPart)}i`;

      steps.push({
        title: 'Apply the quadratic formula with imaginary unit i = √(−1)',
        expression: `${variable} = (${formatNumber(cleanZero(-b))} ± ${formatNumber(cleanZero(Math.sqrt(Math.abs(disc))))}i) ÷ ${formatNumber(
          cleanZero(2 * a)
        )}`,
      });
      steps.push({
        title: 'Simplify both complex roots',
        expression: `${variable}₁ = ${root1},   ${variable}₂ = ${root2}`,
      });

      return {
        ok: true,
        kind: 'quadratic',
        originalInput,
        normalizedInput: normalized,
        variable,
        answer: `${variable} = ${root2} and ${variable} = ${root1}`,
        simplified: `${stdStr} = 0`,
        angleUnit,
        steps,
        quadratic: {
          a,
          b,
          c,
          discriminant: disc,
          nature: 'two-complex',
          root1,
          root2,
          numericRoots: [],
          vertex: { x: vertexX, y: vertexY },
        },
      };
    }

    // Arithmetic expression evaluation
    const tokens = tokenize(normalized);
    const ast = new Parser(tokens).parse();

    const vars = new Set<string>();
    collectVariables(ast, vars);
    if (vars.size > 0) {
      const first = Array.from(vars)[0];
      return {
        ok: false,
        error: `This looks like an algebraic expression with "${first}", not an equation.`,
        hint: `Add an equals sign to solve it — for example, 2${first}+5=15 or ${first}^2-5${first}+6=0.`,
      };
    }

    const steps: SolveStep[] = [];
    const parsedDisplay = astToString(ast);
    const rawValue = evalAstNumeric(ast, angleUnit, steps);
    const finalVal = cleanZero(rawValue);

    if (!Number.isFinite(finalVal)) {
      return {
        ok: false,
        error: 'The result is outside the finite number range.',
        hint: 'Try smaller numbers or check for division by values close to zero.',
      };
    }

    const answerStr = formatNumber(finalVal);
    const exactFrac = toExactFraction(finalVal, 200);
    const allSteps: SolveStep[] = [
      {
        title: 'Parsed expression',
        expression: parsedDisplay,
      },
      ...steps,
    ];

    return {
      ok: true,
      kind: 'arithmetic',
      originalInput,
      normalizedInput: normalized,
      answer: answerStr,
      simplified: exactFrac ? `${answerStr} (${exactFrac})` : answerStr,
      steps: allSteps,
      angleUnit,
    };
  } catch (err) {
    if (err instanceof MathParseError) {
      return { ok: false, error: err.message, hint: err.hint };
    }
    return {
      ok: false,
      error: 'Could not understand that expression.',
      hint: 'Check your parentheses and operators. Example: 12*(3+4)^2 or 2x+5=15.',
    };
  }
}

export const EXAMPLE_PROBLEMS: Array<{ label: string; expr: string; kind: string }> = [
  { label: '12*(3+4)', expr: '12*(3+4)', kind: 'Arithmetic' },
  { label: '12*(3+4)^2', expr: '12*(3+4)^2', kind: 'Exponents' },
  { label: '2x+5=15', expr: '2x+5=15', kind: 'Linear' },
  { label: 'x^2-5x+6=0', expr: 'x^2-5x+6=0', kind: 'Quadratic' },
  { label: 'sqrt(144)', expr: 'sqrt(144)', kind: 'Root' },
  { label: '15% of 200', expr: '15% of 200', kind: 'Percent' },
  { label: 'sin(30)', expr: 'sin(30)', kind: 'Trig' },
  { label: '5!', expr: '5!', kind: 'Factorial' },
];
