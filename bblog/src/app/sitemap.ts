// app/sitemap.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllPostSlugs } from "@/queries/Post";
import { getSiteSettings } from "@/lib/settings";

export const revalidate = 3600; // optional: rebuild sitemap hourly

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, { hasLinks }] = await Promise.all([
    getAllPostSlugs(),
    getSiteSettings(),
  ]);

  return [
    { url: SITE_URL, lastModified: new Date() },
    { url: `${SITE_URL}/blog`, lastModified: new Date() },
    { url: `${SITE_URL}/blog/tags`, lastModified: new Date() },
    { url: `${SITE_URL}/about`, lastModified: new Date() },
    ...(hasLinks ? [{ url: `${SITE_URL}/links`, lastModified: new Date() }] : []),
    { url: `${SITE_URL}/disclaimer`, lastModified: new Date() },

    // blog posts
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
