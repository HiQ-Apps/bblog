import Link from "next/link";

/**
 * The site's name, running from one edge of the page to the other at the top of
 * every page. Its typeface and size come from the look (see look.ts).
 */
export default function SiteName() {
  return (
    // Phones keep a row above the name, for the menu button.
    <div className="name-wide pt-12 md:pt-8">
      <Link href="/" className="site-name">
        The Good Standard
      </Link>
    </div>
  );
}
