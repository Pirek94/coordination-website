import type { Section } from "@/lib/blog/rows";
import { siteName, siteUrl } from "@/lib/site";

/**
 * JSON-LD (schema.org) for search engines, shared by the pages that put it in
 * a `<script type="application/ld+json">`.
 */

/**
 * For `dangerouslySetInnerHTML`: "<" is escaped, so a title or answer that
 * contains `</script>` never closes the tag early.
 */
export const jsonLdHtml = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

const ORGANIZATION_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;

/** The business behind the site, with the contact details the footer shows. */
const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/images/apple-touch-icon.png`,
  email: "kontakt@coordination.pl",
  telephone: "+48790485873",
};

/** The home page's: who runs the site and the site itself. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: siteUrl,
      name: siteName,
      inLanguage: "pl-PL",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

/** The lists a post sits in, as its breadcrumbs on the page show them (components/PostArticle). */
const SECTION_CRUMBS: Record<Section, { name: string; path: string }[]> = {
  blog: [{ name: "Baza wiedzy", path: "/wiedza" }],
  podcast: [
    { name: "Podcast PNO", path: "/podcast-pno" },
    { name: "Odcinki podcastu", path: "/podcasty" },
  ],
};

type PostData = {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string | null;
  updatedAt: string;
  /** Absolute URL of the post's main image, if it has one. */
  image?: string;
};

/** A post's: the article itself and the way to it from the home page. */
export function postGraph(post: PostData, section: Section) {
  const url = `${siteUrl}/${post.slug}`;
  const crumbs = [{ name: "Strona główna", path: "/" }, ...SECTION_CRUMBS[section]];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        url,
        inLanguage: "pl-PL",
        datePublished: post.publishedAt ?? undefined,
        dateModified: post.updatedAt,
        // Authors have no page of their own here, so no `url`.
        author: post.author ? { "@type": "Person", name: post.author } : undefined,
        publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: siteName, logo: organization.logo },
        image: post.image,
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ...crumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${siteUrl}${crumb.path}`,
          })),
          { "@type": "ListItem", position: crumbs.length + 1, name: post.title, item: url },
        ],
      },
    ],
  };
}
