import { notFound } from "next/navigation";
import { ArticleCard, Empty, Grid, Page } from "@/components/ui";
import { allArticles } from "@/lib/content";
import { categories, getCategory } from "@/lib/site";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  const c = getCategory((await params).slug);
  if (!c) return {};
  const empty = !allArticles().some((a) => a.category === c.slug);
  return meta(`${c.name} Guides`, c.blurb, `/category/${c.slug}`, empty); // empty pages stay out of search
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const list = allArticles().filter((a) => a.category === c.slug);
  return (
    <Page title={c.name} intro={c.blurb} trail={[["Categories", "/categories"], [c.name, `/category/${c.slug}`]]}>
      {list.length ? <Grid>{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</Grid> : <Empty />}
    </Page>
  );
}
