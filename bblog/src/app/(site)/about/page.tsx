// The About page. A photo, and optionally a title and text of your own, can be added
// under "About page" in the studio. Until text is added there, the text below is shown.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/lib/sanity";
import { getSiteSettings } from "@/lib/settings";
import { toBody } from "@/lib/article";
import { toPhoto } from "@/lib/photo";
import Body from "@/components/article/Body";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "About",
  description:
    "The Good Standard is an independent editorial exploring sustainable living, ethical fashion, and natural design.",
  alternates: { canonical: "/about" },
};

const query = `*[_id == "about"][0]{ title, photo, body }`;

export default async function AboutPage() {
  const [about, { email }] = await Promise.all([
    client.fetch(query, {}, { next: { revalidate } }).catch(() => null),
    getSiteSettings(),
  ]);

  const photo = toPhoto(about?.photo, 1400);
  const body = toBody(about?.body);

  return (
    <div className="shell pt-10 md:pt-14">
      <h1 className="font-serif text-5xl tracking-tight md:text-6xl">
        {about?.title?.trim() || "About"}
      </h1>

      <div
        className={
          photo
            ? "mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-16"
            : "mt-10"
        }
      >
        <div className="min-w-0 max-w-[62ch]">
          {body.length > 0 ? (
            <div className="font-serif text-[1.1875rem] leading-[1.7] [&_.article-body>:first-child]:mt-0">
              <Body content={body} format="classic" />
            </div>
          ) : (
            <div className="prose-quiet">
              <p>
                <strong className="font-semibold">The Good Standard</strong> is
                an independent editorial exploring sustainable living, ethical
                fashion, and natural design. We believe in thoughtful
                consumption, natural materials, and quiet, enduring style.
              </p>
              <p>
                Our focus is on practical upgrades you can feel good about.
                This means repairing, reusing, and choosing long-lasting pieces
                made from wool, linen, cotton, wood, glass, and steel. No
                fearmongering, no perfectionism. Just clear, useful guidance to
                help you make better choices, little by little.
              </p>
              <p>
                On The Good Standard, you&apos;ll find simple upgrades for your
                home, lifestyle, and daily routines. Some are as small as
                reusing what you already have in new ways; others involve
                finding eco-friendly, <q>buy it for life</q> products that
                actually last.
              </p>
              <p>
                You&apos;ll find seasonal guides, product roundups, and simple
                rituals for a healthier home. When we recommend products,
                it&apos;s because they align with our criteria: natural or
                recycled materials where possible, transparent sourcing, and
                design that&apos;s built to last.
              </p>
              <p>
                If you&apos;re new here, start with our{" "}
                <Link href="/blog" className="text-link">
                  latest articles
                </Link>{" "}
                on natural fabrics, low-waste home basics, and slow wardrobe
                building. Settle in with a cup of tea, browse, and take what
                serves you. Sustainable, natural, and intentional living is a
                lifetime journey.
              </p>
            </div>
          )}

          <div className="prose-quiet mt-5">
            <p>
              For partnerships or inquiries, write to{" "}
              <a href={`mailto:${email}`} className="text-link">
                {email}
              </a>
              .
            </p>
            <p className="font-sans text-[0.9375rem] leading-relaxed text-muted-foreground">
              Some articles include affiliate links. Editorial coverage remains
              independent and unsponsored unless clearly noted. See the{" "}
              <Link href="/disclaimer" className="text-link">
                disclaimer
              </Link>
              .
            </p>
          </div>
        </div>

        {photo && (
          <figure className="max-w-[28rem] lg:order-last lg:max-w-none max-lg:order-first">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              priority
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 448px, 100vw"
              className="block h-auto w-full rounded-md"
            />
            {photo.caption && (
              <figcaption className="mt-3 text-sm text-muted-foreground">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </div>
  );
}
