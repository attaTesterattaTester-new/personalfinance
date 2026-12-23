import { notFound } from "next/navigation";
import Calculator from "@/components/Calculator";
import { Page } from "@/components/ui";
import { calculators } from "@/lib/calculators";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => calculators.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = calculators.find((x) => x.slug === slug);
  return c ? meta(c.name, c.blurb, `/calculators/${slug}`) : {};
}

export default async function CalculatorPage({ params }: Props) {
  const { slug } = await params;
  const c = calculators.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <Page title={c.name} intro={c.blurb} trail={[["Calculators", "/calculators"], [c.name, `/calculators/${slug}`]]}>
      <Calculator type={slug} />
      <section className="prose mt-10">
        <h2>How it works</h2>
        {c.how.map((p) => <p key={p}>{p}</p>)}
        <p>Results are estimates for education only.</p>
      </section>
    </Page>
  );
}
