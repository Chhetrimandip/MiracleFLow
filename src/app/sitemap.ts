import type { MetadataRoute } from "next";

import { client } from "@/sanity/lib/client";
import { postsSitemapQuery } from "@/sanity/lib/queries";
import { siteUrl } from "@/lib/site";

// Regenerate the sitemap at most once an hour so new posts show up
// without a full redeploy.
export const revalidate = 3600;

interface SitemapPost {
  slug: string;
  publishedAt?: string;
  _updatedAt?: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static, hand-maintained routes.
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    { url: `${siteUrl}/privacy` },
    { url: `${siteUrl}/data-deletion` },
  ];

  // Blog posts, pulled live from Sanity.
  let postRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await client.fetch<SitemapPost[]>(postsSitemapQuery);
    postRoutes = posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post._updatedAt || post.publishedAt || Date.now()),
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch {
    // If Sanity is unreachable at build/revalidate time, still ship the
    // static sitemap rather than failing the whole route.
    postRoutes = [];
  }

  return [...staticRoutes, ...postRoutes];
}
