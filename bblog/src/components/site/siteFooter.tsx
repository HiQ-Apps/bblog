import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import { mainPages } from "./pages";

export default async function SiteFooter() {
  const { accounts, email } = await getSiteSettings();

  const pages = [
    ...mainPages,
    { label: "Disclaimer and privacy", href: "/disclaimer" },
  ];

  return (
    <footer className="mt-16 w-full bg-deep text-deep-foreground md:mt-24">
      <div className="shell grid gap-10 py-12 text-[0.9375rem] md:grid-cols-[2fr_1fr_1fr] md:py-14">
        <div className="max-w-[44ch]">
          <p className="site-name text-4xl leading-tight">The Good Standard</p>
          <p className="mt-4 text-white/75">
            Some articles include affiliate links. Editorial coverage stays
            independent and unsponsored unless clearly noted.
          </p>
        </div>

        <nav aria-label="Site">
          <ul className="space-y-2">
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="transition-opacity hover:opacity-70"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Elsewhere">
          <ul className="space-y-2">
            {accounts.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener"
                  className="transition-opacity hover:opacity-70"
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${email}`}
                className="break-words transition-opacity hover:opacity-70"
              >
                {email}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
