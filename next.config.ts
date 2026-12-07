import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // A second dev server (a preview running next to the main one) points this
  // at its own folder instead of corrupting the running server's .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Pages the old coordination.pl had that this site no longer does: their
  // addresses are indexed, so they lead somewhere instead of a 404.
  // 301 rather than Next's `permanent: true` (308): the status search engines
  // and old crawlers know best for a page that moved. Paths these take are in
  // RESERVED_SLUGS (lib/blog/posts.ts), so no post can hide behind them.
  // Trailing-slash variants (/feed/) reach these after Next's own redirect.
  // /?p=<id>, /?s= and /wp-content/uploads/... are handled in worker.ts.
  async redirects() {
    return [
      { source: "/o-nas", destination: "/", statusCode: 301 },
      // The consulting offer is the home page now; its FAQ moved to /faq.
      { source: "/doradztwo-dla-firm", destination: "/", statusCode: 301 },
      { source: "/kontakt", destination: "/#kontakt", statusCode: 301 },
      { source: "/blog", destination: "/wiedza", statusCode: 301 },
      { source: "/podcast", destination: "/podcasty", statusCode: 301 },
      // WordPress kept podcast entries under their own prefix; here they are
      // posts at /<slug>, listed at /podcasty.
      { source: "/odcinek-podcastu", destination: "/podcasty", statusCode: 301 },
      // `:rest*` also takes the episode's image pages (/odcinek-podcastu/<slug>/<image>).
      { source: "/odcinek-podcastu/:slug/:rest*", destination: "/:slug", statusCode: 301 },
      // WordPress archives of posts by category, author and tag, and its RSS
      // feeds: the posts are listed at /wiedza.
      // A post's image and feed pages (/<slug>/<name>) go back to it in app/[slug]/[subpage]/route.ts.
      { source: "/category/:path*", destination: "/wiedza", statusCode: 301 },
      { source: "/author/:path*", destination: "/wiedza", statusCode: 301 },
      { source: "/tag/:path*", destination: "/wiedza", statusCode: 301 },
      { source: "/feed/:path*", destination: "/wiedza", statusCode: 301 },
      { source: "/comments/feed/:path*", destination: "/wiedza", statusCode: 301 },
      // WordPress paged lists as /page/<n>; here a list's page n is <list>/strona/<n>
      // and page 1 is the list itself (/wiedza/strona/1 would redirect again).
      { source: "/page", destination: "/wiedza", statusCode: 301 },
      { source: "/page/1", destination: "/wiedza", statusCode: 301 },
      { source: "/page/:n(\\d+)", destination: "/wiedza/strona/:n", statusCode: 301 },
      { source: "/wiedza/page/1", destination: "/wiedza", statusCode: 301 },
      { source: "/wiedza/page/:n(\\d+)", destination: "/wiedza/strona/:n", statusCode: 301 },
      { source: "/podcasty/page/1", destination: "/podcasty", statusCode: 301 },
      { source: "/podcasty/page/:n(\\d+)", destination: "/podcasty/strona/:n", statusCode: 301 },
      // Date permalinks (/2024/05/<slug>, /2024/05/14/<slug>): posts live at /<slug>.
      { source: "/:year(20\\d{2})/:month(\\d{2})/:slug", destination: "/:slug", statusCode: 301 },
      { source: "/:year(20\\d{2})/:month(\\d{2})/:day(\\d{2})/:slug", destination: "/:slug", statusCode: 301 },
      // Only the "-2" copy of this post was imported; the address without it is the one linked to.
      {
        source: "/jak-uporzadkowac-mala-firme-i-odzyskac-kontrole-nad-jej-dzialaniem",
        destination: "/jak-uporzadkowac-mala-firme-i-odzyskac-kontrole-nad-jej-dzialaniem-2",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;

// Gives `next dev` local versions of the Cloudflare bindings from wrangler.jsonc.
// Kept in memory: Next loads this config twice at startup, and two emulators
// sharing .wrangler/state race over its SQLite files ("database is locked").
// `next dev` keeps the blog in .data/ anyway, not in the emulated D1 or KV.
initOpenNextCloudflareForDev({ persist: false });
