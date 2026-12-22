import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ShareArticleButton } from "@/components/articles/ShareArticleButton";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/section-heading";
import { JsonLdArticle, JsonLdBreadcrumb } from "@/components/seo/JsonLd";
import { articleBodyBySlug } from "@/content/articles";
import { articles, getArticleBySlug, getAllArticleSlugs } from "@/lib/articles";
import { createMetadata, siteConfig } from "@/lib/metadata";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return createMetadata({ title: "Article Not Found", noIndex: true });
  }

  return createMetadata({
    title: article.title,
    titleTag: article.titleTag,
    description: article.description,
    path: `/articles/${article.slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const ArticleBody = articleBodyBySlug[slug];
  const articleUrl = `${siteConfig.url}/articles/${article.slug}`;
  const readNext = articles.filter((a) => a.slug !== slug).slice(0, 3);
  const publishedDate = new Date(article.publishedAt).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "long", year: "numeric" }
  );

  return (
    <>
      <JsonLdArticle
        title={article.title}
        description={article.description}
        slug={article.slug}
        publishedAt={article.publishedAt}
        updatedAt={article.updatedAt}
      />
      <JsonLdBreadcrumb
        items={[
          { name: "Home", href: "/" },
          { name: "Articles", href: "/articles" },
          { name: article.title, href: `/articles/${article.slug}` },
        ]}
      />

      <article className="pt-5 md:pt-8 lg:pt-10 pb-21 md:pb-24 lg:pb-34">
        <Container>
          <div className="max-w-[720px] mx-auto">
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground no-underline hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              &lt; see all articles
            </Link>

            <div className="mt-6">
              <SectionHeading as="h1">{article.title}</SectionHeading>
            </div>

            {/* Author + date byline */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-y border-border py-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/ivo-profile-round.png"
                  alt="Ivo Weevers"
                  width={174}
                  height={174}
                  className="shrink-0 w-11 h-11 rounded-full object-cover"
                />
                <div className="text-sm leading-tight">
                  <p className="font-semibold text-foreground">
                    {article.author}
                  </p>
                  <p className="text-muted-foreground">
                    <time dateTime={article.publishedAt}>{publishedDate}</time>
                  </p>
                </div>
              </div>
              <ShareArticleButton
                title={article.title}
                url={articleUrl}
                variant="solid"
              />
            </div>

            {slug === "why-i-wrote-pocket-winners" && (
              <div className="mt-8 lg:mt-10 flex justify-center">
                <Image
                  src="/images/pocket-winners-book-cover.png"
                  alt="Pocket Winners book cover"
                  width={1024}
                  height={1024}
                  className="w-full max-w-[322px] h-auto"
                />
              </div>
            )}

            {slug === "why-spotify-never-lets-the-music-stop" && (
              <div className="mt-8 lg:mt-10 flex justify-center">
                <Image
                  src="/images/spotify-tunnel-moment.jpg"
                  alt="Spotify logo next to a sailing boat illustration"
                  width={1024}
                  height={317}
                  className="w-full h-auto"
                />
              </div>
            )}

            {slug === "extended-pirate-funnel" && (
              <div className="mt-8 lg:mt-10 flex justify-center">
                <Image
                  src="/images/extended-pirate-funnel.png"
                  alt="The extended pirate funnel: Awareness, Acquisition, Activation, Retention, Revenue, Referral, Reactivation"
                  width={1024}
                  height={317}
                  className="w-full h-auto"
                />
              </div>
            )}

            <div className="article-prose mt-8 lg:mt-10 space-y-4">
              {ArticleBody && <ArticleBody />}
            </div>

            <hr className="mt-12 lg:mt-16 border-t border-border" />

            <div className="mt-8 lg:mt-10 flex items-start gap-5 lg:gap-6">
              <Image
                src="/images/ivo-profile-round.png"
                alt="Ivo Weevers"
                width={174}
                height={174}
                className="shrink-0 w-[72px] h-[72px] lg:w-[88px] lg:h-[88px] rounded-full object-cover"
              />
              <div>
                <p className="text-subheader">Hi, I&apos;m Ivo.</p>
                <p className="mt-2 text-paragraph">
                  Mobile &amp; AI Product Leader, Exited Founder, Best-Selling
                  Author and Early-Stage Investor. Over 20 years, I&apos;ve
                  created and shipped successful, high-growth products used by
                  millions of people. For startups, scale-ups, and enterprises.
                  Recently I have been leading the first AI-powered education
                  apps for schools worldwide.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <ShareArticleButton
                    title={article.title}
                    url={articleUrl}
                    variant="solid"
                  />
                  <Link href="/my-story" className="link-accent text-paragraph">
                    Read more about my book and me
                  </Link>
                </div>
              </div>
            </div>

            {readNext.length > 0 && (
              <div className="mt-12 lg:mt-16">
                <p className="text-subheader">Read next</p>
                <ul className="mt-4 border-t border-border">
                  {readNext.map((a) => (
                    <li key={a.slug} className="border-b border-border">
                      <Link
                        href={`/articles/${a.slug}`}
                        className="block py-4 lg:py-5 text-[18px] md:text-[20px] font-normal leading-snug transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </article>
    </>
  );
}
