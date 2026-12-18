import type { ContentBlock, InlineNode } from '../../content/models/content.models';

export interface LearningLine { kind: 'heading' | 'paragraph' | 'example' | 'list'; text: string; bg?: string; language?: 'bg'; }
function inline(nodes: InlineNode[]): string {
  return nodes.map(node => node.type === 'text' || node.type === 'inlineCode' ? node.value : 'children' in node ? inline(node.children) : node.type === 'image' ? node.alt : '').join('');
}
export function formatBlocks(blocks: ContentBlock[]): LearningLine[] {
  const lines: LearningLine[] = [];
  for (const block of blocks) {
    if (block.type === 'heading') lines.push({ kind: 'heading', text: inline(block.children) });
    else if (block.type === 'paragraph') lines.push({ kind: 'paragraph', text: inline(block.children) });
    else if (block.type === 'example') lines.push({ kind: 'example', text: block.es, bg: block.bg });
    else if (block.type === 'bg') lines.push(...block.content.flatMap(child => child.type === 'paragraph' ? [{ kind: 'paragraph' as const, text: inline(child.children), language: 'bg' as const }] : []));
    else if (block.type === 'list') for (const item of block.items) lines.push({ kind: 'list', text: item.map(child => child.type === 'paragraph' ? inline(child.children) : '').join(' ') });
    else if (block.type === 'quote' || block.type === 'note' || block.type === 'warning') lines.push(...formatBlocks(block.type === 'quote' ? block.children : block.content));
  }
  return lines;
}

/** Evaluates inline Bulgarian glosses at render time so mode changes never mutate source text. */
export function visibleGlosses(text: string, mode: 'es-only' | 'es-bg'): string {
  return mode === 'es-only' ? text.replace(/\s*\{\{bg:[^}]*\}\}/gu, '') : text.replace(/\s*\{\{bg:([^}]*)\}\}/gu, ' ($1)');
}
