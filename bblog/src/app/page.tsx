import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HorizontalAd from "@/components/composite/horizontalAd";
import PostTile from "@/components/site/postTile";
import { getHighlightedPosts, getMostRecentPosts } from "@/queries/Post";
import { formatDate } from "@/lib/utils";
import type { PostCard, PostResponse } from "@/types/Post";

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
  const popular = (highlighted ?? []).slice(0, 6);

  return (
    <>
      {/* Opening statement */}
      <section className="shell pt-10 pb-8 md:pt-14 md:pb-10">
        <h1 className="font-serif text-[3.25rem] leading-[0.98] tracking-[-0.02em] text-balance sm:text-7xl lg:text-[7.5rem]">
          Natural living, cleaner products, and choosing better.
        </h1>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted-foreground md:ml-auto">
          An independent guide to sustainable living. Practical upgrades you
          can feel good about, with no fearmongering and no perfectionism.
        </p>
      </section>

      {/* Latest article: one wide photograph, title set large beneath it */}
      {lead && (
        <section aria-labelledby="latest-heading" className="shell">
          <h2 id="latest-heading" className="sr-only">
            Latest article
          </h2>
          <Link href={`/blog/${lead.id}`} className="group block">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md bg-muted md:aspect-[21/9]">
              {lead.thumbnailUrl && (
                <Image
                  src={lead.thumbnailUrl}
                  alt=""
                  fill
                  priority
                  sizes="(min-width:1152px) 1088px, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              )}
            </div>
            <div className="mt-5 grid gap-3 md:mt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
              <p className="text-sm text-muted-foreground">
                Latest
                {formatDate(lead.date) && (
                  <time
                    dateTime={new Date(lead.date).toISOString()}
                    className="block"
                  >
                    {formatDate(lead.date)}
                  </time>
                )}
              </p>
              <div className="min-w-0">
                <p className="font-serif text-4xl leading-[1.08] tracking-tight text-balance underline-offset-[6px] decoration-1 group-hover:underline md:text-[3.25rem]">
                  {lead.title}
                </p>
                {lead.intro && (
                  <p className="mt-5 line-clamp-3 max-w-[60ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
                    {lead.intro}
                  </p>
                )}
                <span className="mt-6 inline-block rounded-full border border-black px-5 py-2 text-[0.9375rem] transition-colors group-hover:bg-black group-hover:text-white">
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
          <div className="flex items-end justify-between gap-4 border-b border-black pb-4">
            <h2
              id="recent-heading"
              className="font-serif text-5xl tracking-tight md:text-6xl"
            >
              Recent articles
            </h2>
            <Link href="/blog" className="text-link pb-1 text-[0.9375rem]">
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

      {/* Popular: the page turns black here */}
      {popular.length > 0 && (
        <section
          aria-labelledby="popular-heading"
          className="mt-14 bg-black py-14 text-white md:mt-20 md:py-16"
        >
          <div className="shell grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
            <div>
              <h2
                id="popular-heading"
                className="font-serif text-5xl tracking-tight md:text-6xl"
              >
                Popular
              </h2>
              <p className="mt-3 max-w-[28ch] text-[0.9375rem] text-white/65">
                The articles readers come back to most.
              </p>
            </div>
            <ul className="divide-y divide-white/20">
              {popular.map((post) => (
                <li key={post._id} className="group/item">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex items-center gap-5 py-6 group-first/item:pt-0 group-last/item:pb-0 sm:gap-7"
                  >
                    <div className="relative aspect-[3/2] w-28 shrink-0 overflow-hidden rounded-md bg-white/10 sm:w-44">
                      {post.heroImage?.asset?.url && (
                        <Image
                          src={post.heroImage.asset.url}
                          alt=""
                          fill
                          sizes="(min-width:640px) 176px, 112px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-xl leading-snug text-balance underline-offset-4 decoration-1 group-hover:underline sm:text-[1.75rem]">
                        {post.title}
                      </p>
                      {post.preview && (
                        <p className="mt-2 line-clamp-2 max-w-[60ch] text-[0.9375rem] leading-relaxed text-white/65 max-sm:hidden">
                          {post.preview}
                        </p>
                      )}
                    </div>
                  </Link>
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
          className="mt-6 inline-block rounded-full border border-black px-5 py-2 text-[0.9375rem] transition-colors hover:bg-black hover:text-white"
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
