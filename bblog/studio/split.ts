// Text pasted from elsewhere can arrive as one big block with line breaks inside it.
// A style such as Heading applies to a whole block, so it would change all of that text at once.
// This turns every line of such a block into a paragraph of its own.

interface Child {
  _type: string;
  _key?: string;
  text?: string;
  [key: string]: unknown;
}
interface Block {
  _type: string;
  _key?: string;
  children?: Child[];
  [key: string]: unknown;
}

const key = () => Math.random().toString(36).slice(2, 14);

const hasBreak = (block: Block) =>
  block._type === 'block' && (block.children ?? []).some((c) => c._type === 'span' && (c.text ?? '').includes('\n'));

/** How many blocks have line breaks inside them. */
export const stuck = (value: Block[] | undefined) => (value ?? []).filter(hasBreak).length;

export function split(value: Block[] | undefined): Block[] {
  return (value ?? []).flatMap((block) => {
    if (!hasBreak(block)) return [block];

    const lines: Child[][] = [[]];
    for (const child of block.children ?? []) {
      if (child._type !== 'span') {
        lines[lines.length - 1].push(child);
        continue;
      }
      (child.text ?? '').split('\n').forEach((text, i) => {
        if (i > 0) lines.push([]);
        if (text) lines[lines.length - 1].push({ ...child, _key: key(), text });
      });
    }

    const kept = lines.filter((line) => line.some((c) => c._type !== 'span' || (c.text ?? '').trim()));
    return kept.map((children, i) => ({
      ...block,
      // The first paragraph keeps the block's own key, so nothing pointing at it breaks.
      _key: i === 0 ? block._key : key(),
      children,
    }));
  });
}
