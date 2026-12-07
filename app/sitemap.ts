import { siteUrl } from "@/lib/site";
import { listPublishedSlugs } from "@/lib/blog/posts";
import type { MetadataRoute } from "next";

// Built per request from the database, so nothing here needs editing when a
// post is added: it is listed as soon as visitors can see it, including a
// post dated in the future once its time comes. Only a new page of the site
// itself goes in PAGES.
export const dynamic = "force-dynamic";

const PAGES = [
  "/",
  "/dla-kogo",
  "/proces",
  "/wsparcie",
  "/wiedza",
  "/spolecznosc",
  "/podcast-pno",
  "/podcasty",
  "/faq",
  "/regulamin",
  "/polityka-prywatnosci",
];

/** Pages that show the newest posts: they change whenever a post does. */
const POST_LISTS = new Set(["/", "/wiedza", "/podcasty"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPublishedSlugs();
  // ISO strings compare in time order.
  const newest = posts.reduce<string | undefined>((max, post) => (!max || post.updated_at > max ? post.updated_at : max), undefined);
  const entries: MetadataRoute.Sitemap = [
    ...PAGES.map((path) => ({ url: `${siteUrl}${path}`, lastModified: POST_LISTS.has(path) ? newest : undefined })),
    ...posts.map((post) => ({ url: `${siteUrl}/${post.slug}`, lastModified: post.updated_at })),
  ];
  const seen = new Set<string>();

  // A post can never share a page's address (RESERVED_SLUGS), but one URL listed twice makes the sitemap invalid.
  return entries.filter((entry) => !seen.has(entry.url) && seen.add(entry.url));
}
