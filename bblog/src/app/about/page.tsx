import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Good Standard is an independent editorial exploring sustainable living, ethical fashion, and natural design.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="shell pt-10 md:pt-14">
      <h1 className="font-serif text-5xl tracking-tight md:text-6xl">About</h1>

      <div className="prose-quiet mt-10 max-w-[62ch]">
        <p>
          <strong className="font-semibold">The Good Standard</strong> is an
          independent editorial exploring sustainable living, ethical fashion,
          and natural design. We believe in thoughtful consumption, natural
          materials, and quiet, enduring style.
        </p>
        <p>
          Our focus is on practical upgrades you can feel good about. This
          means repairing, reusing, and choosing long-lasting pieces made from
          wool, linen, cotton, wood, glass, and steel. No fearmongering, no
          perfectionism. Just clear, useful guidance to help you make better
          choices, little by little.
        </p>
        <p>
          On The Good Standard, you&apos;ll find simple upgrades for your home,
          lifestyle, and daily routines. Some are as small as reusing what you
          already have in new ways; others involve finding eco-friendly,{" "}
          <q>buy it for life</q> products that actually last.
        </p>
        <p>
          You&apos;ll find seasonal guides, product roundups, and simple
          rituals for a healthier home. When we recommend products, it&apos;s
          because they align with our criteria: natural or recycled materials
          where possible, transparent sourcing, and design that&apos;s built to
          last.
        </p>
        <p>
          If you&apos;re new here, start with our{" "}
          <Link href="/blog" className="text-link">
            latest articles
          </Link>{" "}
          on natural fabrics, low-waste home basics, and slow wardrobe
          building. Settle in with a cup of tea, browse, and take what serves
          you. Sustainable, natural, and intentional living is a lifetime
          journey.
        </p>
        <p>
          For partnerships or inquiries, write to{" "}
          <a href="mailto:contact@thegoodstandard.org" className="text-link">
            contact@thegoodstandard.org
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
  );
}
