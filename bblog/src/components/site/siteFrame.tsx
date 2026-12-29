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
      <div className="flex min-h-screen w-full flex-col">
        <SiteHeader />
        <main id="main-content" className="w-full min-w-0 flex-1">
          {children}
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
