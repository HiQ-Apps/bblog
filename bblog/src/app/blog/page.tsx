// app/blog/page.tsx
import "server-only";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPostsPaginated } from "@/queries/Post";
import PostsFeed from "@/components/composite/postFeed";
import HorizontalAd from "@/components/composite/horizontalAd";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Articles",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const PAGE_SIZE = 6;
  const { items, total } = await getAllPostsPaginated(0, PAGE_SIZE);
  if (!items) return notFound();

  return (
    <div className="shell pt-10 md:pt-14">
      <header>
        <h1 className="font-serif text-5xl tracking-tight md:text-6xl">
          Articles
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Clean living, cozy rituals, and sustainable picks.
        </p>
      </header>

      <PostsFeed initialItems={items} total={total} pageSize={PAGE_SIZE} />

      <HorizontalAd className="mt-10" />
    </div>
  );
}
