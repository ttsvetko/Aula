export type ReviewGrade = 0 | 1 | 2 | 3 | 4 | 5;
export interface CardState {
  mastery: 0 | 1 | 2 | 3; ease: number; intervalDays: number; repetitions: number;
  lapses: number; dueEpochDay: number; lastReviewAt: number | null; lastGrade: ReviewGrade | null;
}
export const initialCardState = (today = epochDay(Date.now())): CardState => ({ mastery: 0, ease: 2.5, intervalDays: 0, repetitions: 0, lapses: 0, dueEpochDay: today, lastReviewAt: null, lastGrade: null });
export function epochDay(timestamp: number): number { return Math.floor(timestamp / 86_400_000); }

/** Transparent SM-2-inspired policy: grades 0–2 lapse and reset interval; 3–5 pass. */
export function scheduleReview(previous: CardState, grade: ReviewGrade, reviewedAt = Date.now()): CardState {
  const ease = Math.max(1.3, previous.ease + 0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  const failed = grade < 3;
  const repetitions = failed ? 0 : previous.repetitions + 1;
  const intervalDays = failed ? 1 : repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.max(1, Math.round(previous.intervalDays * ease));
  const mastery = failed ? 0 : repetitions >= 5 && grade >= 4 ? 2 : 1;
  return { mastery, ease, intervalDays, repetitions, lapses: previous.lapses + (failed ? 1 : 0), dueEpochDay: epochDay(reviewedAt) + intervalDays, lastReviewAt: reviewedAt, lastGrade: grade };
}
