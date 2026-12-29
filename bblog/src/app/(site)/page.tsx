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
      {/* Opening statement, set like the cover line of a magazine: centred, large and in italics. */}
      <section className="shell pt-10 pb-10 text-center md:pt-16 md:pb-14">
        <h1 className="mx-auto max-w-[16ch] font-serif text-5xl leading-[0.98] tracking-tight text-balance italic md:text-8xl">
          Natural living, cleaner products, and choosing better.
        </h1>
        <p className="mx-auto mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
          An independent guide to sustainable living. Practical upgrades you can
          feel good about, with no fearmongering and no perfectionism expected.
        </p>
      </section>

      {/* Latest article: one wide photograph, with the title centred large beneath it */}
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
            <div className="mt-7 text-center md:mt-10">
              <p className="mx-auto max-w-[24ch] font-serif text-4xl leading-[1.05] tracking-tight text-balance transition-colors group-hover:text-neutral-500 md:text-6xl">
                {lead.title}
              </p>
              {leadDate && (
                <time
                  dateTime={new Date(lead.date).toISOString()}
                  className="mt-4 block text-sm text-muted-foreground"
                >
                  {leadDate}
                </time>
              )}
              {lead.intro && (
                <p className="mx-auto mt-4 line-clamp-3 max-w-[60ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
                  {lead.intro}
                </p>
              )}
              <span className="button mt-6 group-hover:bg-neutral-700">
                Read the article
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* Popular, straight after the latest article: one row of four tall cards, each a portrait photo, the title and the opening line. */}
      {popular.length > 0 && (
        <section
          aria-labelledby="popular-heading"
          className="shell mt-20 md:mt-32"
        >
          <h2
            id="popular-heading"
            className="text-center font-serif text-5xl tracking-tight italic md:text-7xl"
          >
            Popular
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
            {popular.map((post) => (
              <li key={post._id} className="min-w-0">
                <PostTile
                  href={`/blog/${post.slug}`}
                  title={post.title}
                  imageUrl={post.heroImage?.asset?.url}
                  imageAlt={post.heroImage?.alt}
                  excerpt={post.preview}
                  sizes="(min-width:768px) 25vw, 50vw"
                  tall
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* More recent articles */}
      {rest.length > 0 && (
        <section
          aria-labelledby="recent-heading"
          className="shell mt-20 md:mt-32"
        >
          <h2
            id="recent-heading"
            className="text-center font-serif text-5xl tracking-tight italic md:text-7xl"
          >
            Recent articles
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
          <p className="mt-12 text-center">
            <Link href="/blog" className="button">
              All articles
            </Link>
          </p>
        </section>
      )}

      {/* About, in one line */}
      <section
        aria-labelledby="about-heading"
        className="shell mt-20 text-center md:mt-32"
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
        <Link href="/about" className="button mt-6">
          About The Good Standard
        </Link>
      </section>

      <div className="shell">
        <HorizontalAd reserveHeight={0} />
      </div>
    </>
  );
}
