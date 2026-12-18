import { FieldPath } from 'firebase/firestore';
import { contentIdSchema } from '../../content/models/content.models';

const deviceUuidSchema =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Use this for dynamic map keys; never concatenate a user key with dot notation. */
export function flashcardFieldPath(contentId: string): FieldPath {
  return new FieldPath('cards', contentIdSchema.parse(contentId));
}

/** Device UUIDs are external identifiers and deliberately do not use the content-ID policy. */
export function deviceRegistryFieldPath(deviceId: string): FieldPath {
  if (!deviceUuidSchema.test(deviceId)) throw new TypeError('Device ID must be a UUID');
  return new FieldPath('devices', deviceId);
}
