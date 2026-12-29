// A post's page. How it looks is in src/components/article/Article.tsx.
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { client } from "@/lib/sanity";
import { postBySlugDraftQuery, postBySlugQuery } from "@/lib/queries";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";
import { toPost } from "@/lib/article";
import { toShareImage } from "@/lib/photo";
import Article from "@/components/article/Article";
import HorizontalAd from "@/components/composite/horizontalAd";
import RelevantList from "@/components/composite/relevantList";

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

  // What is typed under "Search and sharing" in the studio wins; the headline,
  // opening line and main photo stand in for anything left empty there.
  // The site's name is added after every title, so one typed with the name already on
  // the end ("... | The Good Standard") has it taken off rather than shown twice.
  const typed: string = post.metaTitle?.trim() || post.title || "";
  const named = typed.toLowerCase().endsWith(SITE_NAME.toLowerCase())
    ? typed.slice(0, -SITE_NAME.length).replace(/[\s|\-–—:·]+$/, "")
    : typed;
  const title = named || typed;
  const description =
    post.metaDescription?.trim() || post.preview?.trim() || DEFAULT_DESCRIPTION;
  const ogImage =
    toShareImage(post.metaImage) ||
    toShareImage(post.heroImage) ||
    DEFAULT_OG_IMAGE;

  let canonicalPath = `/blog/${slug}`;
  try {
    if (post.canonicalUrl) canonicalPath = new URL(post.canonicalUrl).pathname;
  } catch {}

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    robots: post.hideFromSearch ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      url: canonicalPath,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: ogImage }],
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updated ?? undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = await fetchPostSSR(slug);
  if (!doc) return notFound();

  const post = toPost(doc);

  return (
    <>
      <Article post={post} />

      <div className="shell">
        <HorizontalAd className="mt-16 max-w-full overflow-hidden" />

        {post.tags.length > 0 && (
          <div className="mt-20">
            <RelevantList tags={post.tags} currentSlug={post.slug} />
          </div>
        )}
      </div>
    </>
  );
}
