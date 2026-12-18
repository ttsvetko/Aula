import { filterContentForMode } from './content-visibility';

describe('filterContentForMode', () => {
  const content = {
    title: { es: 'La casa', bg: 'Къщата' },
    blocks: [
      { type: 'paragraph', children: [{ type: 'text', value: 'La casa es grande.' }] },
      {
        type: 'bg',
        language: 'bg',
        content: [
          { type: 'paragraph', children: [{ type: 'text', value: 'Българско обяснение.' }] },
        ],
      },
      { type: 'example', es: 'La casa', bg: 'Къщата' },
      { type: 'audio', src: '/data/media/casa.mp3', transcripts: { es: 'La casa', bg: 'Къщата' } },
      {
        type: 'captions',
        items: [
          { language: 'es', text: 'La casa' },
          { language: 'bg', text: 'Къщата' },
        ],
      },
      { type: 'inlineGloss', language: 'bg', text: 'дом' },
    ],
  };

  it('removes nested Bulgarian explanations, fields, glosses, transcripts, and captions in Spanish-only mode', () => {
    const filtered = filterContentForMode(content, 'es-only');
    const serialized = JSON.stringify(filtered);
    expect(serialized).toContain('La casa es grande.');
    expect(serialized).not.toContain('Българско обяснение.');
    expect(serialized).not.toContain('Къщата');
    expect(serialized).not.toContain('"language":"bg"');
  });

  it('retains the original complete content in bilingual mode', () => {
    expect(filterContentForMode(content, 'es-bg')).toBe(content);
  });
});
