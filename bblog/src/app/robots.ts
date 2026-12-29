// app/robots.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // The studio and its preview page are for writing, not for search engines.
    rules: [{ userAgent: "*", allow: "/", disallow: ["/studio", "/preview"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
