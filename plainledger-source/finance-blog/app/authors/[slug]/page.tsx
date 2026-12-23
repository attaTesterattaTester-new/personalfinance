import { notFound } from "next/navigation";
import { ArticleCard, Empty, Grid, Page } from "@/components/ui";
import { allArticles } from "@/lib/content";
import { author } from "@/lib/site";
import { meta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: author.slug }];
export const metadata = meta(author.name, author.bio, `/authors/${author.slug}`);

export default async function Author({ params }: { params: Promise<{ slug: string }> }) {
  if ((await params).slug !== author.slug) notFound();
  const list = allArticles();
  return (
    <Page title={author.name} intro={author.bio} trail={[[author.name, `/authors/${author.slug}`]]}>
      {list.length ? <Grid>{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</Grid> : <Empty />}
    </Page>
  );
}
