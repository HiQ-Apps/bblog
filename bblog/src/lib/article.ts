// Everything a post's page needs, worked out from the post as Sanity stores it.
// The site uses this when it builds a page, and the studio's Preview tab uses the very
// same code in the browser, so the two cannot drift apart.
import { toFileUrl, toPhoto, type Photo } from "./photo";

/**
 * The page layouts a post can pick in the studio's Writing tab.
 * A new format is a new entry here, in the Format list in studio/schema.ts,
 * and in src/components/article/Article.tsx.
 */
export const FORMATS = [
  "classic",
  "essay",
  "split",
  "journal",
  "guide",
  "roundup",
  "feature",
] as const;
export type Format = (typeof FORMATS)[number];

export const VERDICTS: Record<string, string> = {
  again: "Would do it again",
  once: "Glad I tried it once",
  skip: "Skip it",
};

export type FactRow = { label: string; value?: string | null; href?: string | null };

export type Post = {
  _id?: string;
  title: string;
  slug: string;
  format: Format;
  publishedAt: string | null;
  updated: string | null;
  /** The opening line, shown under the title. */
  preview: string;
  hero: Photo | null;
  /** The body, with photos, products and files made ready for the page. */
  content: any[];
  tags: string[];
  rating: number | null;
  /** Whether the affiliate line is shown at the top. */
  affiliateLinks: boolean;
  sponsor: string | null;
  /** Rows of the "Good to know" table made from the Experience details. */
  experience: FactRow[];
  discountCodes: { _key: string; code: string; description?: string }[];
  sources: { name: string; url: string }[];
};

export type FileInfo = { url?: string; filename?: string };

const isProduct = (b: any) => b?._type === "amazonProduct" || b?._type === "productCard";
const isPhoto = (b: any) => b?._type === "image";

const text = (block: any): string =>
  (block?.children ?? []).map((c: any) => c.text ?? "").join("");

/** Runs of neighbours that pass `test` are gathered into one block of `type`. */
function gather(blocks: any[], test: (b: any) => boolean, type: string, min = 2) {
  const out: any[] = [];
  let run: any[] = [];
  const flush = () => {
    if (run.length >= min) out.push({ _type: type, _key: `${type}-${run[0]._key}`, items: run });
    else out.push(...run);
    run = [];
  };
  for (const block of blocks) {
    if (test(block)) run.push(block);
    else {
      flush();
      out.push(block);
    }
  }
  flush();
  return out;
}

export function toBody(content: any[] | undefined, format: Format = "classic", files: Record<string, FileInfo> = {}) {
  const blocks = (content ?? [])
    .map((block: any) => {
      switch (block?._type) {
        case "block": {
          const tidied = tidy(block);
          // Empty paragraphs left in the editor would double the spacing.
          return !text(tidied).trim() ? null : tidied;
        }
        case "image": {
          const photo = toPhoto(block, 2000);
          return photo ? { ...block, photo } : null;
        }
        case "productCard": {
          const photo = toPhoto(block.image, 800);
          return { ...block, image: photo?.src ?? null, imageAlt: photo?.alt };
        }
        case "downloadGroup":
          return {
            ...block,
            items: (block.items ?? []).map((item: any) => {
              const known = files[item.file?.asset?._ref] ?? {};
              return {
                ...item,
                url: item.url ?? known.url ?? toFileUrl(item.file),
                filename: item.downloadName || item.filename || known.filename || "download.pdf",
              };
            }),
          };
        default:
          return block;
      }
    })
    .filter(Boolean);

  // Two formats arrange neighbours side by side.
  if (format === "roundup") return roundup(blocks);
  if (format === "essay") return gather(blocks, isPhoto, "photoRow");
  return blocks;
}

/**
 * Text pasted into the editor often arrives with a line break at the start or end of a
 * paragraph or heading, which shows on the page as a stray gap. Those are trimmed off.
 */
function tidy(block: any) {
  const children: any[] = block.children ?? [];
  if (children.length === 0) return block;
  const first = children[0];
  const last = children[children.length - 1];
  const starts = first._type === "span" && /^\s*\n\s*/.test(first.text ?? "");
  const ends = last._type === "span" && /\s*\n\s*$/.test(last.text ?? "");
  if (!starts && !ends) return block;
  const next = children.map((child) => ({ ...child }));
  if (starts) next[0].text = next[0].text.replace(/^\s*\n\s*/, "");
  if (ends) next[next.length - 1].text = next[next.length - 1].text.replace(/\s*\n\s*$/, "");
  return { ...block, children: next };
}

const isNote = (b: any) => b?._type === "block" && (!b.style || b.style === "normal");

/**
 * The Roundup format. A product, the small heading right above it and the paragraphs
 * right below it make one entry, and entries that follow one another are set in a grid.
 * Anything else (the introduction, a section heading, a photo) stays in the column of text.
 */
function roundup(blocks: any[]) {
  const out: any[] = [];
  let run: any[] = [];

  const flush = () => {
    if (run.length >= 2) {
      // The last entry would otherwise swallow the closing paragraphs of the section.
      const last = run[run.length - 1];
      const usual = Math.max(...run.slice(0, -1).map((entry) => entry.notes.length));
      const spill = last.notes.splice(usual);
      out.push({ _type: "productGrid", _key: `grid-${run[0]._key}`, items: run }, ...spill);
    } else {
      for (const entry of run) {
        out.push(...[entry.heading, entry.product, ...entry.notes].filter(Boolean));
      }
    }
    run = [];
  };

  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];
    const headed = block._type === "block" && block.style === "h3" && isProduct(blocks[i + 1]);
    if (headed || isProduct(block)) {
      const product = headed ? blocks[i + 1] : block;
      const entry = {
        _key: product._key,
        heading: headed ? block : null,
        product,
        notes: [] as any[],
      };
      i += headed ? 2 : 1;
      while (i < blocks.length && isNote(blocks[i])) entry.notes.push(blocks[i++]);
      run.push(entry);
    } else {
      flush();
      out.push(block);
      i++;
    }
  }
  flush();
  return out;
}

function toExperience(e: any): FactRow[] {
  if (!e) return [];
  return [
    { label: "Verdict", value: VERDICTS[e.verdict] },
    { label: "What it was", value: e.kind },
    { label: "Where", value: e.where, href: e.map },
    { label: "Price", value: e.price },
    { label: "How long", value: e.length },
    { label: "Website", value: hostname(e.website), href: e.website },
  ].filter((row) => row.value);
}

export function hostname(url?: string | null) {
  try {
    return url ? new URL(url).hostname.replace(/^www\./, "") : undefined;
  } catch {
    return undefined;
  }
}

/**
 * A post as Sanity stores it, made ready for the page.
 * `files` gives the names of uploaded files when the caller has looked them up.
 */
export function toPost(doc: any, files: Record<string, FileInfo> = {}): Post {
  const format: Format = FORMATS.includes(doc.format) ? doc.format : "classic";
  const rating = typeof doc.rating === "number" ? Math.min(5, Math.max(0, doc.rating)) : null;
  return {
    _id: doc._id,
    title: doc.title ?? "Untitled",
    slug: typeof doc.slug === "string" ? doc.slug : (doc.slug?.current ?? ""),
    format,
    publishedAt: doc.publishedAt ?? doc._createdAt ?? null,
    updated: doc.updated ?? null,
    preview: doc.preview ?? "",
    hero: toPhoto(doc.heroImage),
    content: toBody(doc.content, format, files),
    tags: (doc.tags ?? []).filter((tag: unknown) => typeof tag === "string" && tag.trim()),
    rating,
    // Posts from before the switch existed have no answer, and keep the line.
    affiliateLinks: doc.affiliateLinks !== false,
    sponsor: doc.sponsor?.trim() || null,
    experience: toExperience(doc.experience),
    discountCodes: (doc.discountCodes ?? []).filter((c: any) => c?.code),
    sources: (doc.sources ?? []).filter((s: any) => s?.name && s?.url),
  };
}

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** A heading's address on the page, made from its words. */
export function headingId(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function tocItems(content: any[]): TocItem[] {
  return content.flatMap((block) => {
    if (block._type !== "block" || (block.style !== "h2" && block.style !== "h3" && block.style !== "h1")) return [];
    const words = text(block).trim();
    return words ? [{ id: headingId(words), text: words, level: block.style === "h3" ? 3 : 2 }] : [];
  });
}

export function readingTime(content: any[]) {
  const words = content
    .flatMap((b) =>
      b._type === "productGrid"
        ? b.items.flatMap((entry: any) => (entry.notes ?? []).map(text))
        : b._type === "block"
          ? [text(b)]
          : [],
    )
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
