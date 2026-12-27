import { create } from 'zustand';
import {
  BADGE_CATALOG,
  COURSE_CATALOG,
  QUIZ_BANK,
  type CourseCode,
  type QuizAttempt,
} from '@/lib/scienceverseData';

const STORAGE_KEY = 'scienceverse_progress_v2';

export interface QuizSubmissionResult {
  score: number;
  total: number;
  passed: boolean;
  xp_gained: number;
  level_up: boolean;
  new_level: number;
  new_xp: number;
  unlocked_badges: string[];
  explanations: Record<
    number,
    {
      correct: boolean;
      correct_answer: string;
      explanation: string;
    }
  >;
}

interface PersistedProgress {
  level: number;
  xp: number;
  streak: number;
  unlockedBadgeCodes: string[];
  quizAttempts: QuizAttempt[];
}

const DEFAULT_PROGRESS: PersistedProgress = {
  level: 1,
  xp: 100,
  streak: 1,
  unlockedBadgeCodes: ['science_explorer'],
  quizAttempts: [],
};

function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      level: typeof parsed.level === 'number' && parsed.level >= 1 ? parsed.level : 1,
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 100,
      streak: typeof parsed.streak === 'number' && parsed.streak >= 1 ? parsed.streak : 1,
      unlockedBadgeCodes: Array.isArray(parsed.unlockedBadgeCodes)
        ? parsed.unlockedBadgeCodes
        : ['science_explorer'],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveProgress(progress: PersistedProgress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function applyXp(currentLevel: number, currentXp: number, gained: number) {
  let level = currentLevel;
  let xp = currentXp + gained;
  let levelUp = false;

  while (xp >= level * 500) {
    xp -= level * 500;
    level += 1;
    levelUp = true;
  }

  return { level, xp, levelUp };
}

interface StoreState extends PersistedProgress {
  hydrated: boolean;
  currentCourseCode: CourseCode | null;
  hydrate: () => void;
  setCourse: (code: CourseCode | null) => void;
  submitQuizAttempt: (
    courseCode: CourseCode,
    answers: Record<number, string>
  ) => QuizSubmissionResult;
  resetProgress: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  ...DEFAULT_PROGRESS,
  hydrated: false,
  currentCourseCode: null,

  hydrate: () => {
    const loaded = loadProgress();
    set({ ...loaded, hydrated: true });
  },

  setCourse: (currentCourseCode) => set({ currentCourseCode }),

  submitQuizAttempt: (courseCode, answers) => {
    const state = get();
    const questions = QUIZ_BANK[courseCode];
    let correctCount = 0;
    const explanations: QuizSubmissionResult['explanations'] = {};

    for (const q of questions) {
      const selected = (answers[q.id] || '').trim();
      const isCorrect = selected.toLowerCase() === q.correct_answer.trim().toLowerCase();
      if (isCorrect) correctCount += 1;
      explanations[q.id] = {
        correct: isCorrect,
        correct_answer: q.correct_answer,
        explanation: q.explanation,
      };
    }

    const total = questions.length;
    const scorePct = total > 0 ? (correctCount / total) * 100 : 0;
    const passed = scorePct >= 60;

    let xpGained = 50 + correctCount * 30;
    if (passed) xpGained += 100;

    const unlockedBadgeCodes = [...state.unlockedBadgeCodes];
    const unlockedNames: string[] = [];

    if (passed) {
      const matchingBadge = BADGE_CATALOG.find((b) => b.course_code === courseCode);
      if (matchingBadge && !unlockedBadgeCodes.includes(matchingBadge.badge_code)) {
        unlockedBadgeCodes.push(matchingBadge.badge_code);
        unlockedNames.push(matchingBadge.name);
        xpGained += matchingBadge.xp_reward;
      }
    }

    const { level, xp, levelUp } = applyXp(state.level, state.xp, xpGained);

    const attempt: QuizAttempt = {
      id: `${courseCode}-${Date.now()}`,
      course_code: courseCode,
      course_title: COURSE_CATALOG[courseCode].title,
      score: correctCount,
      total,
      passed,
      xp_gained: xpGained,
      attempted_at: new Date().toISOString(),
    };

    const next: PersistedProgress = {
      level,
      xp,
      streak: Math.max(1, state.streak),
      unlockedBadgeCodes,
      quizAttempts: [attempt, ...state.quizAttempts].slice(0, 20),
    };

    saveProgress(next);
    set({ ...next, hydrated: true });

    return {
      score: correctCount,
      total,
      passed,
      xp_gained: xpGained,
      level_up: levelUp,
      new_level: level,
      new_xp: xp,
      unlocked_badges: unlockedNames,
      explanations,
    };
  },

  resetProgress: () => {
    saveProgress(DEFAULT_PROGRESS);
    set({ ...DEFAULT_PROGRESS, hydrated: true });
  },
}));
