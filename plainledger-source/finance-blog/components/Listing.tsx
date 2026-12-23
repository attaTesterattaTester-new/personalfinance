import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, Empty, Grid, Page } from "./ui";
import { allArticles } from "@/lib/content";
import { categories, PAGE_SIZE } from "@/lib/site";

export const pageCount = () => Math.max(1, Math.ceil(allArticles().length / PAGE_SIZE));

export default function Listing({ page }: { page: number }) {
  const total = pageCount();
  if (!Number.isInteger(page) || page < 1 || page > total) notFound();
  const list = allArticles().slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const href = (n: number) => (n === 1 ? "/blog" : `/blog/page/${n}`);
  return (
    <Page title={page === 1 ? "Blog" : `Blog, page ${page}`} trail={[["Blog", "/blog"]]}>
      <nav aria-label="Filter by category" className="mb-8 flex flex-wrap gap-2 text-base">
        {categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-full border border-slate-300 px-3 py-1 hover:border-emerald">{c.name}</Link>)}
      </nav>
      {list.length ? <Grid>{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</Grid> : <Empty />}
      {total > 1 && (
        <nav aria-label="Pagination" className="mt-10 flex gap-5">
          {Array.from({ length: total }, (_, i) => (
            <Link key={i} href={href(i + 1)} aria-current={i + 1 === page ? "page" : undefined} className="link aria-[current]:no-underline">{i + 1}</Link>
          ))}
        </nav>
      )}
    </Page>
  );
}
