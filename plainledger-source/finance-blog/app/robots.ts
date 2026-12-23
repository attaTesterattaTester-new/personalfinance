import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Pre-launch, crawling stays allowed so that crawlers can see the noindex tag.
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(site.indexable ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
