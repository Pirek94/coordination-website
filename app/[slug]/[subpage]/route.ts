import { getDb } from "@/lib/db";
import { VISIBLE } from "@/lib/blog/rows";

/**
 * WordPress gave every image in a post a page of its own under the post
 * (/<post>/<image>/), plus a comments feed (/<post>/feed/). Search engines
 * still have those addresses; they lead back to the post when visitors can
 * see it. Anything else answers 404 at once, not a redirect to a 404. Static
 * routes (/wiedza/strona/2, /faq/...) take precedence over this one.
 */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = await getDb();
  const post = await db.first<{ slug: string }>(
    `SELECT slug FROM posts WHERE slug = ? AND ${VISIBLE}`,
    slug,
    new Date().toISOString(),
  );

  if (!post) {
    return new Response("Nie znaleziono strony.", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
  }

  return Response.redirect(new URL(`/${encodeURIComponent(post.slug)}`, request.url), 301);
}
