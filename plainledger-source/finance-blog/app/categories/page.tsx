import Link from "next/link";
import { Page } from "@/components/ui";
import { allArticles } from "@/lib/content";
import { categories } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta("All Categories", "Browse personal finance topics from budgeting to retirement.", "/categories");

export default function Categories() {
  const all = allArticles();
  return (
    <Page title="All categories" trail={[["Categories", "/categories"]]}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const n = all.filter((a) => a.category === c.slug).length;
          return (
            <li key={c.slug} className="card p-5">
              <h2 className="text-2xl"><Link href={`/category/${c.slug}`} className="hover:text-emerald">{c.name}</Link></h2>
              <p className="mt-2">{c.blurb}</p>
              <p className="mt-2 text-sm text-slate-500">{n} {n === 1 ? "article" : "articles"}</p>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}
