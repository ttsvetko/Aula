import { AccentInsensitiveSearch, normalize } from './search-index';

describe('AccentInsensitiveSearch', () => {
  const search = new AccentInsensitiveSearch();
  it('matches unaccented queries without changing source words', () => {
    const word = { id: 'corazon', term: 'corazón', text: 'corazón corazón' };
    expect(search.search([word], 'corazon')).toEqual([word]);
    expect(word.term).toBe('corazón');
  });
  it('normalizes Spanish accents and uppercase text', () => {
    expect(normalize('¿CÓMO estás?')).toBe('¿como estas?');
  });
});
