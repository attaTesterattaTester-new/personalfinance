import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, Breadcrumbs, Cover, Grid, Section, formatDate } from "@/components/ui";
import { allArticles, getArticle, related, renderArticle } from "@/lib/content";
import { author, getCategory, site } from "@/lib/site";
import { JsonLd, meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => allArticles().map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const m = meta(a.title, a.description, `/articles/${a.slug}`);
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: a.date, modifiedTime: a.updated || a.date,
    images: [a.image || "/opengraph-image"] } };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const c = getCategory(a.category)!;
  const url = `${site.url}/articles/${a.slug}`;
  const { html, toc } = renderArticle(a.body);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(a.title);
  const share = [["X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`], ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ["Email", `mailto:?subject=${t}&body=${u}`]];
  const more = related(a);
  return (
    <>
      <article className="wrap py-10">
        <Breadcrumbs trail={[[c.name, `/category/${c.slug}`], [a.title, `/articles/${a.slug}`]]} />
        <header className="mt-5 max-w-3xl">
          <p className="kicker">{c.name}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{a.title}</h1>
          <p className="mt-4 text-xl text-slate-600">{a.description}</p>
          <p className="mt-4 text-base">
            By <Link href={`/authors/${author.slug}`} className="link">{author.name}</Link> · Published <time dateTime={a.date}>{formatDate(a.date)}</time>
            {a.updated && <> · Updated <time dateTime={a.updated}>{formatDate(a.updated)}</time></>} · {a.minutes} min read
          </p>
        </header>
        <div className="mt-8 max-w-3xl"><Cover article={a} priority /></div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_260px]">
          <div className="min-w-0 lg:order-first">
            <p className="rounded bg-mist p-4 text-base">
              This is general education, not personal advice. Check current terms and rules before acting. <Link href="/financial-disclaimer" className="link">Disclaimer</Link>
            </p>
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
            {a.sources.length > 0 && (
              <section className="prose">
                <h2>Sources</h2>
                <ul>{a.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener">{s.title}</a></li>)}</ul>
              </section>
            )}
            <p className="mt-8 flex flex-wrap gap-4 text-base">Share: {share.map(([n, href]) => <a key={n} href={href} className="link" target="_blank" rel="noopener noreferrer">{n}</a>)}</p>
          </div>
          {toc.length > 0 && (
            <nav aria-label="Table of contents" className="order-first self-start rounded border border-slate-200 p-4 text-base lg:sticky lg:top-4">
              <p className="font-semibold text-navy">In this article</p>
              <ul className="mt-2 space-y-1">{toc.map((h) => <li key={h.id} className={h.level === 3 ? "pl-4" : ""}><a href={`#${h.id}`} className="hover:underline">{h.text}</a></li>)}</ul>
            </nav>
          )}
        </div>
      </article>
      {more.length > 0 && <Section title="Related articles"><Grid>{more.map((r) => <ArticleCard key={r.slug} article={r} />)}</Grid></Section>}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description,
        image: a.image ? site.url + a.image : `${site.url}/opengraph-image`, datePublished: a.date, dateModified: a.updated || a.date,
        mainEntityOfPage: url, author: { "@type": author.type, name: author.name, url: `${site.url}/authors/${author.slug}` },
        publisher: { "@type": "Organization", name: site.name, url: site.url } }} />
    </>
  );
}
