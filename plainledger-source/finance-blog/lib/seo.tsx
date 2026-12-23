import type { Metadata } from "next";
import { site } from "./site";

export function meta(title: string, description: string, path: string, noindex = false): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_US", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description },
    ...(noindex || !site.indexable ? { robots: { index: false, follow: true } } : {}),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
