import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { site } from "../../site.config";
import { lookVars } from "../../look";

import {
  SITE_NAME,
  SITE_URL,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
} from "@/lib/seo";

// On your own computer only: put back the look last tried with "Try a look",
// before the page is drawn, so it does not flash the usual one first.
const dev = process.env.NODE_ENV === "development";
const restoreLook = `try{var d=document.documentElement,k=JSON.parse(localStorage.getItem("site-look")||"{}");if(k.vars)for(var v in k.vars)d.style.setProperty(v,k.vars[v]);if(k.look&&k.look.width)d.dataset.width=k.look.width}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    title: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: { icon: "/LOGO.png" },
  // Proof of ownership for Pinterest and the ad network.
  other: {
    "p:domain_verify": "e1aca7c406dc455725e10268ffc8105a",
    "fo-verify": "6337d716-9792-4f87-b1bd-7c2886f3c118",
  },
};

// Only what every address shares. The site's own pages get their header, footer,
// analytics and ads from (site)/layout.tsx; the studio at /studio gets none of them.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={fontVariables}
      style={lookVars(site.look) as React.CSSProperties}
      data-width={site.look.width}
      suppressHydrationWarning={dev}
    >
      <body className="antialiased w-full overflow-x-hidden">
        {dev && <script dangerouslySetInnerHTML={{ __html: restoreLook }} />}
        {children}
      </body>
    </html>
  );
}
