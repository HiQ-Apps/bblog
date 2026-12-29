import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import { mainPages } from "./pages";

/**
 * The heart-shaped leaf from the logo, drawn as lines only. It sits large and
 * faint behind the footer.
 */
function LeafHeart() {
  return (
    <svg
      viewBox="-10 -10 940 890"
      fill="none"
      stroke="currentColor"
      strokeWidth="9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="footer-heart"
    >
      {/* The heart, one half at a time, from the dip at the top to the point. */}
      <path d="M460 150C410 60 300 5 190 20C60 40 0 130 0 240C0 430 180 640 460 860" />
      <path d="M460 150C510 60 620 5 730 20C860 40 920 130 920 240C920 430 740 640 460 860" />
      {/* The stem and three pairs of veins. */}
      <path d="M460 150V860" />
      <path d="M460 320C400 240 300 180 180 135M460 320C520 240 620 180 740 135" />
      <path d="M460 540C390 430 260 340 125 285M460 540C530 430 660 340 795 285" />
      <path d="M460 750C400 650 290 560 175 495M460 750C520 650 630 560 745 495" />
    </svg>
  );
}

/**
 * The foot of every page: a full screen of green. As it scrolls into view the
 * leaf behind it drifts into place and the bar of pages drops in at the top;
 * src/app/globals.css has the movement, under "The footer".
 */
export default async function SiteFooter() {
  const { email } = await getSiteSettings();
  const year = new Date().getFullYear();
  const link = "transition-opacity hover:opacity-70";

  return (
    <footer className="site-footer relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-deep text-deep-foreground">
      <LeafHeart />

      {/* The bar of pages, like the one at the top of the page. Phones list them below instead. */}
      <nav aria-label="Site" className="footer-bar hidden md:block">
        <ul className="shell flex justify-center gap-12 text-[1.0625rem]">
          {mainPages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className={`block py-3.5 ${link}`}>
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell flex flex-1 items-center py-14">
        <div className="grid w-full gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16 lg:grid-cols-[1.5fr_1.1fr_1fr]">
          <p className="max-w-[18ch] font-serif text-4xl leading-[1.05] md:text-6xl xl:text-7xl">
            Natural living, cleaner products, and choosing better.
          </p>

          <p className="max-w-[24ch] self-end font-serif text-2xl leading-[1.25] italic md:text-[1.75rem] lg:self-center">
            Practical upgrades you can feel good about, with no fearmongering
            and no perfectionism expected.
          </p>

          <nav aria-label="Pages" className="text-lg md:hidden">
            <ul className="space-y-2">
              {mainPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={link}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-[1.0625rem] leading-relaxed md:col-span-2 lg:col-span-1 lg:self-center">
            <p className="max-w-[36ch] text-white/80">
              Some articles include affiliate links. Editorial coverage stays
              independent and unsponsored unless clearly noted.
            </p>
            <ul className="mt-4 space-y-1.5">
              <li>
                <Link href="/disclaimer" className={link}>
                  Disclaimer and privacy
                </Link>
              </li>
              <li>
                <a href={`mailto:${email}`} className={`break-words ${link}`}>
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="shell pb-6">
        <div className="name-wide footer-name">
          <Link href="/" className="site-name">
            The Good Standard
          </Link>
        </div>
        <div className="mt-5 flex justify-between gap-6 text-[0.9375rem] text-white/70">
          <p>© {year} The Good Standard</p>
          <a href="#top" className={link}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
