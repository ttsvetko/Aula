import { Injectable } from '@angular/core';

export interface SearchDocument { id: string; text: string; }
export interface SearchIndex { search<T extends SearchDocument>(items: readonly T[], query: string): T[]; }

/** Replaceable client-side search boundary; canonical content is never normalized in place. */
@Injectable({ providedIn: 'root' })
export class AccentInsensitiveSearch implements SearchIndex {
  search<T extends SearchDocument>(items: readonly T[], query: string): T[] {
    const needle = normalize(query.trim());
    if (!needle) return [...items];
    return items.filter(item => normalize(`${item.text} ${item.id}`).includes(needle));
  }
}

export function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/gu, '').toLocaleLowerCase();
}
