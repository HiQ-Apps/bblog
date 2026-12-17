import Image from "next/image";
import Link from "next/link";
import SiteMenu from "./siteMenu";

export default function SiteHeader() {
  return (
    <header className="w-full border-b border-border">
      <div className="shell grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center py-4 sm:py-5">
        {/* Empty first column keeps the logo optically centred. */}
        <span aria-hidden />

        <Link
          href="/"
          className="flex items-center justify-center gap-3"
          aria-label="The Good Standard, home"
        >
          <Image
            src="/LOGO.png"
            alt=""
            width={48}
            height={32}
            priority
            className="h-8 w-auto"
          />
          <span className="font-serif text-[1.625rem] leading-none tracking-tight">
            The Good Standard
          </span>
        </Link>

        <SiteMenu />
      </div>
    </header>
  );
}
