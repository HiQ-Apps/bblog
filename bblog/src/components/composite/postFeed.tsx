"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import type { PostCard } from "@/types/Post";
import { formatDate } from "@/lib/utils";
import { site } from "../../../site.config";

type Props = {
  initialItems: PostCard[];
  total: number;
  pageSize: number;
};

export default function PostsFeed({ initialItems, total, pageSize }: Props) {
  const [items, setItems] = useState<PostCard[]>(initialItems);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(initialItems.length >= total);

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const hasMore = useMemo(
    () => !done && items.length < total,
    [done, items.length, total]
  );

  const fetchMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    try {
      const nextPage = page + 1;
      const offset = page * pageSize;
      const res = await fetch(
        `/api/posts/paginated?offset=${offset}&limit=${pageSize}`,
        {
          cache: "no-store",
        }
      );
      if (!res.ok) throw new Error("Failed to fetch more posts");

      const data: { items: PostCard[]; total: number } = await res.json();

      setItems((prev) => [...prev, ...data.items]);
      setPage(nextPage);

      const loadedCount = offset + data.items.length;
      if (loadedCount >= data.total || data.items.length === 0) {
        setDone(true);
      }
    } catch {
      setDone(true);
    } finally {
      setLoading(false);
    }
  }, [hasMore, loading, page, pageSize]);

  // Infinite scroll
  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) fetchMore();
      },
      { root: null, rootMargin: "800px 0px", threshold: 0 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, fetchMore]);

  return (
    <>
      <ul className="mt-10 w-full min-w-0 space-y-12 md:space-y-14">
        {items.map((post, idx) => {
          const intro = post.intro?.trim() ?? "";
          const prettyDate = site.datesOnCards ? formatDate(post.date) : "";
          const tags = Array.isArray(post.tags) ? post.tags.slice(0, 4) : [];

          return (
            <li key={post._id}>
              <article>
                <Link
                  href={`/blog/${post.id}`}
                  className="group grid items-center gap-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md bg-muted">
                    {post.thumbnailUrl && (
                      <Image
                        src={post.thumbnailUrl}
                        alt=""
                        fill
                        priority={idx < 2}
                        sizes="(min-width:768px) 40vw, 100vw"
                        className="object-cover"
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    {prettyDate && (
                      <time
                        dateTime={new Date(post.date).toISOString()}
                        className="text-sm text-muted-foreground"
                      >
                        {prettyDate}
                      </time>
                    )}
                    <h2
                      className={`font-serif text-[1.75rem] leading-[1.2] tracking-tight text-balance transition-colors group-hover:text-leaf md:text-[2rem] ${
                        prettyDate ? "mt-1.5" : ""
                      }`}
                    >
                      {post.title}
                    </h2>
                    {intro && (
                      <p className="mt-3 line-clamp-3 max-w-[60ch] leading-relaxed text-muted-foreground">
                        {intro}
                      </p>
                    )}
                    {tags.length > 0 && (
                      <p className="mt-4 text-sm text-muted-foreground">
                        {tags.join(", ")}
                      </p>
                    )}
                  </div>
                </Link>
              </article>
            </li>
          );
        })}
      </ul>

      {/* Sentinel */}
      <div
        ref={sentinelRef}
        className="mt-8 flex h-16 w-full items-center justify-center text-sm text-muted-foreground"
        aria-live="polite"
      >
        {loading && <span>Loading more articles…</span>}
        {!hasMore && !loading && <span>That’s every article so far.</span>}
      </div>
    </>
  );
}
