import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Delete,
  History,
  Keyboard,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  EXAMPLE_PROBLEMS,
  formatNumber,
  solveMath,
  type AngleUnit,
  type SolveResult,
} from '../lib/mathSolver';
import {
  addHistoryEntry,
  clearHistoryStorage,
  loadHistory,
  type HistoryEntry,
} from '../lib/history';
import { EquationPlot } from './EquationPlot';

interface MathSolverToolProps {
  initialExpression?: string;
  onInitialConsumed?: () => void;
  focusTrigger?: number;
}

interface KeypadKey {
  label: string;
  insert?: string;
  action?: 'backspace' | 'clear' | 'solve';
  ariaLabel?: string;
  tone?: 'default' | 'op' | 'fn' | 'primary' | 'danger';
  colSpan?: number;
}

const KEYPAD_ROWS: KeypadKey[][] = [
  [
    { label: 'sin(', insert: 'sin(', tone: 'fn' },
    { label: 'cos(', insert: 'cos(', tone: 'fn' },
    { label: 'tan(', insert: 'tan(', tone: 'fn' },
    { label: '√(', insert: 'sqrt(', ariaLabel: 'Square root', tone: 'fn' },
    { label: '⌫', action: 'backspace', ariaLabel: 'Backspace', tone: 'danger' },
  ],
  [
    { label: 'log(', insert: 'log(', tone: 'fn' },
    { label: 'ln(', insert: 'ln(', tone: 'fn' },
    { label: 'abs(', insert: 'abs(', tone: 'fn' },
    { label: 'π', insert: 'pi', ariaLabel: 'Pi', tone: 'fn' },
    { label: 'e', insert: 'e', ariaLabel: 'Euler number e', tone: 'fn' },
  ],
  [
    { label: '(', insert: '(', tone: 'op' },
    { label: ')', insert: ')', tone: 'op' },
    { label: '^', insert: '^', ariaLabel: 'Exponent power', tone: 'op' },
    { label: '!', insert: '!', ariaLabel: 'Factorial', tone: 'op' },
    { label: '%', insert: '%', ariaLabel: 'Percent', tone: 'op' },
  ],
  [
    { label: '7', insert: '7' },
    { label: '8', insert: '8' },
    { label: '9', insert: '9' },
    { label: '÷', insert: '/', ariaLabel: 'Divide', tone: 'op' },
    { label: 'x', insert: 'x', ariaLabel: 'Variable x', tone: 'fn' },
  ],
  [
    { label: '4', insert: '4' },
    { label: '5', insert: '5' },
    { label: '6', insert: '6' },
    { label: '×', insert: '*', ariaLabel: 'Multiply', tone: 'op' },
    { label: '=', insert: '=', ariaLabel: 'Equals sign', tone: 'op' },
  ],
  [
    { label: '1', insert: '1' },
    { label: '2', insert: '2' },
    { label: '3', insert: '3' },
    { label: '−', insert: '-', ariaLabel: 'Subtract', tone: 'op' },
    { label: 'AC', action: 'clear', ariaLabel: 'Clear all', tone: 'danger' },
  ],
  [
    { label: '0', insert: '0' },
    { label: '.', insert: '.', ariaLabel: 'Decimal point' },
    { label: 'of', insert: ' of ', ariaLabel: 'Percentage of keyword', tone: 'fn' },
    { label: '+', insert: '+', ariaLabel: 'Add', tone: 'op' },
    { label: 'Solve', action: 'solve', tone: 'primary' },
  ],
];

const KIND_LABELS: Record<string, string> = {
  arithmetic: 'Arithmetic',
  linear: 'Linear Equation',
  quadratic: 'Quadratic Equation',
  identity: 'Identity',
  contradiction: 'No Solution',
};

export function MathSolverTool({
  initialExpression,
  onInitialConsumed,
  focusTrigger,
}: MathSolverToolProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [expression, setExpression] = useState<string>('x^2-5x+6=0');
  const [angleUnit, setAngleUnit] = useState<AngleUnit>('deg');
  const [result, setResult] = useState<SolveResult>(() => solveMath('x^2-5x+6=0', 'deg'));
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const [showKeypad, setShowKeypad] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  // Optional prefill when jumping from an article's "Try in Solver" link
  useEffect(() => {
    if (initialExpression) {
      setExpression(initialExpression);
      const solved = solveMath(initialExpression, angleUnit);
      setResult(solved);
      setHasInteracted(true);
      if (solved.ok) {
        setHistory((prev) =>
          addHistoryEntry(prev, {
            input: initialExpression,
            answer: solved.answer,
            kind: solved.kind,
            angleUnit,
          })
        );
      }
      onInitialConsumed?.();
    }
  }, [initialExpression, angleUnit, onInitialConsumed]);

  useEffect(() => {
    if (focusTrigger && focusTrigger > 0 && inputRef.current) {
      inputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      inputRef.current.focus();
    }
  }, [focusTrigger]);

  const runSolve = (exprToSolve: string, unit: AngleUnit = angleUnit, save = true) => {
    const trimmed = exprToSolve.trim();
    const solved = solveMath(trimmed, unit);
    setResult(solved);
    setHasInteracted(true);
    setCopied(false);

    if (save && solved.ok && trimmed.length > 0) {
      setHistory((prev) =>
        addHistoryEntry(prev, {
          input: trimmed,
          answer: solved.answer,
          kind: solved.kind,
          angleUnit: unit,
        })
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSolve(expression, angleUnit, true);
  };

  const handleAngleChange = (nextUnit: AngleUnit) => {
    setAngleUnit(nextUnit);
    if (expression.trim()) {
      runSolve(expression, nextUnit, hasInteracted);
    }
  };

  const handleExampleClick = (expr: string) => {
    setExpression(expr);
    runSolve(expr, angleUnit, true);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    setExpression('');
    setCopied(false);
    inputRef.current?.focus();
  };

  const insertAtCursor = (text: string) => {
    const el = inputRef.current;
    if (!el) {
      setExpression((prev) => prev + text);
      return;
    }
    const start = el.selectionStart ?? expression.length;
    const end = el.selectionEnd ?? expression.length;
    const next = expression.slice(0, start) + text + expression.slice(end);
    setExpression(next);
    requestAnimationFrame(() => {
      el.focus();
      const cursor = start + text.length;
      el.setSelectionRange(cursor, cursor);
    });
  };

  const handleBackspace = () => {
    const el = inputRef.current;
    if (!el) {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }
    const start = el.selectionStart ?? expression.length;
    const end = el.selectionEnd ?? expression.length;
    if (start !== end) {
      const next = expression.slice(0, start) + expression.slice(end);
      setExpression(next);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start, start);
      });
    } else if (start > 0) {
      const next = expression.slice(0, start - 1) + expression.slice(end);
      setExpression(next);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start - 1, start - 1);
      });
    }
  };

  const handleKeypadPress = (key: KeypadKey) => {
    if (key.action === 'backspace') {
      handleBackspace();
    } else if (key.action === 'clear') {
      handleClear();
    } else if (key.action === 'solve') {
      runSolve(expression, angleUnit, true);
    } else if (key.insert) {
      insertAtCursor(key.insert);
    }
  };

  const handleCopyResult = async () => {
    if (!result.ok) return;
    const textToCopy = `${result.originalInput} => ${result.answer}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback selection copy
      const temp = document.createElement('textarea');
      temp.value = textToCopy;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(temp);
      }
    }
  };

  const handleClearHistory = () => {
    clearHistoryStorage();
    setHistory([]);
  };

  const handleLoadHistory = (entry: HistoryEntry) => {
    setExpression(entry.input);
    setAngleUnit(entry.angleUnit);
    runSolve(entry.input, entry.angleUnit, false);
    inputRef.current?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-start">
      {/* Main Solver Deck */}
      <div className="lg:col-span-8 space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          {/* Toolbar row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Mode</span>
              <span aria-hidden="true">·</span>
              <span>Arithmetic, Linear &amp; Quadratic</span>
            </div>

            <div className="flex items-center gap-3">
              {/* Degrees / Radians segmented control */}
              <div
                role="group"
                aria-label="Angle unit"
                className="inline-flex items-center rounded-lg bg-slate-100 p-1"
              >
                <button
                  type="button"
                  onClick={() => handleAngleChange('deg')}
                  aria-pressed={angleUnit === 'deg'}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    angleUnit === 'deg'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  DEG
                </button>
                <button
                  type="button"
                  onClick={() => handleAngleChange('rad')}
                  aria-pressed={angleUnit === 'rad'}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    angleUnit === 'rad'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  RAD
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowKeypad((prev) => !prev)}
                aria-expanded={showKeypad}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showKeypad ? 'Hide Keys' : 'Keypad'}</span>
              </button>
            </div>
          </div>

          {/* Expression Form */}
          <form onSubmit={handleSubmit} className="mt-4" noValidate>
            <label
              htmlFor="math-expression-input"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Enter an expression or equation
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  id="math-expression-input"
                  type="text"
                  value={expression}
                  onChange={(e) => setExpression(e.target.value)}
                  placeholder="e.g. 12*(3+4)^2, 2x+5=15, or x^2-5x+6=0"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-describedby="solver-input-help"
                  className="font-math h-13 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 pr-11 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
                {expression && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear expression"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="inline-flex h-13 flex-1 sm:flex-none items-center justify-center rounded-xl bg-sky-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-sky-700 active:scale-[0.98] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                >
                  Solve
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex h-13 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  Clear
                </button>
              </div>
            </div>
            <p id="solver-input-help" className="mt-2 text-xs text-slate-500">
              Supports <span className="font-math">+ − × ÷ ^ ( )</span>, decimals,{' '}
              <span className="font-math">pi</span>, <span className="font-math">e</span>,{' '}
              <span className="font-math">sqrt</span>, <span className="font-math">sin/cos/tan</span>,{' '}
              <span className="font-math">log</span>, <span className="font-math">ln</span>,{' '}
              <span className="font-math">abs</span>, <span className="font-math">!</span>, and{' '}
              <span className="font-math">15% of 200</span>.
            </p>
          </form>

          {/* Clickable example chips */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <span className="block text-xs font-medium text-slate-500 mb-2">
              Try an example
            </span>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_PROBLEMS.map((ex) => {
                const isSelected = expression.trim() === ex.expr;
                return (
                  <button
                    key={ex.expr}
                    type="button"
                    onClick={() => handleExampleClick(ex.expr)}
                    className={`font-math inline-flex h-9 items-center rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {ex.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result Output Panel */}
        <div
          aria-live="polite"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
        >
          {!result.ok ? (
            <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-rose-900">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">Check your input</p>
                <p className="mt-1 text-sm text-rose-800">{result.error}</p>
                {result.hint && (
                  <p className="mt-1.5 text-xs text-rose-700">{result.hint}</p>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Prominent Final Answer */}
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-emerald-700">Answer Ready</span>
                    <span aria-hidden="true">·</span>
                    <span>{KIND_LABELS[result.kind] || result.kind}</span>
                    {result.kind === 'arithmetic' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{result.angleUnit === 'deg' ? 'Degrees' : 'Radians'}</span>
                      </>
                    )}
                  </div>
                  <div className="font-math mt-2 break-words text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    {result.answer}
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    Simplified form:{' '}
                    <span className="font-math font-medium text-slate-900">{result.simplified}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy result</span>
                    </>
                  )}
                </button>
              </div>

              {/* Quadratic Discriminant & Roots Summary */}
              {result.quadratic && (
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="text-xs text-slate-500">Discriminant (Δ = b² − 4ac)</div>
                    <div className="font-math mt-1 text-lg font-semibold text-slate-900">
                      {formatNumber(result.quadratic.discriminant)}
                    </div>
                    <div className="mt-1 text-xs text-slate-600">
                      {result.quadratic.nature === 'two-real'
                        ? 'Two distinct real roots'
                        : result.quadratic.nature === 'one-repeated'
                        ? 'One repeated real root'
                        : 'Two complex roots'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="text-xs text-slate-500">Root 1 ({result.variable}₁)</div>
                    <div className="font-math mt-1 text-lg font-semibold text-slate-900">
                      {result.quadratic.root1}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="text-xs text-slate-500">Root 2 ({result.variable}₂)</div>
                    <div className="font-math mt-1 text-lg font-semibold text-slate-900">
                      {result.quadratic.root2}
                    </div>
                  </div>
                </div>
              )}

              {/* Step-by-step working */}
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Step-by-step working</h2>
                <ol className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/40">
                  {result.steps.map((step, index) => (
                    <li key={`${step.title}-${index}`} className="flex gap-3.5 px-4 py-3.5">
                      <span className="font-math mt-0.5 text-xs font-semibold text-slate-400 shrink-0 w-5">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-slate-600">{step.title}</p>
                        <p className="font-math mt-1 break-words text-sm font-medium text-slate-900">
                          {step.expression}
                        </p>
                        {step.explanation && (
                          <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            {step.explanation}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Automatic verification line for equations */}
              {result.verification && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs text-emerald-900">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <span className="font-semibold">Substitution check: </span>
                    <span className="font-math">{result.verification}</span>
                  </div>
                </div>
              )}

              {/* Coordinate graph for linear & quadratic equations */}
              {(result.kind === 'linear' || result.kind === 'quadratic') && result.variable && (
                <EquationPlot
                  kind={result.kind}
                  variable={result.variable}
                  linear={result.linear}
                  quadratic={result.quadratic}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: On-Screen Keypad + Recent History */}
      <div className="lg:col-span-4 space-y-5">
        {/* Keypad Deck */}
        <div
          className={`rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
            showKeypad ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">On-screen keypad</h2>
            <span className="text-xs text-slate-500">Tap to insert</span>
          </div>

          <div className="space-y-2" role="group" aria-label="Calculator keypad">
            {KEYPAD_ROWS.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-5 gap-1.5">
                {row.map((key) => {
                  const toneClass =
                    key.tone === 'primary'
                      ? 'bg-sky-600 text-white hover:bg-sky-700 border-sky-600'
                      : key.tone === 'op'
                      ? 'bg-slate-100 text-slate-900 hover:bg-slate-200 border-slate-200'
                      : key.tone === 'fn'
                      ? 'bg-sky-50/70 text-sky-900 hover:bg-sky-100 border-sky-100'
                      : key.tone === 'danger'
                      ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-100'
                      : 'bg-white text-slate-900 hover:bg-slate-50 border-slate-200';

                  return (
                    <button
                      key={`${rowIndex}-${key.label}`}
                      type="button"
                      onClick={() => handleKeypadPress(key)}
                      aria-label={key.ariaLabel ?? key.label}
                      className={`font-math inline-flex h-11 items-center justify-center rounded-lg border text-xs sm:text-sm font-medium transition-all active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${toneClass}`}
                    >
                      {key.action === 'backspace' ? (
                        <Delete className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        key.label
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Local History Deck */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-slate-900">Recent solves</h2>
            </div>
            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="py-5 text-xs leading-relaxed text-slate-500">
              Your solved expressions and equations will appear here automatically. History is saved
              only inside this browser.
            </p>
          ) : (
            <ul className="mt-2 divide-y divide-slate-100 max-h-72 overflow-y-auto">
              {history.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLoadHistory(item)}
                    className="w-full py-2.5 text-left transition-colors hover:bg-slate-50 rounded-lg px-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <div className="font-math truncate text-xs text-slate-600">{item.input}</div>
                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <span className="font-math truncate text-sm font-semibold text-slate-900">
                        {item.answer}
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">
                        {KIND_LABELS[item.kind] || item.kind}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
