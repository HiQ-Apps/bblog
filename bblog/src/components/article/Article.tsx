// The whole of a post's page, in whichever format the post picked in the studio.
// The site renders it for readers, and the studio's Preview tab renders the very same
// component for a draft, so the two cannot drift apart.
//
// Each format is a function below that lays out the top of the page (title, opening line,
// main photo). The text underneath is shared; a format only says which column it sits in.
import { Fragment } from "react";
import Image from "next/image";
import DiscountCodes from "@/components/composite/discountCodes";
import Disclosure from "@/components/composite/disclosureCard";
import TableOfContents from "@/components/composite/tableOfContents";
import { readingTime, tocItems, type Format, type Post, type TocItem } from "@/lib/article";
import { WIDE_SIZES, type Photo } from "@/lib/photo";
import { formatDate } from "@/lib/utils";
import Body from "./Body";
import Facts from "./Facts";
import Stars from "./Stars";

const HERO_SIZES = WIDE_SIZES;

/** Date, reading time and, if the post was revised, when. */
function Meta({ post, className = "text-muted-foreground" }: { post: Post; className?: string }) {
  const date = formatDate(post.publishedAt);
  const updated = formatDate(post.updated);
  const parts = [
    date && (
      <time dateTime={new Date(post.publishedAt as string).toISOString()}>{date}</time>
    ),
    readingTime(post.content),
    updated && `Updated ${updated}`,
  ].filter(Boolean);

  return (
    <p className={`flex flex-wrap gap-x-2.5 gap-y-1 text-sm ${className}`}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <span aria-hidden>·</span>}
          <span>{part}</span>
        </Fragment>
      ))}
    </p>
  );
}

/** A main photo cut to a fixed shape, keeping its subject in view. */
function Cover({
  photo,
  shape,
  sizes = HERO_SIZES,
  rounded = true,
}: {
  photo: Photo;
  shape: string;
  sizes?: string;
  rounded?: boolean;
}) {
  return (
    <div className={`relative w-full overflow-hidden bg-muted ${rounded ? "rounded-md" : ""} ${shape}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: photo.focus }}
      />
    </div>
  );
}

function Caption({ photo, className = "" }: { photo: Photo; className?: string }) {
  return photo.caption ? (
    <figcaption className={`mt-3 text-sm text-muted-foreground ${className}`}>{photo.caption}</figcaption>
  ) : null;
}

type TopProps = { post: Post; toc: TocItem[] };

/* ---------- The formats ---------- */

/** Classic: title, one wide photo, a column of text with the contents beside it. */
function Classic({ post }: TopProps) {
  const hero = post.hero;
  const ratio = hero ? hero.width / hero.height : 1.5;
  return (
    <header className="shell pt-10 md:pt-12">
      <div className="max-w-[46rem]">
        <Meta post={post} />
        <h1 className="mt-3 font-serif text-[2.5rem] leading-[1.08] tracking-tight text-balance md:text-6xl">
          {post.title}
        </h1>
        {post.preview && (
          <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{post.preview}</p>
        )}
        {post.rating !== null && <Stars rating={post.rating} className="mt-5" />}
      </div>
      {hero &&
        (ratio >= 1.2 ? (
          <figure className="mt-10">
            {/* A wide photo keeps its own shape, within reason. */}
            <div
              className="relative w-full overflow-hidden rounded-md bg-muted"
              style={{ aspectRatio: Math.min(2.4, Math.max(1.5, ratio)) }}
            >
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                priority
                sizes={HERO_SIZES}
                className="object-cover"
                style={{ objectPosition: hero.focus }}
              />
            </div>
            <Caption photo={hero} />
          </figure>
        ) : (
          // An upright photo at full width would be taller than the screen, so it is held narrower.
          <figure className="mt-10 max-w-[34rem]">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              priority
              sizes="(min-width: 640px) 544px, 100vw"
              className="block h-auto w-full rounded-md"
            />
            <Caption photo={hero} />
          </figure>
        ))}
    </header>
  );
}

/** Photo essay: edge-to-edge main photo, photos at mixed sizes. */
function Essay({ post }: TopProps) {
  const hero = post.hero;
  return (
    <header>
      {hero && (
        <figure>
          <Cover photo={hero} shape="h-[52vh] min-h-[18rem] md:h-[76vh]" sizes="100vw" rounded={false} />
          <Caption photo={hero} className="shell" />
        </figure>
      )}
      <div className="shell pt-8 text-center md:pt-12">
        <Meta post={post} className="justify-center text-muted-foreground" />
        <h1 className="mx-auto mt-4 max-w-[18ch] font-serif text-[2.75rem] leading-[1.04] tracking-[-0.015em] text-balance md:text-7xl">
          {post.title}
        </h1>
        {post.preview && (
          <p className="mx-auto mt-6 max-w-[52ch] text-xl leading-relaxed text-muted-foreground">
            {post.preview}
          </p>
        )}
        {post.rating !== null && <Stars rating={post.rating} className="mt-6 justify-center" />}
      </div>
    </header>
  );
}

/** Split cover: tall main photo beside the title. */
function Split({ post }: TopProps) {
  const hero = post.hero;
  return (
    <header className="shell pt-8 md:pt-12">
      <div className={hero ? "grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14" : "max-w-[46rem]"}>
        <div>
          <Meta post={post} />
          <h1 className="mt-3 font-serif text-[2.5rem] leading-[1.06] tracking-tight text-balance md:text-6xl">
            {post.title}
          </h1>
          {post.preview && (
            <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{post.preview}</p>
          )}
          {post.rating !== null && <Stars rating={post.rating} className="mt-5" />}
        </div>
        {hero && (
          <figure>
            <Cover photo={hero} shape="aspect-[4/5]" sizes="(min-width: 1024px) 520px, 100vw" />
            <Caption photo={hero} />
          </figure>
        )}
      </div>
    </header>
  );
}

/** Journal: no main photo on the page, a large opening line, small photos. */
function Journal({ post }: TopProps) {
  return (
    <header className="shell pt-12 md:pt-20">
      <div className="mx-auto max-w-[38rem]">
        <Meta post={post} />
        <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-balance md:text-5xl">
          {post.title}
        </h1>
        {post.preview && (
          <p className="mt-8 font-serif text-[1.625rem] italic leading-[1.35] text-balance md:text-[2rem]">
            {post.preview}
          </p>
        )}
        {post.rating !== null && <Stars rating={post.rating} className="mt-6" />}
      </div>
    </header>
  );
}

/** Guide: contents listed first, headings numbered. */
function Guide({ post, toc }: TopProps) {
  const hero = post.hero;
  const steps = toc.filter((item) => item.level === 2);
  return (
    <header className="shell pt-10 md:pt-12">
      <div
        className={
          hero
            ? "grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12"
            : "max-w-[46rem]"
        }
      >
        <div>
          <Meta post={post} />
          <h1 className="mt-3 font-serif text-[2.5rem] leading-[1.08] tracking-tight text-balance md:text-6xl">
            {post.title}
          </h1>
          {post.preview && (
            <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{post.preview}</p>
          )}
          {post.rating !== null && <Stars rating={post.rating} className="mt-5" />}
        </div>
        {hero && (
          <figure>
            <Cover photo={hero} shape="aspect-[4/3]" sizes="(min-width: 1024px) 440px, 100vw" />
            <Caption photo={hero} />
          </figure>
        )}
      </div>

      {steps.length > 0 && (
        <nav aria-label="In this guide" className="quiet-box mt-10 md:px-7 md:py-6">
          <p className="text-sm font-semibold">In this guide</p>
          <ol className="mt-4 grid gap-x-10 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((item, i) => (
              <li key={`${item.id}-${i}`}>
                <a href={`#${item.id}`} className="group flex gap-3 text-[0.9375rem] leading-snug">
                  <span className="tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="transition-colors group-hover:text-leaf">{item.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </header>
  );
}

/** Roundup: products side by side in a grid, for gift guides and lists. */
function Roundup({ post }: TopProps) {
  const hero = post.hero;
  return (
    <header className="shell pt-10 text-center md:pt-14">
      <Meta post={post} className="justify-center text-muted-foreground" />
      <h1 className="mx-auto mt-4 max-w-[20ch] font-serif text-[2.5rem] leading-[1.06] tracking-tight text-balance md:text-6xl">
        {post.title}
      </h1>
      {post.preview && (
        <p className="mx-auto mt-5 max-w-[56ch] text-xl leading-relaxed text-muted-foreground">
          {post.preview}
        </p>
      )}
      {post.rating !== null && <Stars rating={post.rating} className="mt-5 justify-center" />}
      {hero && (
        <figure className="mt-10">
          <Cover photo={hero} shape="aspect-[3/2] md:aspect-[21/9]" />
          <Caption photo={hero} />
        </figure>
      )}
    </header>
  );
}

/** Feature: title on a green band, main photo set into it. */
function Feature({ post }: TopProps) {
  const hero = post.hero;
  return (
    <header>
      <div
        className={`bg-deep pt-12 text-deep-foreground md:pt-20 ${hero ? "pb-28 md:pb-44" : "pb-12 md:pb-20"}`}
      >
        <div className="shell text-center">
          <Meta post={post} className="justify-center text-white/75" />
          <h1 className="mx-auto mt-5 max-w-[18ch] font-serif text-[2.75rem] leading-[1.04] tracking-[-0.015em] text-balance md:text-7xl">
            {post.title}
          </h1>
          {post.preview && (
            <p className="mx-auto mt-6 max-w-[54ch] text-xl leading-relaxed text-white/80">
              {post.preview}
            </p>
          )}
          {post.rating !== null && (
            <Stars rating={post.rating} tone="light" className="mt-6 justify-center" />
          )}
        </div>
      </div>
      {hero && (
        <figure className="shell -mt-20 md:-mt-32">
          <Cover photo={hero} shape="aspect-[3/2] md:aspect-[16/9]" />
          <Caption photo={hero} />
        </figure>
      )}
    </header>
  );
}

const TOPS: Record<Format, (props: TopProps) => React.ReactNode> = {
  classic: Classic,
  essay: Essay,
  split: Split,
  journal: Journal,
  guide: Guide,
  roundup: Roundup,
  feature: Feature,
};

// Where the text sits. "side" is a column on the left with the contents beside it;
// the rest centre a column of the given width.
const COLUMN: Record<Format, "side" | string> = {
  classic: "side",
  split: "side",
  essay: "max-w-[42rem]",
  journal: "max-w-[38rem]",
  guide: "max-w-[42rem]",
  roundup: "max-w-[42rem]",
  feature: "max-w-[42rem]",
};

/* ---------- The page ---------- */

export default function Article({ post }: { post: Post }) {
  const toc = tocItems(post.content);
  const Top = TOPS[post.format];
  const column = COLUMN[post.format];
  const hasToc = column === "side" && toc.some((item) => item.level === 2);

  const text = (
    <div className="break-words font-reading text-[1.1875rem] leading-[1.7]">
      {post.experience.length > 0 && <Facts title="Good to know" rows={post.experience} />}

      {post.discountCodes.length > 0 && <DiscountCodes codes={post.discountCodes} />}

      {post.content.length > 0 && (
        <section className="mt-8 first:mt-0">
          <Disclosure sponsor={post.sponsor} affiliateLinks={post.affiliateLinks} />
          <Body content={post.content} format={post.format} />
        </section>
      )}

      {post.sources.length > 0 && (
        <section className="mt-14 font-sans text-[0.9375rem] leading-relaxed">
          <h2 className="font-semibold">Sources</h2>
          <ul className="mt-3 space-y-1.5">
            {post.sources.map((source, i) => (
              <li key={i}>
                <a href={source.url} target="_blank" rel="noopener" className="text-link">
                  {source.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {post.tags.length > 0 && (
        <p className="mt-10 font-sans text-sm text-muted-foreground">
          Filed under {post.tags.join(", ")}
        </p>
      )}
    </div>
  );

  return (
    <article data-format={post.format}>
      <Top post={post} toc={toc} />

      {column === "side" ? (
        <div
          className={`shell mt-10 ${hasToc ? "grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_14rem]" : ""}`}
        >
          <div className="min-w-0 max-w-[42rem]">
            {/* Inline contents on small screens */}
            {hasToc && (
              <div className="mb-10 lg:hidden">
                <TableOfContents items={toc} scrollSpy={false} />
              </div>
            )}
            {text}
          </div>

          {/* Sticky contents on large screens */}
          {hasToc && (
            <aside className="hidden lg:block">
              <div className="sticky top-20 max-h-[calc(100vh-7rem)] overflow-auto">
                <TableOfContents items={toc} scrollSpy />
              </div>
            </aside>
          )}
        </div>
      ) : (
        <div className="shell mt-10 md:mt-14">
          <div className={`mx-auto min-w-0 ${column}`}>{text}</div>
        </div>
      )}
    </article>
  );
}
