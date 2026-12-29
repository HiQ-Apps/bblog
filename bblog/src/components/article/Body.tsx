// The body of a post: its text, photos, products, downloads and quotes.
import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import ProductCard, { ProductTile, toProduct } from "@/components/composite/productCard";
import PreviewPdf from "@/components/composite/previewPdf";
import { headingId, type Format } from "@/lib/article";
import type { Photo } from "@/lib/photo";
import Facts from "./Facts";

function plain(children: any): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(plain).join("");
  if (children?.props?.children) return plain(children.props.children);
  return "";
}

// Formats with a centred column let a wide photo or a grid run past the text.
const CENTRED: Format[] = ["essay", "journal", "guide", "roundup", "feature"];

function Figure({ block, format }: { block: any; format: Format }) {
  const photo: Photo = block.photo;
  const upright = photo.height > photo.width * 1.1;
  const fixed = typeof block.width === "number" && block.width > 0 ? block.width : undefined;
  const wide = Boolean(block.wide) && CENTRED.includes(format) && format !== "journal";

  // Journal keeps its photos small. An upright photo at full column width would be
  // taller than the screen, so those are held narrower everywhere.
  const limit = fixed
    ? `${fixed}px`
    : format === "journal"
      ? upright
        ? "18rem"
        : "26rem"
      : upright
        ? "30rem"
        : undefined;

  const figure = (
    <figure className={`my-10 flex flex-col items-center ${wide ? "breakout" : "w-full"}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        className="mx-auto block h-auto rounded-md"
        sizes={wide ? "(min-width: 1088px) 1024px, 100vw" : "(min-width: 768px) 672px, 100vw"}
        loading="lazy"
        decoding="async"
        style={{ width: limit ? `min(100%, ${limit})` : "100%" }}
      />
      {photo.caption && (
        <figcaption className="mt-3 text-center font-sans text-sm text-muted-foreground">
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );

  return block.link ? (
    <a href={block.link} target="_blank" rel="noopener">
      {figure}
    </a>
  ) : (
    figure
  );
}

/** Photos that follow one another in a Photo essay, set side by side. */
function PhotoRow({ items }: { items: any[] }) {
  const columns = items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`breakout my-10 grid gap-3 sm:gap-4 ${columns}`}>
      {items.map((block) => {
        const photo: Photo = block.photo;
        return (
          <figure key={block._key} className="min-w-0">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-muted">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                style={{ objectPosition: photo.focus }}
                sizes="(min-width: 640px) 50vw, 100vw"
                loading="lazy"
              />
            </div>
            {photo.caption && (
              <figcaption className="mt-3 font-sans text-sm text-muted-foreground">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}

/**
 * The entries of a Roundup, set in a grid. An entry is a product with the small heading
 * that stood above it and the paragraphs that stood below it.
 */
function ProductGrid({ items, format }: { items: any[]; format: Format }) {
  const bare = items.every((entry) => entry.notes.length === 0);
  const columns =
    bare && items.length !== 2 && items.length !== 4
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2";
  const parts = components(format);
  return (
    <div className={`breakout my-12 grid gap-x-6 gap-y-12 md:gap-x-10 ${columns}`}>
      {items.map((entry) => {
        const product = toProduct(entry.product);
        return (
          <div key={entry._key} className="flex min-w-0 flex-col">
            {entry.heading && (
              <div className="mb-4 [&>h3]:mt-0 [&>h3]:mb-0">
                <PortableText value={[entry.heading]} components={parts} />
              </div>
            )}
            {product && (
              <div className={bare ? "flex-1" : ""}>
                <ProductTile product={product} />
              </div>
            )}
            {entry.notes.length > 0 && (
              <div className="mt-4 text-[1.0625rem] leading-[1.65] [&>p]:my-3">
                <PortableText value={entry.notes} components={parts} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function components(format: Format): PortableTextComponents {
  const heading = (Tag: "h2" | "h3", className: string) => {
    const Heading = ({ children }: any) => (
      <Tag id={headingId(plain(children))} className={className}>
        {children}
      </Tag>
    );
    return Heading;
  };

  const product = ({ value }: any) => {
    const found = toProduct(value);
    return found ? <ProductCard product={found} /> : null;
  };

  return {
    marks: {
      link: ({ children, value }) => (
        <a
          className="text-link"
          href={value?.href}
          target="_blank"
          rel={value?.nofollow ? "nofollow sponsored noopener" : "noopener"}
        >
          {children}
        </a>
      ),
    },
    types: {
      image: ({ value }) => (value?.photo ? <Figure block={value} format={format} /> : null),
      photoRow: ({ value }) => <PhotoRow items={value.items} />,
      amazonProduct: product,
      productCard: product,
      productGrid: ({ value }) => <ProductGrid items={value.items} format={format} />,
      downloadGroup: ({ value }: any) => (
        <div className="my-8 flex flex-wrap gap-2 font-sans">
          {value.items?.map((it: any) =>
            it.url ? (
              <PreviewPdf
                key={it._key}
                url={it.url}
                filename={it.filename ?? "download.pdf"}
                label={it.label ?? "Preview PDF"}
                className="cursor-pointer border border-input bg-white text-black shadow-none hover:border-black hover:bg-white"
              />
            ) : null,
          )}
        </div>
      ),
      quoteBlock: ({ value }) =>
        value?.quote ? (
          <figure className="my-12">
            <blockquote className="font-serif text-[1.75rem] italic leading-[1.3] text-balance md:text-[2rem]">
              “{value.quote}”
            </blockquote>
            {value.author && (
              <figcaption className="mt-4 font-sans text-[0.9375rem] text-muted-foreground">
                {value.author}
              </figcaption>
            )}
          </figure>
        ) : null,
      facts: ({ value }) => <Facts title={value?.title} rows={value?.rows ?? []} />,
    },
    block: {
      normal: ({ children }) => <p className="my-6">{children}</p>,
      // Older posts may hold a top-level heading. The page has its own, so it is set as a second-level one.
      h1: heading(
        "h2",
        "mt-14 mb-2 scroll-mt-8 md:scroll-mt-20 font-serif text-[2rem] leading-[1.2] font-normal tracking-tight text-balance [&_strong]:font-normal",
      ),
      h2: heading(
        "h2",
        "mt-14 mb-2 scroll-mt-8 md:scroll-mt-20 font-serif text-[2rem] leading-[1.2] font-normal tracking-tight text-balance [&_strong]:font-normal",
      ),
      h3: heading(
        "h3",
        "mt-10 mb-1 scroll-mt-8 md:scroll-mt-20 font-serif text-[1.5rem] leading-snug font-medium text-balance [&_strong]:font-medium",
      ),
      blockquote: ({ children }) => (
        <blockquote className="my-8 border-l border-black pl-6 italic">{children}</blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => <ul className="my-6 list-disc space-y-2 pl-6">{children}</ul>,
      number: ({ children }) => <ol className="my-6 list-decimal space-y-2 pl-6">{children}</ol>,
    },
  };
}

export default function Body({ content, format }: { content: any[]; format: Format }) {
  return (
    <div className="article-body">
      <PortableText value={content} components={components(format)} onMissingComponent={false} />
    </div>
  );
}
