"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const pages = [
  { label: "Home", href: "/", exact: true },
  { label: "Articles", href: "/blog", exact: true },
  { label: "Topics", href: "/blog/tags" },
  { label: "About", href: "/about" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const elsewhere = [
  { label: "Instagram", href: "https://www.instagram.com/thegoodstandard" },
  { label: "Etsy shop", href: "https://www.etsy.com/shop/TheGoodStandard" },
];

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  // Close the panel once a link has taken the reader to a new page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-muted"
      >
        <Menu className="size-6" strokeWidth={1.5} aria-hidden />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full gap-0 border-l-0 bg-black p-8 text-white sm:max-w-md sm:p-10 [&>button]:top-8 [&>button]:right-8 [&>button]:opacity-100 [&>button>svg]:size-6"
      >
        <SheetTitle className="font-sans text-sm font-normal text-white/65">
          Menu
        </SheetTitle>
        <SheetDescription className="sr-only">
          Pages on The Good Standard
        </SheetDescription>

        <nav aria-label="Main" className="mt-10">
          <ul className="space-y-3">
            {pages.map((page) => {
              const isActive = page.exact
                ? pathname === page.href
                : pathname === page.href ||
                  pathname.startsWith(`${page.href}/`);
              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`font-serif text-5xl leading-tight tracking-tight underline-offset-8 decoration-1 hover:underline ${
                      isActive ? "italic" : ""
                    }`}
                  >
                    {page.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-10 text-[0.9375rem] text-white/65">
          {elsewhere.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                className="underline-offset-4 hover:text-white hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:contact@thegoodstandard.org"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Email
            </a>
          </li>
        </ul>
      </SheetContent>
    </Sheet>
  );
}
