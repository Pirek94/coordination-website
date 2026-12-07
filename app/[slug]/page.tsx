import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostArticle, { heroImage } from "@/components/PostArticle/PostArticle";
import PostCard from "@/components/PostCard/PostCard";
import CtaButton from "@/components/CtaButton/CtaButton";
import Footer from "@/components/Footer/Footer";
import SiteNav from "@/components/SiteNav/SiteNav";
import CommunityTeaser from "@/components/CommunityTeaser/CommunityTeaser";
import { getPublishedPost, listPublishedPosts } from "@/lib/blog/posts";
import { sectionOf } from "@/lib/blog/rows";
import { podcastArtworkOrNull } from "@/lib/podcast";
import { siteUrl } from "@/lib/site";
import { jsonLdHtml, postGraph } from "@/lib/structured-data";
import styles from "./post.module.css";

// Rendered on a post's first visit, then served from the page cache until a
// change in /admin marks it stale (lib/blog/cache.ts). The build renders none:
// it has no database to read them from.
export function generateStaticParams(): { slug: string }[] {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

const DEFAULT_IMAGE = { url: "/images/coordination-og.png", width: 1200, height: 630, alt: "Coordination" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug);

  if (!post) return {};

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.summary;
  const images = post.cover
    ? [{ url: post.cover.src, width: post.cover.width, height: post.cover.height, alt: post.cover.alt || post.title }]
    : [DEFAULT_IMAGE];

  return {
    title,
    description,
    keywords: post.focusKeyword || undefined,
    authors: post.author ? [{ name: post.author }] : undefined,
    alternates: { canonical: `/${post.slug}` },
    openGraph: {
      type: "article",
      locale: "pl_PL",
      siteName: "Coordination",
      url: `/${post.slug}`,
      title,
      description,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: post.author ? [post.author] : undefined,
      section: post.categories[0],
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPublishedPost((await params).slug);

  if (!post) notFound();

  // The newest posts of the same list: other episodes under an episode.
  const section = sectionOf(post);
  const [{ posts: latest }, showArtwork] = await Promise.all([
    listPublishedPosts(1, 4, section),
    // An episode without a cover of its own shows the show's.
    section === "podcast" && !post.cover ? podcastArtworkOrNull() : null,
  ]);
  const related = latest.filter((item) => item.id !== post.id).slice(0, 3);

  const hero = heroImage(post);

  const structuredData = postGraph(
    {
      slug: post.slug,
      title: post.title,
      description: post.seoDescription || post.summary,
      author: post.author,
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
      image: hero ? `${siteUrl}${hero.src}` : undefined,
    },
    section,
  );

  return (
    <>
      <SiteNav variant="subpage" />
      <PostArticle post={post} showArtwork={showArtwork} />

      <div className={styles.community}>
        <div className={styles.communityInner}>
          <CommunityTeaser />
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="related-title">
          <div className={styles.relatedInner}>
            <h2 id="related-title" className={styles.relatedTitle}>
              {section === "podcast" ? "Najnowsze odcinki" : "Najnowsze wpisy"}
            </h2>
            <ul className={styles.relatedList}>
              {related.map((item) => (
                <li key={item.id} className={styles.relatedItem}>
                  <PostCard post={item} headingLevel={3} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Chcesz porozmawiać o swojej firmie?</h2>
          <p className={styles.ctaText}>
            Umów bezpłatną konsultację, podczas której porozmawiamy o Twojej firmie i sprawdzimy, czy możemy realnie pomóc.
          </p>
          <CtaButton href="/#kontakt">Bezpłatna konsultacja</CtaButton>
        </div>
      </section>

      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(structuredData)} />
    </>
  );
}

