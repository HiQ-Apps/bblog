// app/post/[id]/page.tsx
import { notFound } from "next/navigation";
import { client } from "@/sanity/the-good-standard/lib/live";
import { postBySlugDraftQuery, postBySlugQuery } from "@/lib/queries";
import Image from "next/image";
import DiscountCodes from "@/components/composite/discountCodes";
import type { Metadata } from "next";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import PreviewPdf from "@/components/composite/previewPdf";
import Disclosure from "@/components/composite/disclosureCard";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";
import { draftMode } from "next/headers";
import AmazonProductCard from "@/components/composite/amazonProductCard";
import HorizontalAd from "@/components/composite/horizontalAd";
import ProductCard, {
  GenericProduct,
} from "@/components/composite/productCard";
import RelevantList from "@/components/composite/relevantList";
import TableOfContents, {
  type TocItem,
} from "@/components/composite/tableOfContents";
import { formatDate } from "@/lib/utils";

export const revalidate = 120;

async function fetchPostSSR(slug: string) {
  const { isEnabled } = await draftMode();
  return client.fetch(
    isEnabled ? postBySlugDraftQuery : postBySlugQuery,
    { slug },
    isEnabled ? { cache: "no-store" } : { next: { revalidate } },
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPostSSR(slug);
  if (!post) return {};

  const title = post.seoTitle?.trim() || post.title;
  const description =
    post.seoDescription?.trim() || post.preview?.trim() || DEFAULT_DESCRIPTION;

  const ogImage =
    post.ogImage?.url ||
    post.heroImage?.asset?.url ||
    post.thumbnailUrl ||
    DEFAULT_OG_IMAGE;

  const canonicalPath = post.canonicalUrl
    ? new URL(post.canonicalUrl).pathname
    : `/blog/${(await params).slug}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      url: canonicalPath,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

// Helper: Generate URL-safe ID from heading text
function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // Remove special chars
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single
    .replace(/^-|-$/g, ""); // Drop hyphens left by leading/trailing spaces
}

// Helper: Extract text content from PortableText children
function extractTextFromChildren(children: any): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join("");
  }
  if (children?.props?.children) {
    return extractTextFromChildren(children.props.children);
  }
  return "";
}

// Helper: Extract TOC items from Portable Text content
function extractTocItems(content: any[]): TocItem[] {
  if (!content?.length) return [];

  const items: TocItem[] = [];

  content.forEach((block) => {
    if (
      block._type === "block" &&
      (block.style === "h2" || block.style === "h3")
    ) {
      const text = block.children
        ?.map((child: any) => child.text)
        .join("")
        .trim();

      if (text) {
        items.push({
          id: generateHeadingId(text),
          text,
          level: block.style === "h2" ? 2 : 3,
        });
      }
    }
  });

  return items;
}

// Portable Text components for the article body
function createPtComponents(): PortableTextComponents {
  return {
    marks: {
      link: ({ children, value }) => {
        const rel = value?.nofollow ? "nofollow sponsored" : "noopener";
        return (
          <a
            className="underline decoration-1 underline-offset-4 hover:decoration-2"
            href={value?.href}
            target="_blank"
            rel={rel}
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value }) => {
        if (!value?.asset?.url) return null;

        const alt = value?.alt || "";
        const metaW = value?.asset?.metadata?.dimensions?.width;
        const metaH = value?.asset?.metadata?.dimensions?.height;
        const setW = typeof value?.width === "number" ? value.width : undefined;
        const setH =
          typeof value?.height === "number" ? value.height : undefined;

        const w = setW ?? metaW ?? 1200;
        const h =
          setH ?? (metaW && metaH ? Math.round(w * (metaH / metaW)) : 700);
        const url = value.asset.url;

        const figure = (
          <figure className="my-10 flex w-full flex-col items-center">
            <Image
              src={url}
              alt={alt}
              width={w}
              height={h}
              className="mx-auto block rounded-md"
              sizes="(min-width: 1024px) 720px, 100vw"
              loading="lazy"
              decoding="async"
              style={{ maxWidth: "100%", height: "auto" }}
            />
            {value.caption && (
              <figcaption className="mt-3 text-center font-sans text-sm text-muted-foreground">
                {value.caption}
              </figcaption>
            )}
          </figure>
        );

        return value?.link ? (
          <a href={value.link} target="_blank" rel="noopener">
            {figure}
          </a>
        ) : (
          figure
        );
      },
      amazonProduct: ({ value }) => <AmazonProductCard value={value} />,
      productCard: ({ value }) => {
        const gp: GenericProduct = {
          title: value?.productName ?? value?.image?.alt ?? "Product",
          url: value?.link ?? undefined,
          image: value?.image ?? null,
          description: value?.description ?? null,
          priceSnapshot: value.price,
          retailer: value?.retailer ?? null,
          features: value?.features ?? [],
        };
        return <ProductCard product={gp} />;
      },
      downloadGroup: ({ value }: any) => (
        <div className="my-8 flex flex-wrap gap-2 font-sans">
          {value.items?.map((it: any) => (
            <PreviewPdf
              key={it._key}
              url={it.url}
              filename={it.filename ?? "download.pdf"}
              label={it.label ?? "Preview PDF"}
              className="cursor-pointer border border-input bg-white text-black shadow-none hover:border-black hover:bg-white"
            />
          ))}
        </div>
      ),
      discountCode: ({ value }: any) => {
        if (!value || !Array.isArray(value)) return null;

        return (
          <div className="my-8 flex flex-wrap gap-3 font-sans">
            {value.map((code: any) => (
              <div
                key={code._key}
                className="rounded-md border border-dashed border-black px-4 py-2"
              >
                <p className="font-semibold tracking-wide">{code.code}</p>
                <p className="text-sm text-muted-foreground">
                  {code.description}
                </p>
              </div>
            ))}
          </div>
        );
      },
      quoteBlock: ({ value }) => {
        if (!value) return null;
        return (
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
        );
      },
    },
    block: {
      normal: ({ children }) => {
        // Empty paragraphs left in the editor would double the spacing.
        if (!extractTextFromChildren(children).trim()) return null;
        return <p className="my-6">{children}</p>;
      },
      h1: ({ children }) => {
        const id = generateHeadingId(extractTextFromChildren(children));
        return (
          <h2
            id={id}
            className="mt-16 mb-2 scroll-mt-8 text-[2.25rem] leading-[1.15] font-normal tracking-tight text-balance [&_strong]:font-normal"
          >
            {children}
          </h2>
        );
      },
      h2: ({ children }) => {
        const id = generateHeadingId(extractTextFromChildren(children));
        return (
          <h2
            id={id}
            className="mt-14 mb-2 scroll-mt-8 text-[2rem] leading-[1.2] font-normal tracking-tight text-balance [&_strong]:font-normal"
          >
            {children}
          </h2>
        );
      },
      h3: ({ children }) => {
        const id = generateHeadingId(extractTextFromChildren(children));
        return (
          <h3
            id={id}
            className="mt-10 mb-1 scroll-mt-8 text-[1.5rem] leading-snug font-medium text-balance [&_strong]:font-medium"
          >
            {children}
          </h3>
        );
      },
      blockquote: ({ children }) => (
        <blockquote className="my-8 border-l border-black pl-6 italic">
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="my-6 list-disc space-y-2 pl-6">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="my-6 list-decimal space-y-2 pl-6">{children}</ol>
      ),
    },
  };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function View({ post }: { post: any }) {
  if (!post) return notFound();

  const dateStr = formatDate(post.publishedAt) ?? post.date ?? null;

  const heroUrl: string | null =
    post.heroImage?.asset?.url ?? post.thumbnailUrl ?? null;
  const heroDescription = post.heroImage?.caption ?? "";

  const tocItems = extractTocItems(post.content || []);
  const ptComponents = createPtComponents();
  const hasToc = tocItems.some((i) => i.level === 2);

  return (
    <div className="shell pt-10 md:pt-12">
      {/* Title block */}
      <header className="max-w-[46rem]">
        {dateStr && (
          <p className="text-sm text-muted-foreground">
            {post.publishedAt ? (
              <time dateTime={new Date(post.publishedAt).toISOString()}>
                {dateStr}
              </time>
            ) : (
              dateStr
            )}
          </p>
        )}
        <h1 className="mt-3 font-serif text-[2.5rem] leading-[1.08] tracking-tight text-balance md:text-6xl">
          {post.title}
        </h1>
        {post.preview && (
          <p className="mt-5 text-xl leading-relaxed text-muted-foreground">
            {post.preview}
          </p>
        )}
      </header>

      {/* Hero */}
      {heroUrl && (
        <figure className="mt-10">
          <Image
            src={heroUrl}
            alt={post.heroImage?.alt || `Hero for ${post.title}`}
            className="block h-auto w-full rounded-md"
            width={1200}
            height={600}
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
          />
          {heroDescription && (
            <figcaption className="mt-3 text-sm text-muted-foreground">
              {heroDescription}
            </figcaption>
          )}
        </figure>
      )}

      <div
        className={
          hasToc
            ? "mt-10 grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_14rem]"
            : "mt-10"
        }
      >
        {/* ARTICLE */}
        <article className="min-w-0 max-w-[42rem] break-words font-serif text-[1.1875rem] leading-[1.7]">
          {/* Inline contents on small screens */}
          {hasToc && (
            <div className="mb-8 border-b border-border pb-8 lg:hidden">
              <TableOfContents items={tocItems} scrollSpy={false} />
            </div>
          )}

          {/* Discount Codes */}
          {post.discountCodes?.length > 0 && (
            <DiscountCodes codes={post.discountCodes} />
          )}

          {/* Body */}
          {post.content?.length ? (
            <section className="mt-8 first:mt-0">
              <Disclosure />
              <PortableText value={post.content} components={ptComponents} />
            </section>
          ) : (
            <>
              {post.intro && <p className="my-6">{post.intro}</p>}
              {post.sections?.length > 0 &&
                post.sections.map((section: any, idx: number) => (
                  <section key={idx}>
                    <h2 className="mt-14 mb-2 text-[2rem] leading-[1.2] tracking-tight">
                      {section.heading}
                    </h2>
                    <p className="my-6 whitespace-pre-line">
                      {section.content}
                    </p>
                  </section>
                ))}
            </>
          )}

          {/* Sources */}
          {post.sources?.length > 0 && (
            <section className="mt-14 border-t border-border pt-8 font-sans text-[0.9375rem] leading-relaxed">
              <h2 className="font-semibold">Sources</h2>
              <ul className="mt-3 space-y-1.5">
                {post.sources.map((src: any, idx: number) => (
                  <li key={idx}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener"
                      className="text-link"
                    >
                      {src.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tags */}
          {post.tags?.length > 0 && (
            <p className="mt-10 font-sans text-sm text-muted-foreground">
              Filed under {post.tags.join(", ")}
            </p>
          )}
        </article>

        {/* Sticky contents on large screens */}
        {hasToc && (
          <aside className="hidden lg:block">
            <div className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-auto">
              <TableOfContents items={tocItems} scrollSpy />
            </div>
          </aside>
        )}
      </div>

      <HorizontalAd className="mt-16 max-w-full overflow-hidden" />

      {post.tags?.length > 0 && (
        <div className="mt-16 border-t border-border pt-10">
          <RelevantList tags={post.tags ?? []} currentSlug={post.slug} />
        </div>
      )}
    </div>
  );
}

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await fetchPostSSR(slug);
  if (!post) return notFound();

  return <View post={post} />;
}
