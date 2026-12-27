# Client-Side Data Schema — AI ScienceVerse

Because AI ScienceVerse runs as a standalone static application, all progress data persists in the user's browser under the `localStorage` key `scienceverse_progress_v2`.

## 1. Persisted Progress Object (`localStorage`)

```typescript
interface PersistedProgress {
  level: number;              // Starts at 1; advances every (level * 500) XP
  xp: number;                 // Starts at 100 (Science Explorer onboarding)
  streak: number;             // Active streak counter (starts at 1)
  unlockedBadgeCodes: string[]; // e.g. ['science_explorer', 'biology_genius']
  quizAttempts: QuizAttempt[];  // Most recent 20 quiz attempts
}
```

### Quiz Attempt Record
```typescript
interface QuizAttempt {
  id: string;                 // "<courseCode>-<timestamp>"
  course_code: 'cell-explorer' | 'physics-lab' | 'ds-visualizer';
  course_title: string;
  score: number;              // Correct answers (0..5)
  total: number;              // Total questions (5)
  passed: boolean;            // True when score / total >= 0.60
  xp_gained: number;          // Base 50 + 30/correct + 100 pass bonus + badge XP
  attempted_at: string;       // ISO 8601 timestamp
}
```

## 2. Static Content Catalog (`src/lib/scienceverseData.ts`)

| Collection | Type | Count | Description |
| --- | --- | --- | --- |
| `COURSE_CATALOG` | `Record<CourseCode, CourseMeta>` | 3 | Module metadata & syllabus titles |
| `QUIZ_BANK` | `Record<CourseCode, QuizQuestion[]>` | 15 | 5 MCQs per module with `correct_answer` & `explanation` |
| `BADGE_CATALOG` | `BadgeDefinition[]` | 4 | Science Explorer, Biology Genius, Physics Master, Code Architect |
| `FLASHCARDS` | `Flashcard[]` | 12 | 4 cards each for Biology, Physics & Computer Science |
| `FORMULA_SHEET` | `FormulaEntry[]` | 8 | Key equations across all 3 subjects |
| `COMPLEXITY_TABLE` | `ComplexityRow[]` | 5 | Time & space Big-O table for Array, Stack, Queue, Linked List, BST |
| `ORGANELLE_MATRIX` | `OrganelleMatrixRow[]` | 9 | Animal vs. Plant organelle presence, membrane & function |

## 3. XP & Level Progression Rules

- Starting state: Level `1`, `100 XP`, `science_explorer` badge unlocked.
- Quiz submission: `50` base XP + `30` XP per correct answer + `100` XP passing bonus (≥ 60%).
- First-time module pass unlocks its mastery badge (`+200 XP`).
- Level-up threshold: `level * 500` XP required to advance to `level + 1`.
