import Link from "next/link";
import { ArticleCard, Grid, Section } from "@/components/ui";
import Form from "@/components/Form";
import { allArticles, type Article } from "@/lib/content";
import { calculators } from "@/lib/calculators";
import { author, categories, site } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = { ...meta(site.tagline, site.description, "/"), title: { absolute: `${site.name}: ${site.tagline}` } };

const tips = [
  { text: "Check your credit reports for errors. You can get them free at the official site.", label: "AnnualCreditReport.com", url: "https://www.annualcreditreport.com/" },
  { text: "Before investing with anyone, look up the person and the firm.", label: "Investor.gov", url: "https://www.investor.gov/" },
  { text: "Be wary of anyone who demands payment by gift card, wire or cryptocurrency.", label: "FTC consumer advice", url: "https://consumer.ftc.gov/" },
];

export default function Home() {
  const all = allArticles();
  const rows: [string, Article[]][] = [
    ["Featured", all.filter((a) => a.featured).slice(0, 3)],
    ["Latest articles", all.slice(0, 6)],
    ["Popular reads", all.filter((a) => a.popular).slice(0, 3)],
  ];
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="kicker">Personal finance for US households</p>
            <h1 className="mt-3 text-4xl sm:text-6xl">{site.tagline}</h1>
            <p className="mt-5 max-w-xl text-xl text-slate-600">{site.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href="/calculators" className="btn">Use the calculators</Link>
              <Link href="/categories" className="link">Browse topics</Link>
            </div>
          </div>
          <ul className="rounded bg-navy p-6 text-white">
            {calculators.map((c) => (
              <li key={c.slug} className="border-b border-white/20 py-3 last:border-0">
                <Link href={`/calculators/${c.slug}`} className="font-serif text-xl hover:underline">{c.name}</Link>
                <p className="text-sm text-emerald-200">{c.blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {rows.map(([title, list]) => list.length > 0 && (
        <Section key={title} title={title} href="/blog"><Grid>{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</Grid></Section>
      ))}

      <Section title="Browse by category" href="/categories">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.slug} className="card p-4">
              <Link href={`/category/${c.slug}`} className="font-serif text-xl text-navy hover:text-emerald">{c.name}</Link>
              <p className="mt-1 text-base text-slate-600">{c.blurb}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Financial tips">
        <ul className="grid gap-6 md:grid-cols-3">
          {tips.map((t) => (
            <li key={t.url} className="border-l-4 border-emerald pl-4">{t.text} <a href={t.url} className="link" rel="noopener">{t.label}</a></li>
          ))}
        </ul>
      </Section>

      <Section title="Who writes this">
        <p className="max-w-3xl">{author.bio}</p>
        <Link href={`/authors/${author.slug}`} className="link">About the author</Link>
      </Section>

      <Section title="Our editorial standards">
        <p className="max-w-3xl">We cite primary sources, show the math behind our examples, date our updates and correct errors openly.</p>
        <Link href="/editorial-policy" className="link">Read the editorial policy</Link>
      </Section>

      <section className="bg-mist">
        <div className="wrap py-12">
          <h2 className="text-3xl">Newsletter</h2>
          <p className="my-3">New guides by email. See our <Link href="/privacy-policy" className="link">privacy policy</Link>.</p>
          <Form kind="newsletter" />
        </div>
      </section>
    </>
  );
}
