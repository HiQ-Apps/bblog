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

import type { Account } from "../../../site.config";
import { isCurrent, mainPages, type Page } from "./pages";

type Props = {
  accounts: Account[];
  email: string;
};

/** The menu button and its panel. Phones only: wider screens show the bar instead. */
export default function SiteMenu({ accounts, email }: Props) {
  const pages: Page[] = [
    { label: "Home", href: "/" },
    ...mainPages,
    { label: "Disclaimer", href: "/disclaimer" },
  ];

  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  // Close the panel once a link has taken the reader to a new page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close it too if the window grows wide enough for the bar to take over.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 48rem)");
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="flex size-11 cursor-pointer items-center justify-center rounded-md transition-colors hover:text-leaf md:hidden"
      >
        <Menu className="size-6" strokeWidth={1.5} aria-hidden />
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full gap-0 border-l-0 bg-deep p-8 text-deep-foreground sm:max-w-md sm:p-10 [&>button]:top-8 [&>button]:right-8 [&>button]:opacity-100 [&>button>svg]:size-6"
      >
        <SheetTitle className="font-sans text-sm font-normal text-white/75">
          Menu
        </SheetTitle>
        <SheetDescription className="sr-only">
          Pages on The Good Standard
        </SheetDescription>

        <nav aria-label="Main" className="mt-10">
          <ul className="space-y-3">
            {pages.map((page) => {
              const isActive = isCurrent(pathname, page.href);
              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={pathname === page.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`font-serif text-[2.75rem] leading-tight tracking-tight transition-opacity hover:opacity-70 sm:text-5xl ${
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

        <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-10 text-[0.9375rem] text-white/75">
          {accounts.map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener"
                className="transition-colors hover:text-white"
              >
                {item.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${email}`}
              className="transition-colors hover:text-white"
            >
              Email
            </a>
          </li>
        </ul>
      </SheetContent>
    </Sheet>
  );
}
