import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  initializeTestEnvironment,
  RulesTestEnvironment,
  assertFails,
  assertSucceeds,
} from '@firebase/rules-unit-testing';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';

const projectId = 'demo-hola-espanol';
let environment: RulesTestEnvironment;

before(async () => {
  const rules = await readFile(new URL('../../firestore.rules', import.meta.url), 'utf8');
  environment = await initializeTestEnvironment({ projectId, firestore: { rules } });
});

after(async () => {
  await environment.cleanup();
});

beforeEach(async () => {
  await environment.clearFirestore();
});

test('a learner can access only their own user document', async () => {
  const own = environment.authenticatedContext('learner-a').firestore();
  const other = environment.authenticatedContext('learner-b').firestore();
  await assertSucceeds(
    setDoc(doc(own, 'users/learner-a'), {
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      preferences: { interfaceLanguage: 'bg', contentMode: 'es-only' },
    }),
  );
  await assertFails(getDoc(doc(other, 'users/learner-a')));
});

test('test attempts validate their schema and cannot be updated', async () => {
  const db = environment.authenticatedContext('learner-a').firestore();
  const attempt = doc(db, 'users/learner-a/testAttempts/attempt-1');
  const validAttempt = {
    schemaVersion: 1,
    attemptId: 'attempt-1',
    testId: 'a1-checkpoint',
    contentVersion: 'a'.repeat(64),
    answers: { question1: 'answer' },
    score: 80,
    passed: true,
    startedAt: serverTimestamp(),
    completedAt: serverTimestamp(),
    createdAt: serverTimestamp(),
  };
  await assertSucceeds(setDoc(attempt, validAttempt));
  await assertFails(updateDoc(attempt, { score: 100 }));
  await assertFails(
    setDoc(doc(db, 'users/learner-a/testAttempts/invalid'), {
      ...validAttempt,
      attemptId: 'different-id',
      unexpected: true,
    }),
  );
});

test('a user cannot write another learner’s progress', async () => {
  const db = environment.authenticatedContext('learner-a').firestore();
  await assertFails(
    setDoc(doc(db, 'users/learner-b/levels/A1'), {
      completedLessonIds: [],
      updatedAt: serverTimestamp(),
    }),
  );
});

test('dynamic collection paths require canonical content IDs', async () => {
  const db = environment.authenticatedContext('learner-a').firestore();
  await assertFails(
    setDoc(doc(db, 'users/learner-a/flashcardBuckets/A1.bucket'), {
      schemaVersion: 1,
      cards: {},
      tombstones: [],
      updatedAt: serverTimestamp(),
    }),
  );
  assert.ok(environment);
});
