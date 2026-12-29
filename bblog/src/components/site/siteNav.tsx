"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrent, mainPages } from "./pages";

/**
 * The bar of pages under the name, on screens wide enough for it.
 * It stays at the top of the window while the name scrolls away.
 * Phones get the menu button instead.
 */
export default function SiteNav() {
  const pathname = usePathname() ?? "/";

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-30 hidden w-full bg-background md:block"
    >
      <ul className="shell flex justify-center gap-10 text-[0.9375rem]">
        {mainPages.map((page) => {
          const here = isCurrent(pathname, page.href);
          return (
            <li key={page.href}>
              <Link
                href={page.href}
                aria-current={pathname === page.href ? "page" : undefined}
                className={`block py-3.5 transition-colors hover:text-leaf ${
                  here ? "font-medium text-leaf" : ""
                }`}
              >
                {page.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
