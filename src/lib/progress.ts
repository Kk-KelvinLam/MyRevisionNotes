export type Progress = {
  read: string[];
  quizBest: number;
  quizAttempts: number;
};

const KEY = "comp5434-desk-v1";

const EMPTY: Progress = { read: [], quizBest: 0, quizAttempts: 0 };

export function loadProgress(): Progress {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      read: Array.isArray(parsed.read) ? parsed.read.filter((x) => typeof x === "string") : [],
      quizBest: typeof parsed.quizBest === "number" ? parsed.quizBest : 0,
      quizAttempts: typeof parsed.quizAttempts === "number" ? parsed.quizAttempts : 0,
    };
  } catch {
    return EMPTY;
  }
}

export function saveProgress(next: Progress) {
  window.localStorage.setItem(KEY, JSON.stringify(next));
}
