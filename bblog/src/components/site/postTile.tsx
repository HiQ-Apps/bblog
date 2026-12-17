import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

type PostTileProps = {
  href: string;
  title: string;
  imageUrl?: string | null;
  imageAlt?: string;
  date?: string | null;
  excerpt?: string | null;
  sizes?: string;
};

/** Image, date and title. The quiet building block for every grid of posts. */
export default function PostTile({
  href,
  title,
  imageUrl,
  imageAlt,
  date,
  excerpt,
  sizes = "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw",
}: PostTileProps) {
  const prettyDate = formatDate(date);

  return (
    <article className="min-w-0">
      <Link href={href} className="group block">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md bg-muted">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={imageAlt ?? ""}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          )}
        </div>
        {prettyDate && date && (
          <time
            dateTime={new Date(date).toISOString()}
            className="mt-4 block text-sm text-muted-foreground"
          >
            {prettyDate}
          </time>
        )}
        <h3 className="mt-1.5 font-serif text-[1.375rem] leading-snug text-balance underline-offset-4 decoration-1 group-hover:underline">
          {title}
        </h3>
        {excerpt && (
          <p className="mt-2 line-clamp-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {excerpt}
          </p>
        )}
      </Link>
    </article>
  );
}
