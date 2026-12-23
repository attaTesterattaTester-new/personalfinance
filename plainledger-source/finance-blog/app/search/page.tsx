import Link from "next/link";
import { ArticleCard, Grid, Page } from "@/components/ui";
import { search } from "@/lib/content";
import { calculators } from "@/lib/calculators";
import { categories } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta("Search", "Search our guides, topics and calculators.", "/search", true);

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw || "").slice(0, 80).trim();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const match = (s: string) => terms.length > 0 && terms.every((t) => s.toLowerCase().includes(t));
  const articles = search(q);
  const pages = [
    ...categories.filter((c) => match(`${c.name} ${c.blurb}`)).map((c) => [c.name, `/category/${c.slug}`]),
    ...calculators.filter((c) => match(`${c.name} ${c.blurb}`)).map((c) => [c.name, `/calculators/${c.slug}`]),
  ];
  return (
    <Page title="Search" trail={[["Search", "/search"]]}>
      <form action="/search" role="search" className="mb-8 flex max-w-xl gap-2">
        <input name="q" type="search" defaultValue={q} required maxLength={80} aria-label="Search" className="field !mt-0" />
        <button className="btn">Search</button>
      </form>
      {q && <p className="mb-5">{articles.length + pages.length} results for “{q}”</p>}
      {pages.length > 0 && <ul className="mb-8">{pages.map(([name, href]) => <li key={href}><Link href={href} className="link">{name}</Link></li>)}</ul>}
      <Grid>{articles.map((a) => <ArticleCard key={a.slug} article={a} />)}</Grid>
    </Page>
  );
}
