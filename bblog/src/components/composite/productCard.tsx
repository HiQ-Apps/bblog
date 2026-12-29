import Image from "next/image";

/** ---------- Shared types ---------- **/
export type PriceSnap = {
  amount: number;
  currency: string;
  retrievedAt?: string;
} | null;

export type ImgSet = {
  small?: string | null;
  medium?: string | null;
  large?: string | null;
};

export type ImgLike = string | { asset?: { url?: string } } | ImgSet | null;

export type GenericProduct = {
  /** Required */
  title: string;
  /** Link to product page */
  url?: string | null;
  /** Main image (string URL, Sanity image {asset: {url}}, or ImgSet) */
  image?: ImgLike;
  /** Optional bits */
  description?: string | null;
  priceSnapshot?: PriceSnap;
  /** A price already written out, such as "$19.99". Used when there is no snapshot. */
  price?: string | null;
  retailer?: string | null; // e.g. "Amazon", "Etsy"
  features?: string[]; // short bullet list
};

/** ---------- Utils (kept local to the card) ---------- **/
function imgUrl(u?: ImgLike, want: "large" | "medium" | "small" = "large") {
  if (!u) return null;
  if (typeof u === "string") return u;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if ("asset" in (u as any)) return (u as any)?.asset?.url ?? null;
  const s = u as ImgSet;
  return s?.[want] ?? s?.large ?? s?.medium ?? s?.small ?? null;
}

function fmtPrice(p?: PriceSnap) {
  if (!p || !p.amount || !p.currency) return null;
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: p.currency,
      minimumFractionDigits: 2,
    }).format(p.amount);
  } catch {
    return `$${p.amount}`;
  }
}

function domain(u?: string | null) {
  try {
    if (!u) return null;
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** ---------- Component ---------- **/
export default function ProductCard({
  product,
  className,
}: {
  product: GenericProduct;
  className?: string;
}) {
  const { title, description, image, url, priceSnapshot, retailer, features } =
    product;

  const img = imgUrl(image);
  const prettyPrice = fmtPrice(priceSnapshot) ?? (product.price?.trim() || null);

  const site = retailer ?? domain(url) ?? "shop";

  return (
    <article
      itemScope
      itemType="https://schema.org/Product"
      className={`not-prose my-8 font-sans ${className ?? ""}`}
    >
      <div className="grid items-center gap-5 rounded-md border border-black p-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-7 sm:p-6">
        {img && (
          <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden bg-white sm:max-w-none">
            <Image
              src={img}
              alt={title || "Product image"}
              fill
              className="object-contain object-center"
              sizes="(min-width:640px) 200px, 240px"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}

        <div className={`min-w-0 ${img ? "" : "sm:col-span-2"}`}>
          <p className="text-sm text-muted-foreground">{site}</p>
          <h3
            itemProp="name"
            className="mt-1 font-serif text-2xl leading-snug break-words"
          >
            {title}
          </h3>

          {description && (
            <p
              itemProp="description"
              className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground break-words"
            >
              {description}
            </p>
          )}

          {features?.length ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[0.9375rem] leading-relaxed break-words">
              {features.slice(0, 5).map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          ) : null}

          {url && (
            <a
              href={url}
              target="_blank"
              rel="nofollow sponsored noopener"
              aria-label={`View ${title} on ${site}`}
              className="button mt-5"
            >
              {prettyPrice ? `${prettyPrice} on ${site}` : `View on ${site}`}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** The same product, set upright for a grid: photo on top, button at the foot. */
export function ProductTile({ product }: { product: GenericProduct }) {
  const { title, description, image, url, priceSnapshot, retailer } = product;

  const img = imgUrl(image);
  const prettyPrice = fmtPrice(priceSnapshot) ?? (product.price?.trim() || null);
  const site = retailer ?? domain(url) ?? "shop";

  return (
    <article
      itemScope
      itemType="https://schema.org/Product"
      className="not-prose flex h-full min-w-0 flex-col rounded-md border border-black p-4 font-sans sm:p-5"
    >
      {img && (
        <div className="relative aspect-square w-full overflow-hidden bg-white">
          <Image
            src={img}
            alt={title || "Product image"}
            fill
            className="object-contain object-center"
            sizes="(min-width:1024px) 300px, (min-width:640px) 45vw, 90vw"
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
      <p className="mt-4 text-sm text-muted-foreground">{site}</p>
      <h3
        itemProp="name"
        className="mt-1 line-clamp-3 font-serif text-xl leading-snug break-words"
      >
        {title}
      </h3>
      {description && (
        <p
          itemProp="description"
          className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted-foreground break-words"
        >
          {description}
        </p>
      )}
      {url && (
        <div className="mt-auto pt-5">
          <a
            href={url}
            target="_blank"
            rel="nofollow sponsored noopener"
            aria-label={`View ${title} on ${site}`}
            className="button block px-4 text-center"
          >
            {prettyPrice ? `${prettyPrice} on ${site}` : `View on ${site}`}
          </a>
        </div>
      )}
    </article>
  );
}

/** A product block from a post's body, whichever kind it is, in the card's own terms. */
export function toProduct(value: any): GenericProduct | null {
  if (value?._type === "amazonProduct") {
    const product = value.product;
    if (!product) return null;
    return {
      title: product.title,
      description: product.description ?? null,
      image: product.imageUrl ?? null,
      url: product.detailPageUrl ?? undefined,
      priceSnapshot: product.priceSnapshot ?? null,
      retailer: "Amazon",
      features: product.features,
    };
  }
  return {
    title: value?.productName ?? value?.imageAlt ?? "Product",
    url: value?.link?.trim() || undefined,
    image: value?.image ?? null,
    description: value?.description?.trim() || null,
    price: value?.price ?? null,
    retailer: value?.retailer ?? null,
    features: value?.features ?? [],
  };
}
