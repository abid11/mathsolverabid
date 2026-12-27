export interface HistoryEntry {
  id: string;
  input: string;
  answer: string;
  kind: 'arithmetic' | 'linear' | 'quadratic' | 'identity' | 'contradiction';
  angleUnit: 'deg' | 'rad';
  timestamp: number;
}

const HISTORY_KEY = 'mathsolver_history_v1';
const MAX_HISTORY = 15;

export function loadHistory(): HistoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is HistoryEntry =>
          item &&
          typeof item.id === 'string' &&
          typeof item.input === 'string' &&
          typeof item.answer === 'string' &&
          typeof item.timestamp === 'number'
      )
      .slice(0, MAX_HISTORY);
  } catch {
    return [];
  }
}

export function saveHistory(entries: HistoryEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, MAX_HISTORY)));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function addHistoryEntry(
  existing: HistoryEntry[],
  entry: Omit<HistoryEntry, 'id' | 'timestamp'>
): HistoryEntry[] {
  const deduped = existing.filter(
    (item) => !(item.input.trim() === entry.input.trim() && item.angleUnit === entry.angleUnit)
  );
  const next: HistoryEntry[] = [
    {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: Date.now(),
    },
    ...deduped,
  ].slice(0, MAX_HISTORY);
  saveHistory(next);
  return next;
}

export function clearHistoryStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
}
