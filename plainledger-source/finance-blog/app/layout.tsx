import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import { categories, site } from "@/lib/site";
import { JsonLd } from "@/lib/seo";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], variable: "--f-serif", display: "swap" });
const sans = Public_Sans({ subsets: ["latin"], variable: "--f-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  robots: { index: site.indexable, follow: true },
};

const company = [["About Us", "/about"], ["Contact Us", "/contact"], ["Editorial Policy", "/editorial-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms and Conditions", "/terms"], ["Financial Disclaimer", "/financial-disclaimer"]];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <Header name={site.name} />
        <main id="main">{children}</main>
        <footer className="mt-16 bg-navy text-slate-200">
          <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-serif text-2xl text-white">{site.name}</p>
              <p className="mt-2 text-base">{site.tagline}</p>
            </div>
            <nav aria-label="Topics" className="lg:col-span-2">
              <p className="font-semibold text-white">Topics</p>
              <ul className="mt-2 grid grid-cols-1 gap-1 text-base sm:grid-cols-2">
                {categories.map((c) => <li key={c.slug}><Link href={`/category/${c.slug}`} className="hover:underline">{c.name}</Link></li>)}
              </ul>
            </nav>
            <nav aria-label="Company">
              <p className="font-semibold text-white">Company</p>
              <ul className="mt-2 space-y-1 text-base">
                {company.map(([name, href]) => <li key={href}><Link href={href} className="hover:underline">{name}</Link></li>)}
              </ul>
            </nav>
          </div>
          <p className="wrap border-t border-white/20 py-5 text-sm">
            Educational information only, not financial, tax or legal advice. © {new Date().getFullYear()} {site.name}
          </p>
        </footer>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url }} />
      </body>
    </html>
  );
}
