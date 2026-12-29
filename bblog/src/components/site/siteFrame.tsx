import SiteHeader from "./siteHeader";
import SiteFooter from "./siteFooter";

/** The header, the footer and the page between them. */
export default function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      {/* The header and the page share a box, so the bar of pages, which stays at
          the top of the window, leaves with the page when the footer arrives. */}
      <div className="flex min-h-svh w-full flex-col pb-16 md:pb-24">
        <SiteHeader />
        <main id="main-content" className="w-full min-w-0 flex-1">
          {children}
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
