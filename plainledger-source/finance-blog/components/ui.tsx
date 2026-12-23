import Link from "next/link";
import type { ReactNode } from "react";
import type { Article } from "@/lib/content";
import { getCategory, site } from "@/lib/site";
import { JsonLd } from "@/lib/seo";

export const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

/** Featured image: the article's own file, or a generated chart-style cover. */
export function Cover({ article, priority = false }: { article: Article; priority?: boolean }) {
  if (article.image)
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={article.image} alt={article.imageAlt || article.title} width={1200} height={675}
        loading={priority ? "eager" : "lazy"} className="aspect-video w-full object-cover" />
    );
  const seed = [...article.slug].reduce((s, c) => s + c.charCodeAt(0), 0);
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={`Decorative chart cover for ${article.title}`} className="aspect-video w-full bg-navy">
      {Array.from({ length: 8 }, (_, i) => {
        const h = 24 + i * 10 + ((seed * (i + 3)) % 30);
        return <rect key={i} x={28 + i * 34} y={180 - h} width="22" height={h} fill="#10b981" opacity={0.3 + i * 0.09} />;
      })}
    </svg>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card group relative">
      <Cover article={article} />
      <div className="p-5">
        <p className="kicker">{getCategory(article.category)?.name}</p>
        <h3 className="mt-2 text-xl">
          <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-emerald">{article.title}</Link>
        </h3>
        <p className="mt-2 text-slate-600">{article.description}</p>
        <p className="mt-3 text-sm text-slate-500">{formatDate(article.date)} · {article.minutes} min read</p>
      </div>
    </article>
  );
}

export const Grid = ({ children }: { children: ReactNode }) => <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;

export function Section({ title, href, children }: { title: string; href?: string; children: ReactNode }) {
  return (
    <section className="wrap py-12">
      <div className="mb-6 flex items-end justify-between gap-4 border-b-2 border-navy pb-3">
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
        {href && <Link href={href} className="link whitespace-nowrap">View all</Link>}
      </div>
      {children}
    </section>
  );
}

export function Breadcrumbs({ trail }: { trail: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...trail];
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <ol className="flex flex-wrap gap-x-2">
        {all.map(([name, path], i) => (
          <li key={path} className="flex gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === all.length - 1 ? <span aria-current="page">{name}</span> : <Link href={path} className="hover:underline">{name}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: all.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })) }} />
    </nav>
  );
}

export function Page({ title, intro, trail, children }: { title: string; intro?: string; trail: [string, string][]; children: ReactNode }) {
  return (
    <div className="wrap py-10">
      <Breadcrumbs trail={trail} />
      <h1 className="mt-5 max-w-3xl text-4xl sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg text-slate-600">{intro}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

export const Empty = () => (
  <p className="rounded border border-dashed border-slate-300 p-6 text-slate-600">
    No articles published here yet. In the meantime, try our <Link href="/calculators" className="link">free calculators</Link>.
  </p>
);
