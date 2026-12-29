// The Links page: the links worth keeping in one place, filled in under "Links page" in the studio.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/lib/sanity";
import { toPhoto, type Photo } from "@/lib/photo";
import { hostname } from "@/lib/article";
import { site } from "../../../../site.config";

export const revalidate = 120;

type Item = {
  _key: string;
  title: string;
  url: string;
  affiliate?: boolean;
  photo?: unknown;
  shop?: string;
  price?: string;
  category?: string;
  note?: string;
};

const query = `*[_id == "links"][0].items[defined(title) && defined(url)]`;

async function getItems(): Promise<Item[]> {
  return (await client.fetch(query, {}, { next: { revalidate } })) ?? [];
}

export async function generateMetadata(): Promise<Metadata> {
  const items = await getItems();
  return {
    title: "Links",
    description: "The products, shops and pages The Good Standard recommends, in one place.",
    alternates: { canonical: "/links" },
    // Search engines are kept away until there is something to find.
    ...(items.length === 0 ? { robots: { index: false } } : {}),
  };
}

const rel = (item: Item) =>
  item.affiliate !== false ? "nofollow sponsored noopener" : "noopener";

export default async function LinksPage() {
  const items = await getItems();

  // Grouped by kind: the kinds named in site.config.ts first, then any typed in by hand.
  const kinds = [...site.linkKinds];
  for (const item of items) {
    if (item.category && !kinds.includes(item.category)) kinds.push(item.category);
  }
  const groups = [
    ...kinds.map((kind) => ({
      kind,
      items: items.filter((item) => item.category === kind),
    })),
    { kind: "More", items: items.filter((item) => !item.category) },
  ].filter((group) => group.items.length > 0);

  const paid = items.some((item) => item.affiliate !== false);
  // With everything under one heading, the heading adds nothing.
  const headed = groups.length > 1 || (groups.length === 1 && groups[0].kind !== "More");

  return (
    <div className="shell pt-10 md:pt-14">
      <header>
        <h1 className="font-serif text-5xl tracking-tight md:text-6xl">Links</h1>
        <p className="mt-4 max-w-[56ch] text-lg text-muted-foreground">
          The products, shops and pages we recommend, in one place.
        </p>
        {paid && (
          <p className="quiet-box mt-6 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            Some of these are affiliate links. If you click and purchase, we may
            earn a small commission at no extra cost to you.{" "}
            <Link href="/disclaimer" className="text-link text-foreground">
              Read the full disclosure
            </Link>
          </p>
        )}
      </header>

      {items.length === 0 && (
        <p className="mt-10 max-w-[56ch] text-lg">
          No links have been added yet.{" "}
          <Link href="/blog" className="text-link">
            Read the blog
          </Link>{" "}
          in the meantime.
        </p>
      )}

      {groups.map((group) => {
        // A link with a photo is shown as a tile, one without as a plain line.
        const tiles: { item: Item; photo: Photo }[] = [];
        const lines: Item[] = [];
        for (const item of group.items) {
          const photo = toPhoto(item.photo, 900);
          if (photo) tiles.push({ item, photo });
          else lines.push(item);
        }

        return (
          <section key={group.kind} className="mt-12 md:mt-16">
            {headed && (
              <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
                {group.kind}
              </h2>
            )}

            {tiles.length > 0 && (
              <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
                {tiles.map(({ item, photo }) => {
                  const shop = item.shop ?? hostname(item.url);
                  return (
                    <li key={item._key} className="min-w-0">
                      <a href={item.url} target="_blank" rel={rel(item)} className="group block">
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-muted">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                            className="object-cover"
                            style={{ objectPosition: photo.focus }}
                          />
                        </div>
                        {shop && (
                          <p className="mt-4 text-sm text-muted-foreground">{shop}</p>
                        )}
                        <h3 className="mt-1 font-serif text-[1.375rem] leading-snug text-balance transition-colors group-hover:text-neutral-500">
                          {item.title}
                        </h3>
                        {item.price && <p className="mt-1 text-[0.9375rem]">{item.price}</p>}
                        {item.note && (
                          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                            {item.note}
                          </p>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}

            {lines.length > 0 && (
              <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
                {lines.map((item) => {
                  const shop = item.shop ?? hostname(item.url);
                  const facts = [shop, item.price].filter(Boolean).join(", ");
                  return (
                    <li key={item._key} className="min-w-0">
                      <a href={item.url} target="_blank" rel={rel(item)} className="group block">
                        <h3 className="font-serif text-[1.375rem] leading-snug text-balance transition-colors group-hover:text-neutral-500">
                          {item.title}
                        </h3>
                        {facts && (
                          <p className="mt-1 text-sm text-muted-foreground">{facts}</p>
                        )}
                        {item.note && (
                          <p className="mt-1.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
                            {item.note}
                          </p>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
