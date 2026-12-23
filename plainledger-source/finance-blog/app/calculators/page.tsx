import Link from "next/link";
import { Page } from "@/components/ui";
import { calculators } from "@/lib/calculators";
import { meta } from "@/lib/seo";

export const metadata = meta("Financial Calculators", "Free budget, savings, compound interest, debt payoff and emergency fund calculators.", "/calculators");

export default function Calculators() {
  return (
    <Page title="Financial calculators" intro="Free tools that run in your browser. Your numbers are not sent to us." trail={[["Calculators", "/calculators"]]}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {calculators.map((c) => (
          <li key={c.slug} className="card p-5">
            <h2 className="text-2xl"><Link href={`/calculators/${c.slug}`} className="hover:text-emerald">{c.name}</Link></h2>
            <p className="mt-2">{c.blurb}</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
