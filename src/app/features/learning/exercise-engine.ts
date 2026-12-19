import type { exerciseEntrySchema } from '../../content/models/content.models';
import type { z } from 'zod';

export type ExerciseEntry = z.infer<typeof exerciseEntrySchema>;
export interface Evaluation { correct: boolean; score: number; normalizedAnswer: string }

function normalize(value: unknown): string {
  return String(value ?? '').normalize('NFC').trim().replace(/\s+/gu, ' ').toLocaleLowerCase('es');
}

/** Deterministic exact/sequence evaluator; reading and listening use their authored answer key. */
export function evaluateExercise(exercise: ExerciseEntry, response: unknown): Evaluation {
  const normalizeValue = (value: unknown) => Array.isArray(value) ? value.map(normalize) : normalize(value);
  const expected = normalizeValue(exercise.answer);
  const actual = normalizeValue(response);
  const correct = Array.isArray(expected) && Array.isArray(actual)
    ? expected.length === actual.length && expected.every((value, index) => value === actual[index])
    : expected === actual;
  return { correct, score: correct ? 1 : 0, normalizedAnswer: Array.isArray(actual) ? actual.join(' | ') : actual };
}

