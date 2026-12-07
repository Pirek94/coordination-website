import { siteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

// Query strings and old /wp-* paths are deliberately not blocked: they now
// redirect (next.config.ts, worker.ts), and crawlers must fetch them to see it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
