/** Blocks a build if a published article breaks a publishing rule. */
import { allArticles } from "../lib/content";
import { getCategory } from "../lib/site";

const errors: string[] = [];
const keywords = new Map<string, string>();
const titles = new Map<string, string>();
const articles = allArticles();
const slugs = new Set(articles.map((a) => a.slug));
const isDate = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d));

for (const a of articles) {
  const fail = (m: string) => errors.push(`${a.slug}: ${m}`);
  if (!/^[a-z0-9-]+$/.test(a.slug)) fail("file name must be lowercase words joined by hyphens");
  if (!a.title || !a.description) fail("title and description are required");
  if (!getCategory(a.category)) fail(`unknown category "${a.category}"`);
  if (!isDate(a.date) || (a.updated && !isDate(a.updated))) fail("dates must be YYYY-MM-DD");
  if (/^# /m.test(a.body)) fail("body must not contain an H1");
  if (!a.sources.length || a.sources.some((s) => !s.title || !s.url?.startsWith("https://"))) fail("needs sources with https links");
  for (const [map, value, label] of [[keywords, a.primaryKeyword, "primary keyword"], [titles, a.title, "title"]] as const) {
    const key = value.trim().toLowerCase();
    if (!key) fail(`missing ${label}`);
    else if (map.has(key)) fail(`duplicate ${label} with ${map.get(key)}`);
    else map.set(key, a.slug);
  }
  for (const m of a.body.matchAll(/\]\(\/articles\/([^)#]+)/g)) if (!slugs.has(m[1])) fail(`broken internal link to ${m[1]}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Content OK: ${articles.length} published articles.`);
