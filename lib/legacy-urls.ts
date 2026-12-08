/**
 * Which old or duplicate addresses the Worker (worker.ts) moves elsewhere.
 * Only the decisions live here, without the database or the Worker runtime,
 * so lib/legacy-urls.test.mts can check them with plain Node. Imports
 * nothing for the same reason.
 */

/** Hosts a local `wrangler dev` / `npm run preview` answers on: never moved to the real domain. */
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Where a request for a duplicate of the site goes: http:// to https://, and
 * any host other than the site's own (www.coordination.pl, a stray domain
 * pointed at the Worker) to the site, keeping path and query. *.workers.dev is
 * left to worker.ts, which treats the Worker's own address and previews apart.
 */
export function canonicalHostRedirect(url: URL, siteUrl: string): string | null {
  const site = new URL(siteUrl);

  if (LOCAL_HOSTS.has(url.hostname) || url.hostname.endsWith(".workers.dev")) return null;
  if (url.hostname === site.hostname && url.protocol === site.protocol) return null;

  return `${site.origin}${url.pathname}${url.search}`;
}

/** WordPress query parameters that name a post, page or attachment by its numeric id. */
const ID_PARAMS = ["p", "page_id", "attachment_id"] as const;

export type LegacyQuery =
  /** Look the WordPress id up among the posts, then go to the post or to "/". */
  | { wpId: number }
  /** Go straight here. */
  | { location: string };

/**
 * WordPress addressed posts through the home page's query string
 * (/?p=123, /?page_id=5, /?attachment_id=7). Next.js ignores the query there
 * and answers with the home page, a duplicate of it for every id.
 */
export function legacyQuery(url: URL): LegacyQuery | null {
  if (url.pathname !== "/") return null;

  for (const name of ID_PARAMS) {
    const value = url.searchParams.get(name);

    if (value === null) continue;

    // Ids are positive integers; D1 binds up to 2^53 safely, far above any WordPress id.
    return /^[1-9]\d{0,14}$/.test(value) ? { wpId: Number(value) } : { location: "/" };
  }

  return null;
}

/** Where WordPress kept uploaded files: /wp-content/uploads/<year>/<month>/<file>. */
export const UPLOADS_PREFIX = "/wp-content/uploads/";

/**
 * Suffixes WordPress adds to the name of a resized or edited copy of an
 * upload: `-300x200` (a thumbnail size), `-scaled` (a large image shrunk on
 * upload), `-e1592345678901` (edited in the media library, a timestamp).
 */
const SIZE_SUFFIX = /-(?:\d+x\d+|scaled|e\d{10,13})$/;

export type UploadName = {
  /** The original upload's file name, lower case: `<stem>.<ext>`. */
  file: string;
  stem: string;
  ext: string;
};

/**
 * The original file an old upload address stood for, or null when the path
 * names no file. `foto-1-300x200.JPG` and `foto-1-scaled.jpg` both give
 * `foto-1.jpg`, the name /admin stores in `media.original_name`.
 */
export function uploadName(pathname: string): UploadName | null {
  if (!pathname.startsWith(UPLOADS_PREFIX)) return null;

  let base: string;

  try {
    base = decodeURIComponent(pathname.slice(pathname.lastIndexOf("/") + 1)).toLowerCase();
  } catch {
    return null;
  }

  const match = /^(.+)\.([a-z0-9]{1,5})$/.exec(base);

  if (!match) return null;

  let stem = match[1];
  const ext = match[2];

  // A copy can carry more than one: `-e1592345678901-300x200`.
  while (SIZE_SUFFIX.test(stem)) stem = stem.replace(SIZE_SUFFIX, "");

  if (!stem) return null;

  return { file: `${stem}.${ext}`, stem, ext };
}

/** Whether a stored original name is the stem with some extension: `foto-1.png` for `foto-1`. */
export function hasStem(originalName: string, stem: string) {
  const name = originalName.toLowerCase();

  return name.startsWith(`${stem}.`) && !name.slice(stem.length + 1).includes(".") && name.length > stem.length + 1;
}

/** Escapes LIKE wildcards, for `LIKE ? ESCAPE '\'`. */
export const escapeLike = (value: string) => value.replace(/[\\%_]/g, (char) => `\\${char}`);

/**
 * Paths that only vulnerability scanners ask for (/.env, /wp-login.php,
 * /recentservers.xml, /config/database.yml.old, /aws-keys.php, ...). Nothing
 * with a dot in its last segment is a page of this site: posts are `[a-z0-9-]`
 * slugs (slugify in lib/blog/content.ts; no slug in D1 breaks that), the files
 * of `public/` are served before the Worker runs, and the only generated files
 * are robots.txt and sitemap.xml. So the Worker answers these 404 itself,
 * instead of starting Next.js, which would look the page up in the KV page
 * cache (a read for every probe) and in D1 before rendering a 404.
 */
const SITE_FILES = new Set(["/robots.txt", "/sitemap.xml"]);

export function isProbePath(pathname: string): boolean {
  let path = pathname;

  try {
    // Scanners double-encode (/%252f%252eenv); decode until nothing changes.
    for (let i = 0; i < 3; i++) path = decodeURIComponent(path);
  } catch {
    // Not decodable: nothing this site serves.
    return true;
  }

  // The legacy upload addresses (/wp-content/uploads/...) are decided elsewhere.
  if (path.startsWith(UPLOADS_PREFIX)) return false;
  // Next.js, media and the API have their own rules (e.g. /api/home, /_next/image).
  if (path.startsWith("/_next/") || path.startsWith("/media/") || path.startsWith("/api/")) return false;
  if (SITE_FILES.has(path) || path.startsWith("/.well-known/")) return false;
  // Search Console's verification file (public/google<hex>.html), normally served as a static asset.
  if (/^\/google[0-9a-f]+\.html$/.test(path)) return false;

  // A dot file or folder anywhere (/.env, /app/.git/config), or a file name in the last segment.
  return /(^|\/)\./.test(path) || path.slice(path.lastIndexOf("/") + 1).includes(".");
}
