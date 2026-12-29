import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";

import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo";
import SiteFrame from "@/components/site/siteFrame";
import LookPanel from "@/components/site/lookPanel";

// Every page readers see. Analytics and ads live here, so the studio never loads them.
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-8FK103BLYZ"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-8FK103BLYZ');
        `}
      </Script>
      {/* React moves this into the page's head. */}
      <script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3628542699195263"
        crossOrigin="anonymous"
      ></script>

      <SiteFrame>{children}</SiteFrame>

      {/* The font and width switcher. Never part of the live site. */}
      {process.env.NODE_ENV === "development" && <LookPanel />}

      {/* Sitewide JSON-LD */}
      <Script
        id="ld-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
          }),
        }}
      />
      <Script
        id="ld-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            logo: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
          }),
        }}
      />
      <Analytics />
    </>
  );
}
