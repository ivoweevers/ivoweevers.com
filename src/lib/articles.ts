import type { ArticleMeta } from "@/types";

/**
 * Static article data. In the future this could be sourced from a CMS or MDX files.
 * The slug is used in the URL: /articles/{slug}
 */
export const articles: ArticleMeta[] = [
  {
    title: "Anyone Can Build an App Now: Four Strategies to Compete in the AI Era",
    titleTag: "Four Strategies to Compete in the AI Era | Ivo Weevers",
    slug: "four-strategies-to-compete-in-the-ai-era",
    description:
      "AI has made apps quick and cheap to build, so optimisation alone no longer sets you apart. A simple two-by-two \u2013 Deepen, Elevate, Broaden and Cross over \u2013 shows four ways to offer something your app doesn\u2019t today, drawing on what rivals can\u2019t easily copy.",
    publishedAt: "2026-12-23",
    author: "Ivo Weevers",
    tags: ["mobile", "strategy", "AI"],
  },
  {
    title: "How Starbucks Uses Its Mobile App to Win Back the Caf\u00e9",
    titleTag: "How Starbucks Uses Its App to Win Back the Caf\u00e9 | Ivo Weevers",
    slug: "how-starbucks-wins-back-the-cafe",
    description:
      "On a trip to New York I ordered in the app, walked in and left having barely spoken a word. Yet Starbucks wants less of exactly that. How its app wins by owning the relationship, rewarding regulars and smoothing the operation \u2013 with the caf\u00e9 as the hero.",
    publishedAt: "2026-12-22",
    author: "Ivo Weevers",
    tags: ["mobile", "strategy", "case study"],
  },
  {
    title: "Your Biggest Mobile Revenue Opportunity May Be Beyond the Paywall",
    titleTag: "Mobile Revenue Beyond the Paywall | Ivo Weevers",
    slug: "mobile-revenue-beyond-the-paywall",
    description:
      "There are two ways to make more money on mobile, and app teams spend nearly all their time on the smaller one. The bigger opportunity is changing what the business can sell now that the customer carries it in their pocket.",
    publishedAt: "2026-12-04",
    author: "Ivo Weevers",
    tags: ["mobile", "strategy", "monetisation"],
  },
  {
    title: "How Ryanair Turned Its Mobile App into a Profit Engine",
    titleTag: "How the Ryanair App Makes Money | Ivo Weevers",
    slug: "ryanair-app-profit-engine",
    description:
      "There\u2019s a certain irony in one of Europe\u2019s most aggressively low-cost brands becoming a masterclass in high-impact digital strategy.",
    publishedAt: "2026-11-27",
    author: "Ivo Weevers",
    tags: ["mobile", "strategy", "case study"],
  },
  {
    title:
      "Why the Spotify Mobile App Never Lets the Music Stop - Offline Caching as Retention Strategy",
    titleTag: "How Spotify Works Offline (And Why It Matters) | Ivo Weevers",
    slug: "why-spotify-never-lets-the-music-stop",
    description:
      "Driving through the Italian island of Sardinia with a patchy signal, the music never stopped, by design. How Spotify handles the Tunnel Moment to protect habits, subscriptions, and artist payouts all at once.",
    publishedAt: "2026-07-16",
    author: "Ivo Weevers",
    tags: ["mobile", "product", "case study"],
  },
  {
    title: "Why I Wrote 'Pocket Winners' - A Book on Building Successful Apps",
    titleTag: "Why I Wrote 'Pocket Winners' - A Book on Building Winning Apps",
    slug: "why-i-wrote-pocket-winners",
    description:
      "Every now and then, you find yourself in a team where you just *know*. A successful product is no longer something you chase; it becomes the almost inevitable outcome.",
    publishedAt: "2026-05-09",
    author: "Ivo Weevers",
    tags: ["mobile", "product", "book"],
  },
  {
    title: "The Pirate Funnel (AARRR) Is Missing Two Stages",
    titleTag:
      "The Pirate Funnel (AARRR) Is Missing Two Stages | Ivo Weevers",
    slug: "extended-pirate-funnel",
    description:
      "Monthly Active Users (MAU) is the selfie angle of app metrics: flattering, familiar and carefully framed. The well-known Pirate Funnel (AARRR) tells the real story, but it starts too late and stops too early. Here are the two stages most teams leave off the chart.",
    publishedAt: "2026-10-23",
    author: "Ivo Weevers",
    tags: ["mobile", "growth", "metrics"],
  },
  {
    title: "How a Bottle of Wine Helped Us Validate Our First App",
    slug: "how-a-bottle-of-wine-helped-us-validate-our-first-app",
    description:
      "How do you get early customer feedback on a new app when you don't have customers yet? We used a bottle of wine. The conversations it sparked uncovered issues no data dashboard would have shown us.",
    publishedAt: "2026-06-05",
    author: "Ivo Weevers",
    tags: ["mobile", "product", "research"],
  },
  {
    title: "Taste What You Cook - Why Product Teams Must Use Their Own Product",
    titleTag: "Dogfooding Done Right: Use Your Product in the Real World",
    slug: "taste-what-you-cook",
    description:
      "The best mobile opportunities are often discovered away from your desk. The gap between how apps are built and how they're actually used is usually where the strongest strategic opportunities appear.",
    publishedAt: "2026-08-28",
    author: "Ivo Weevers",
    tags: ["mobile", "strategy", "product"],
  },
  {
    title: "How We Increased Onboarding Conversion by 10%, by Removing One Word",
    titleTag: "We Raised Onboarding Conversion 10% by Cutting One Word",
    slug: "boosting-conversion-by-removing-one-word",
    description:
      "On mobile, every word carries weight. Not just because screen space is limited, but because each word competes for the user\u2019s attention and, more importantly, their interpretation.",
    publishedAt: "2026-09-12",
    author: "Ivo Weevers",
    tags: ["mobile", "conversion", "case study"],
  },
];

export function getArticleBySlug(slug: string): ArticleMeta | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getAllArticleSlugs(): string[] {
  return articles.map((article) => article.slug);
}
