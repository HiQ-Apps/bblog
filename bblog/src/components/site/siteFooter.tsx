import Link from "next/link";

const elsewhere = [
  { label: "Instagram", href: "https://www.instagram.com/thegoodstandard" },
  { label: "Etsy shop", href: "https://www.etsy.com/shop/TheGoodStandard" },
];

export default function SiteFooter() {
  return (
    <footer className="mt-14 w-full bg-black text-white">
      <div className="shell grid gap-10 py-12 text-[0.9375rem] md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-[44ch]">
          <p className="font-serif text-4xl tracking-tight">The Good Standard</p>
          <p className="mt-4 text-white/65">
            Some articles include affiliate links. Editorial coverage stays
            independent and unsponsored unless clearly noted.
          </p>
        </div>

        <nav aria-label="Site">
          <ul className="space-y-2">
            <li>
              <Link href="/blog" className="hover:underline underline-offset-4">
                Articles
              </Link>
            </li>
            <li>
              <Link
                href="/blog/tags"
                className="hover:underline underline-offset-4"
              >
                Topics
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:underline underline-offset-4"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/disclaimer"
                className="hover:underline underline-offset-4"
              >
                Disclaimer and privacy
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Elsewhere">
          <ul className="space-y-2">
            {elsewhere.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener"
                  className="hover:underline underline-offset-4"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:contact@thegoodstandard.org"
                className="hover:underline underline-offset-4"
              >
                contact@thegoodstandard.org
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
