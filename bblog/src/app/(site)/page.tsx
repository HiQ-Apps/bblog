import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HorizontalAd from "@/components/composite/horizontalAd";
import PostTile from "@/components/site/postTile";
import { getHighlightedPosts, getMostRecentPosts } from "@/queries/Post";
import { formatDate } from "@/lib/utils";
import { WIDE_SIZES } from "@/lib/photo";
import type { PostCard, PostResponse } from "@/types/Post";
import { site } from "../../../site.config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [recent, highlighted] = (await Promise.all([
    getMostRecentPosts(7),
    getHighlightedPosts(),
  ])) as [PostCard[] | null, PostResponse[] | null];

  const [lead, ...rest] = recent ?? [];
  const leadDate = site.datesOnCards ? formatDate(lead?.date) : "";
  // The four newest articles marked "Highlighted" in the studio.
  const popular = (highlighted ?? []).slice(0, 4);

  return (
    <>
      {/* Opening statement. The name above is the large thing on the page, so this stays modest. */}
      <section className="shell grid gap-5 pt-8 pb-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-12 md:pt-10 md:pb-10">
        <h1 className="font-serif text-[2.5rem] leading-[1.04] tracking-tight text-balance md:text-6xl">
          Natural living, cleaner products, and choosing better.
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          An independent guide to sustainable living. Practical upgrades you
          can feel good about, with no fearmongering and no perfectionism
          expected.
        </p>
      </section>

      {/* Latest article: one wide photograph, title set large beneath it */}
      {lead && (
        <section aria-labelledby="latest-heading" className="shell">
          <h2 id="latest-heading" className="sr-only">
            Latest article
          </h2>
          <Link href={`/blog/${lead.id}`} className="group block">
            <div className="relative aspect-[3/2] max-h-[76vh] w-full overflow-hidden rounded-md bg-muted md:aspect-[21/9]">
              {lead.thumbnailUrl && (
                <Image
                  src={lead.thumbnailUrl}
                  alt=""
                  fill
                  priority
                  sizes={WIDE_SIZES}
                  className="object-cover"
                />
              )}
            </div>
            {/* Title on the left, what it is about on the right: the same split as the opening statement. */}
            <div className="mt-5 grid gap-4 md:mt-7 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
              <p className="font-serif text-4xl leading-[1.08] tracking-tight text-balance transition-colors group-hover:text-leaf md:text-[3.25rem]">
                {lead.title}
              </p>
              <div className="min-w-0 md:pt-2">
                {leadDate && (
                  <time
                    dateTime={new Date(lead.date).toISOString()}
                    className="mb-2 block text-sm text-muted-foreground"
                  >
                    {leadDate}
                  </time>
                )}
                {lead.intro && (
                  <p className="line-clamp-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
                    {lead.intro}
                  </p>
                )}
                <span className="button mt-5 group-hover:bg-deep">
                  Read the article
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* More recent articles */}
      {rest.length > 0 && (
        <section
          aria-labelledby="recent-heading"
          className="shell mt-14 md:mt-20"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="recent-heading"
              className="font-serif text-5xl tracking-tight md:text-6xl"
            >
              Recent articles
            </h2>
            <Link
              href="/blog"
              className="text-[0.9375rem] whitespace-nowrap transition-colors hover:text-leaf"
            >
              All articles
            </Link>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostTile
                key={post._id}
                href={`/blog/${post.id}`}
                title={post.title}
                imageUrl={post.thumbnailUrl}
                date={post.date}
              />
            ))}
          </div>
        </section>
      )}

      {/* Popular: the page turns green here. One row of four. */}
      {popular.length > 0 && (
        <section
          aria-labelledby="popular-heading"
          className="mt-14 bg-deep py-14 text-deep-foreground md:mt-20 md:py-16"
        >
          <div className="shell">
            <h2
              id="popular-heading"
              className="font-serif text-5xl tracking-tight md:text-6xl"
            >
              Popular
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
              {popular.map((post) => (
                <li key={post._id} className="min-w-0">
                  <PostTile
                    href={`/blog/${post.slug}`}
                    title={post.title}
                    imageUrl={post.heroImage?.asset?.url}
                    sizes="(min-width:768px) 25vw, 50vw"
                    onDark
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* About, in one line */}
      <section
        aria-labelledby="about-heading"
        className="shell pt-16 text-center md:pt-20"
      >
        <h2 id="about-heading" className="sr-only">
          About
        </h2>
        <p className="mx-auto max-w-[22ch] font-serif text-4xl italic leading-[1.12] tracking-tight text-balance md:text-7xl">
          None of it is about being perfect. It&apos;s about choosing better,
          little by little.
        </p>
        <p className="mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
          The Good Standard is an independent editorial exploring sustainable
          living, ethical fashion, and natural design.
        </p>
        <Link
          href="/about"
          className="button mt-6"
        >
          About The Good Standard
        </Link>
      </section>

      <div className="shell">
        <HorizontalAd reserveHeight={0} />
      </div>
    </>
  );
}
