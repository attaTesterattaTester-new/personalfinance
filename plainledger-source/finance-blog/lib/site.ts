/** Single source of truth for brand, author and categories. Edit this file to rebrand. */
export const site = {
  name: "Plainledger", // working name: check domain and trademark availability before launch
  tagline: "Money decisions, explained plainly.",
  description:
    "Plain-English guides and free calculators on budgeting, saving, credit, debt, banking, investing and retirement for US readers.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  /** Search engines are blocked until you set SITE_INDEXABLE=true at launch. */
  indexable: process.env.SITE_INDEXABLE === "true",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
};

/** Organization byline until a real person is named. Never add credentials that are not true. */
export const author = {
  slug: "editorial-team",
  name: "Plainledger Editorial Team",
  type: "Organization" as "Organization" | "Person",
  bio: "The editorial team writes and maintains Plainledger's guides and calculators. We cite primary sources and label estimates as estimates. We are not licensed financial advisers and do not give individual advice.",
};

export const categories = [
  { slug: "budgeting", name: "Personal Budgeting", blurb: "Plan your income and spending so bills, goals and daily life all fit." },
  { slug: "saving-money", name: "Saving Money", blurb: "Cut costs and build cash reserves without relying on willpower alone." },
  { slug: "credit-cards", name: "Credit Cards", blurb: "Understand APRs, fees, rewards and how to avoid costly balances." },
  { slug: "credit-scores", name: "Credit Scores", blurb: "How scores and credit reports work, and how to fix errors." },
  { slug: "debt-management", name: "Debt Management", blurb: "Payoff strategies, collector rights and where to get legitimate help." },
  { slug: "personal-loans", name: "Personal Loans", blurb: "Compare offers by total cost and spot loans to avoid." },
  { slug: "banking", name: "Banking", blurb: "Accounts, fees, deposit insurance and moving money safely." },
  { slug: "investing", name: "Investing Education", blurb: "Risk, diversification and fees, explained without stock tips." },
  { slug: "retirement", name: "Retirement Planning", blurb: "Workplace plans, IRAs and estimating what you may need." },
  { slug: "financial-planning", name: "Financial Planning", blurb: "Set priorities for the next year and the next thirty." },
  { slug: "money-management", name: "Money Management", blurb: "Systems for bills, records and everyday money decisions." },
  { slug: "passive-income", name: "Passive Income Education", blurb: "Realistic effort, risk and tax questions behind “passive” income." },
] as const;

export type Category = (typeof categories)[number];
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const PAGE_SIZE = 9;
