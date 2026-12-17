// components/composite/tableOfContents.tsx
"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

export type TocItem = { id: string; text: string; level: 2 | 3 };

type Props = {
  items: TocItem[];
  title?: string;
  className?: string;
  scrollSpy?: boolean;
};

export default function TableOfContents({
  items,
  title = "On this page",
  className = "",
  scrollSpy = true,
}: Props) {
  // Only H2s
  const h2Items = useMemo(
    () => (items ?? []).filter((i) => i.level === 2),
    [items]
  );

  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!scrollSpy || h2Items.length === 0) return;

    const heads = h2Items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    if (heads.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
          return;
        }

        const above = entries
          .filter((e) => e.boundingClientRect.top < 100)
          .sort((a, b) => b.boundingClientRect.top - a.boundingClientRect.top);

        if (above[0]?.target?.id) setActiveId(above[0].target.id);
      },
      {
        root: null,
        rootMargin: "0px 0px -70% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    heads.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [h2Items, scrollSpy]);

  if (h2Items.length === 0) return null;

  return (
    <nav aria-label="On this page" className={`font-sans ${className}`}>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 border-l border-border">
        {h2Items.map((it) => {
          const isActive = activeId === it.id;
          return (
            <li key={it.id}>
              <Link
                href={`#${it.id}`}
                className={`-ml-px block border-l py-1.5 pl-4 text-sm leading-snug transition-colors break-words ${
                  isActive
                    ? "border-black text-black"
                    : "border-transparent text-muted-foreground hover:text-black"
                }`}
                aria-current={isActive ? "true" : undefined}
              >
                {it.text}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
