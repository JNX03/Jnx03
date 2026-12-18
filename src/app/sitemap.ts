import type { MetadataRoute } from "next";
import { PAGES, POSTS, SITE } from "@/lib/data";

import { showcase } from "@/lib/showcase";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = [
    { url: SITE.url, lastModified: now, changeFrequency: "monthly" as const, priority: 1 },
    ...PAGES.map((p) => ({
      url: `${SITE.url}${p.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...showcase.map(work => ({ url: SITE.url + work.path })),
    ...POSTS.map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
  return pages.flatMap(page => [page, {...page, url:page.url.replace(SITE.url,SITE.url+"/th")}]);
}
