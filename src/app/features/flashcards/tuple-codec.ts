import type { CardState, ReviewGrade } from './scheduler';

// Tuple v1: [version, cardType, mastery, ease×100, interval, repetitions, lapses, dueDay, reviewedAtMs, grade]
export type PackedCardTuple = [1, number, number, number, number, number, number, number, number, number];
export function packCard(state: CardState, cardType = 0): PackedCardTuple {
  return [1, cardType, state.mastery, Math.round(state.ease * 100), state.intervalDays, state.repetitions, state.lapses, state.dueEpochDay, state.lastReviewAt ?? 0, state.lastGrade ?? -1];
}
export function unpackCard(tuple: readonly number[]): { cardType: number; state: CardState } {
  if (tuple.length !== 10 || tuple[0] !== 1 || tuple.some(value => !Number.isFinite(value))) throw new Error('Unsupported or malformed flashcard tuple');
  const [version, cardType, mastery, ease, intervalDays, repetitions, lapses, dueEpochDay, reviewedAt, grade] = tuple;
  if (version !== 1 || mastery < 0 || mastery > 3 || ease < 130 || intervalDays < 0 || repetitions < 0 || lapses < 0 || (grade !== -1 && (grade < 0 || grade > 5))) throw new Error('Flashcard tuple values are out of range');
  return { cardType, state: { mastery: mastery as CardState['mastery'], ease: ease / 100, intervalDays, repetitions, lapses, dueEpochDay, lastReviewAt: reviewedAt || null, lastGrade: grade < 0 ? null : grade as ReviewGrade } };
}
