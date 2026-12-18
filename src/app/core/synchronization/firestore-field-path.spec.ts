import { FieldPath } from 'firebase/firestore';
import { deviceRegistryFieldPath, flashcardFieldPath } from './firestore-field-path';

describe('Firestore dynamic field paths', () => {
  it('keeps content IDs as one FieldPath segment even when they contain punctuation', () => {
    expect(flashcardFieldPath('casa')).toEqual(new FieldPath('cards', 'casa'));
  });

  it('accepts a device UUID without applying the content ID policy', () => {
    expect(deviceRegistryFieldPath('550e8400-e29b-41d4-a716-446655440000')).toEqual(
      new FieldPath('devices', '550e8400-e29b-41d4-a716-446655440000'),
    );
  });

  it('rejects invalid external device IDs', () => {
    expect(() => deviceRegistryFieldPath('device.1')).toThrow('Device ID must be a UUID');
  });
});
