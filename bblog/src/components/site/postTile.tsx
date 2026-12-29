import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { site } from "../../../site.config";

type PostTileProps = {
  href: string;
  title: string;
  imageUrl?: string | null;
  imageAlt?: string;
  date?: string | null;
  excerpt?: string | null;
  sizes?: string;
  /** Set on the green band, where the title is white. */
  onDark?: boolean;
};

/** Image and title, with the date if site.config.ts asks for it. The building block for every grid of posts. */
export default function PostTile({
  href,
  title,
  imageUrl,
  imageAlt,
  date,
  excerpt,
  sizes = "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw",
  onDark = false,
}: PostTileProps) {
  const prettyDate = site.datesOnCards ? formatDate(date) : "";

  return (
    <article className="min-w-0">
      <Link href={href} className="group block">
        <div
          className={`relative aspect-[3/2] w-full overflow-hidden rounded-md ${
            onDark ? "bg-white/10" : "bg-muted"
          }`}
        >
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={imageAlt ?? ""}
              fill
              sizes={sizes}
              className="object-cover"
            />
          )}
        </div>
        {prettyDate && date && (
          <time
            dateTime={new Date(date).toISOString()}
            className={`mt-4 block text-sm ${onDark ? "text-white/75" : "text-muted-foreground"}`}
          >
            {prettyDate}
          </time>
        )}
        <h3
          className={`font-serif text-[1.375rem] leading-snug text-balance ${
            onDark
              ? "transition-opacity group-hover:opacity-70"
              : "transition-colors group-hover:text-leaf"
          } ${prettyDate ? "mt-1.5" : "mt-4"}`}
        >
          {title}
        </h3>
        {excerpt && (
          <p
            className={`mt-2 line-clamp-2 text-[0.9375rem] leading-relaxed ${
              onDark ? "text-white/75" : "text-muted-foreground"
            }`}
          >
            {excerpt}
          </p>
        )}
      </Link>
    </article>
  );
}
