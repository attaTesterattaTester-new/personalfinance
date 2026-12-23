import { notFound } from "next/navigation";
import Form from "@/components/Form";
import { Page } from "@/components/ui";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";
import { meta } from "@/lib/seo";

type Props = { params: Promise<{ legal: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((legal) => ({ legal }));

export async function generateMetadata({ params }: Props) {
  const { legal } = await params;
  const p = pages[legal];
  return p ? meta(p.title, p.description, `/${legal}`) : {};
}

export default async function InfoPage({ params }: Props) {
  const { legal } = await params;
  const p = pages[legal];
  if (!p) notFound();
  return (
    <Page title={p.title} trail={[[p.title, `/${legal}`]]}>
      <div className="prose">
        {p.sections.map(([heading, text]) => (
          <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
        ))}
        {legal === "contact" && (
          <>
            {site.contactEmail && <p>Email: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>}
            <Form kind="contact" />
          </>
        )}
      </div>
    </Page>
  );
}
