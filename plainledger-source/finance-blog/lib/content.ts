import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  date: string;
  updated?: string;
  draft: boolean;
  featured: boolean;
  popular: boolean; // an editor's pick, not a traffic claim
  image?: string;
  imageAlt?: string;
  sources: { title: string; url: string }[];
  body: string;
  minutes: number;
};

const DIR = path.join(process.cwd(), "content", "articles");

export const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Front matter: one `key: value` per line. Lists are written as JSON. */
export function parseArticle(slug: string, raw: string): Article {
  const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${slug}: missing front matter`);
  const d: Record<string, any> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 1) continue;
    const key = line.slice(0, i).trim();
    const v = line.slice(i + 1).trim();
    try {
      d[key] = /^(\[|"|true$|false$)/.test(v) ? JSON.parse(v) : v;
    } catch {
      throw new Error(`${slug}: invalid value for "${key}"`);
    }
  }
  const body = m[2].trim();
  return {
    slug,
    title: d.title || "",
    description: d.description || "",
    category: d.category || "",
    primaryKeyword: d.primaryKeyword || "",
    secondaryKeywords: d.secondaryKeywords || [],
    date: d.date || "",
    updated: d.updated || undefined,
    draft: d.draft === true,
    featured: d.featured === true,
    popular: d.popular === true,
    image: d.image || undefined,
    imageAlt: d.imageAlt || undefined,
    sources: d.sources || [],
    body,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 225)),
  };
}

export function allArticles(dir = DIR): Article[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => parseArticle(f.slice(0, -3), fs.readFileSync(path.join(dir, f), "utf8")))
    .filter((a) => !a.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getArticle = (slug: string) => allArticles().find((a) => a.slug === slug);

export function renderArticle(body: string) {
  const toc: { id: string; text: string; level: number }[] = [];
  const used = new Map<string, number>();
  const html = (marked.parse(body, { async: false }) as string).replace(
    /<h([23])>([\s\S]*?)<\/h\1>/g,
    (_, level, inner) => {
      const base = slugify(inner) || "section";
      const n = used.get(base) || 0;
      used.set(base, n + 1);
      const id = n ? `${base}-${n + 1}` : base;
      toc.push({ id, level: Number(level), text: inner.replace(/<[^>]+>/g, "") });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    },
  );
  return { html, toc };
}

export function related(a: Article, n = 3) {
  const words = new Set(a.secondaryKeywords.concat(a.primaryKeyword).join(" ").toLowerCase().split(/\s+/));
  const score = (b: Article) =>
    (b.category === a.category ? 10 : 0) +
    b.primaryKeyword.toLowerCase().split(/\s+/).filter((w) => words.has(w)).length;
  return allArticles()
    .filter((b) => b.slug !== a.slug)
    .sort((x, y) => score(y) - score(x))
    .slice(0, n);
}

export function search(q: string) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return allArticles().filter((a) => {
    const hay = [a.title, a.description, a.primaryKeyword, ...a.secondaryKeywords, a.body].join(" ").toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}
