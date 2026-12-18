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
    [items],
  );

  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!scrollSpy || h2Items.length === 0) return;

    const heads = h2Items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    if (heads.length === 0) return;

    // The current section is the last heading that has scrolled past the
    // top of the viewport. Recomputed from every heading on each scroll, so
    // it stays right when jumping, scrolling fast, or scrolling back up.
    const OFFSET = 120;
    const update = () => {
      let current = heads[0].id;
      for (const el of heads) {
        if (el.getBoundingClientRect().top <= OFFSET) current = el.id;
        else break;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (
        atBottom &&
        heads[heads.length - 1].getBoundingClientRect().top < window.innerHeight
      )
        current = heads[heads.length - 1].id;
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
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
