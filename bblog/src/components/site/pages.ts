// The pages named in the bar across the top, in the phone menu and in the footer.

export type Page = { label: string; href: string };

export const mainPages: Page[] = [
  { label: "Blog", href: "/blog" },
  { label: "Topics", href: "/blog/tags" },
  { label: "Links", href: "/links" },
  { label: "About", href: "/about" },
];

/** True when the reader is on this page, or reading something that belongs to it. */
export function isCurrent(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/blog") {
    // An article counts as the blog; the topics page has its own place in the bar.
    return (
      pathname === "/blog" ||
      (pathname.startsWith("/blog/") && !pathname.startsWith("/blog/tags"))
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
