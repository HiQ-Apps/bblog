"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PostTile from "@/components/site/postTile";
import type { PostResponse } from "@/types/Post";

export type RelevantCarouselProps = {
  tags: string[];
  currentSlug?: string;
  limit?: number;
  className?: string;
  heading?: string;
};

export type RelatedApiRes =
  | { ok: true; items: PostResponse[]; hasMore: boolean }
  | { ok: false; error: string };

export default function RelevantList({
  tags,
  currentSlug,
  limit = 12,
  className,
  heading = "Related articles",
}: RelevantCarouselProps) {
  const [relatedPosts, setRelatedPosts] = useState<PostResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const canLoad = useMemo(() => Array.isArray(tags) && tags.length > 0, [tags]);

  useEffect(() => {
    if (!canLoad) return;
    const ac = new AbortController();

    async function run() {
      setLoading(true);
      setError(null);
      try {
        const qs = new URLSearchParams();
        qs.set("tags", tags.join(","));
        qs.set("limit", String(limit));
        if (currentSlug) qs.set("currentSlug", currentSlug);

        const res = await fetch(`/api/posts/tags/related?${qs.toString()}`, {
          method: "GET",
          signal: ac.signal,
        });
        if (!res.ok) throw new Error(`Request failed with ${res.status}`);

        const data: RelatedApiRes = await res.json();
        if (!data.ok) throw new Error(data.error);
        setRelatedPosts(data.items);
      } catch (e: any) {
        if (e?.name !== "AbortError")
          setError(e?.message ?? "Failed to load related posts");
      } finally {
        setLoading(false);
      }
    }

    run();
    return () => ac.abort();
  }, [canLoad, currentSlug, limit, tags]);

  // Shuffle once per fetch and take top 3
  const topThree = useMemo(() => {
    const arr = [...relatedPosts];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 3);
  }, [relatedPosts]);

  if (!canLoad) return null;

  return (
    <section className={(className ?? "") + " w-full font-sans"}>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-serif text-3xl">{heading}</h2>
        <Link
          href="/blog/tags"
          className="text-[0.9375rem] whitespace-nowrap transition-colors hover:text-neutral-500"
        >
          Browse topics
        </Link>
      </div>

      {/* Loading state */}
      {loading && (
        <ul
          className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3"
          aria-hidden
        >
          {Array.from({ length: 3 }).map((_, i) => (
            <li key={i}>
              <div className="aspect-[3/2] w-full animate-pulse rounded-md bg-muted" />
              <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-muted" />
            </li>
          ))}
        </ul>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="mt-6 text-sm text-muted-foreground">
          Related articles could not be loaded. Browse topics to find more.
        </p>
      )}

      {/* Empty */}
      {!loading && !error && topThree.length === 0 && (
        <p className="mt-6 text-sm text-muted-foreground">
          No related articles yet. Browse topics to find more.
        </p>
      )}

      {/* List (3 random) */}
      {!loading && !error && topThree.length > 0 && (
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
          {topThree.map((p) => (
            <li key={p._id} className="min-w-0">
              <PostTile
                href={`/blog/${p.slug}`}
                title={p.title}
                imageUrl={p.heroImage?.asset?.url}
                imageAlt={p.heroImage?.alt ?? ""}
                sizes="(min-width:640px) 33vw, 100vw"
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
