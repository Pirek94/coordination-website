// Run with: npm run test:seo  (node --experimental-strip-types --test lib/legacy-urls.test.mts)
import assert from "node:assert/strict";
import { test } from "node:test";
import { canonicalHostRedirect, escapeLike, hasStem, isProbePath, legacyQuery, uploadName } from "./legacy-urls.ts";

const site = "https://coordination.pl";
const url = (value: string) => new URL(value);

test("http and other hosts move to https://coordination.pl with path and query", () => {
  assert.equal(canonicalHostRedirect(url("http://coordination.pl/wiedza?x=1"), site), "https://coordination.pl/wiedza?x=1");
  assert.equal(canonicalHostRedirect(url("https://www.coordination.pl/faq"), site), "https://coordination.pl/faq");
  assert.equal(canonicalHostRedirect(url("http://www.coordination.pl/"), site), "https://coordination.pl/");
  assert.equal(canonicalHostRedirect(url("https://example.com/a/b?c"), site), "https://coordination.pl/a/b?c");
});

test("the site itself, workers.dev and local hosts stay", () => {
  assert.equal(canonicalHostRedirect(url("https://coordination.pl/media/a.webp"), site), null);
  assert.equal(canonicalHostRedirect(url("https://coordination-website.acc.workers.dev/"), site), null);
  assert.equal(canonicalHostRedirect(url("https://abc-coordination-website.acc.workers.dev/"), site), null);
  assert.equal(canonicalHostRedirect(url("http://localhost:8787/"), site), null);
  assert.equal(canonicalHostRedirect(url("http://127.0.0.1:8787/"), site), null);
});

test("WordPress id parameters on / are looked up", () => {
  assert.deepEqual(legacyQuery(url("https://coordination.pl/?p=123")), { wpId: 123 });
  assert.deepEqual(legacyQuery(url("https://coordination.pl/?page_id=5")), { wpId: 5 });
  assert.deepEqual(legacyQuery(url("https://coordination.pl/?attachment_id=7")), { wpId: 7 });
  assert.deepEqual(legacyQuery(url("https://coordination.pl/?utm_source=x&p=9")), { wpId: 9 });
});

test("ids that are not plain digits go home without a lookup", () => {
  for (const value of ["abc", "1 OR 1=1", "-1", "0", "1.5", "", "12345678901234567"]) {
    assert.deepEqual(legacyQuery(url(`https://coordination.pl/?p=${encodeURIComponent(value)}`)), { location: "/" }, value);
  }
});

test("other queries and paths, including search, are left alone", () => {
  assert.equal(legacyQuery(url("https://coordination.pl/?s=foo")), null);
  assert.equal(legacyQuery(url("https://coordination.pl/?utm_source=x")), null);
  assert.equal(legacyQuery(url("https://coordination.pl/")), null);
  assert.equal(legacyQuery(url("https://coordination.pl/wiedza?p=1")), null);
});

test("upload names lose WordPress size suffixes", () => {
  const name = (path: string) => uploadName(path)?.file ?? null;

  assert.equal(name("/wp-content/uploads/2023/05/projekt-bez-nazwy-1-2.png"), "projekt-bez-nazwy-1-2.png");
  assert.equal(name("/wp-content/uploads/2023/05/projekt-bez-nazwy-1-2-300x200.png"), "projekt-bez-nazwy-1-2.png");
  assert.equal(name("/wp-content/uploads/2023/05/Foto-Scaled.JPG"), "foto.jpg");
  assert.equal(name("/wp-content/uploads/2023/05/foto-e1592345678901.jpg"), "foto.jpg");
  assert.equal(name("/wp-content/uploads/2023/05/foto-e1592345678901-1024x683.jpg"), "foto.jpg");
  assert.equal(name("/wp-content/uploads/2023/05/zd%C4%99cie-150x150.webp"), "zdęcie.webp");
  assert.deepEqual(uploadName("/wp-content/uploads/2023/05/a-b.jpeg"), { file: "a-b.jpeg", stem: "a-b", ext: "jpeg" });
});

test("paths that name no upload give null", () => {
  assert.equal(uploadName("/wp-content/themes/x/style.css"), null);
  assert.equal(uploadName("/wp-content/uploads/2023/05/"), null);
  assert.equal(uploadName("/wp-content/uploads/2023/05/noextension"), null);
  assert.equal(uploadName("/wp-content/uploads/2023/05/-300x200.jpg"), null);
  assert.equal(uploadName("/wp-content/uploads/2023/05/%E0%A4%A.jpg"), null);
});

test("a stored name matches a stem only with exactly one extension", () => {
  assert.equal(hasStem("Foto.PNG", "foto"), true);
  assert.equal(hasStem("foto.png.bak", "foto"), false);
  assert.equal(hasStem("foto-2.png", "foto"), false);
  assert.equal(hasStem("foto.", "foto"), false);
});

test("LIKE wildcards are escaped", () => {
  assert.equal(escapeLike("a_b%c\\d"), "a\\_b\\%c\\\\d");
});

test("scanner probes are recognised, the site's own addresses are not", () => {
  for (const path of [
    "/.env", "/.env.stage", "/core/app/.env", "/.git/config", "/wp-login.php", "/config/database.yml.old",
    "/aws-keys.php", "/%2eenv.db", "/%252f%252eenv.credentials", "/s3.yml", "/phpinfo.php.bak", "/media.zip", "/recentservers.xml", "/inc/config.php", "/%E0%A4%A",
  ]) {
    assert.equal(isProbePath(path), true, path);
  }

  for (const path of [
    "/", "/wiedza", "/wiedza/strona/2", "/faq", "/podcast-pno", "/robots.txt", "/sitemap.xml",
    "/google13cf27dbf5d4ae5d.html", "/api/home", "/api/contact", "/media/2026/11/foto-0123456789.webp",
    "/_next/image", "/.well-known/security.txt", "/czy-warto-rozszerzac-oferte-w-malej-firmie",
    "/wp-content/uploads/2024/05/x.json", "/zabawa-z-kropka", "/jak-zwiekszyc-sprzedaz-wsrod-obecnych-klientow/feed",
  ]) {
    assert.equal(isProbePath(path), false, path);
  }
});
