import type { ContentMode } from '../../core/i18n/locale.service';

const BULGARIAN_BLOCK_TYPES = new Set(['bg', 'bulgarianExplanation']);

/** Removes every explicitly Bulgarian-bearing field/block in Spanish-only mode. */
export function filterContentForMode<T>(value: T, mode: ContentMode): T | undefined {
  if (mode === 'es-bg') return value;

  const visit = (item: unknown): unknown => {
    if (Array.isArray(item)) return item.map(visit).filter((child) => child !== undefined);
    if (item === null || typeof item !== 'object') return item;

    const record = item as Record<string, unknown>;
    if (
      (typeof record['type'] === 'string' && BULGARIAN_BLOCK_TYPES.has(record['type'])) ||
      record['language'] === 'bg'
    ) {
      return undefined;
    }

    const filtered: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(record)) {
      if (key === 'bg') continue;
      const next = visit(child);
      if (next !== undefined) filtered[key] = next;
    }
    return filtered;
  };

  return visit(value) as T | undefined;
}
