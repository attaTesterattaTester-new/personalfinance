import { permanentRedirect } from "next/navigation";
import Listing, { pageCount } from "@/components/Listing";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ page: string }> };

export const generateStaticParams = () => Array.from({ length: pageCount() }, (_, i) => ({ page: String(i + 1) }));

export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return meta(`Blog, page ${page}`, `Personal finance guides, page ${page}.`, `/blog/page/${page}`);
}

export default async function BlogPage({ params }: Props) {
  const page = Number((await params).page);
  if (page === 1) permanentRedirect("/blog");
  return <Listing page={page} />;
}
