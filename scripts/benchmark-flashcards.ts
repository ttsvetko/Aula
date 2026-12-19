import { performance } from 'node:perf_hooks';
import { packCard, unpackCard } from '../src/app/features/flashcards/tuple-codec';
import { initialCardState, scheduleReview } from '../src/app/features/flashcards/scheduler';

const count = Number(process.env['CARD_COUNT'] ?? 1000);
const cards = Array.from({ length: count }, (_, index) => {
  const state = scheduleReview(initialCardState(20_000), (index % 5 + 1) as 1 | 2 | 3 | 4 | 5, 1_728_000_000_000 + index);
  return { id: `a1-vocabulary-${index.toString().padStart(5, '0')}`, type: 'vocabulary', state };
});
const tombstones = cards.slice(0, Math.ceil(count * 0.02)).map(({ id }, index) => ({ entityId: id, entityType: 'custom-card', deletedAtEpochMs: 1_728_000_000_000 + index, deviceId: 'device-00000000-0000-4000-8000-000000000001', sequence: index + 1, operationId: `op-${index}` }));
const common = { encodingVersion: 1, updatedAtEpochMs: 1_728_000_000_000, deviceRegistry: [{ deviceId: 'device-00000000-0000-4000-8000-000000000001', alias: 1 }], tombstones };
const verbose = { ...common, cards };
const packed = { ...common, cards: cards.map(({ id, type, state }) => [id, type, packCard(state, 1)]) };
const bytes = (value: unknown) => new TextEncoder().encode(JSON.stringify(value)).byteLength;
const iterations = 100;
const startPack = performance.now();
for (let i = 0; i < iterations; i++) cards.forEach(card => packCard(card.state, 1));
const packMs = (performance.now() - startPack) / iterations;
const tuples = cards.map(card => packCard(card.state, 1));
const startUnpack = performance.now();
for (let i = 0; i < iterations; i++) tuples.forEach(unpackCard);
const unpackMs = (performance.now() - startUnpack) / iterations;
console.log(JSON.stringify({ cardCount: count, tombstoneCount: tombstones.length, documentCount: 1, utf8Bytes: { verbose: bytes(verbose), packed: bytes(packed) }, packMsPerRun: +packMs.toFixed(3), unpackMsPerRun: +unpackMs.toFixed(3), assumptions: 'Representative synthetic A1 cards; JSON document includes encoding metadata, one device registry entry, tombstones and IDs; Firestore indexing/storage overhead is excluded.' }, null, 2));
