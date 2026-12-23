import type { MetadataRoute } from "next";
import { allArticles } from "@/lib/content";
import { calculators } from "@/lib/calculators";
import { pages } from "@/lib/pages";
import { author, categories, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = allArticles();
  const paths = ["/", "/blog", "/categories", "/calculators", `/authors/${author.slug}`,
    ...Object.keys(pages).map((p) => `/${p}`),
    ...calculators.map((c) => `/calculators/${c.slug}`),
    ...categories.filter((c) => articles.some((a) => a.category === c.slug)).map((c) => `/category/${c.slug}`)];
  return [
    ...paths.map((p) => ({ url: site.url + p })),
    ...articles.map((a) => ({ url: `${site.url}/articles/${a.slug}`, lastModified: a.updated || a.date })),
  ];
}
