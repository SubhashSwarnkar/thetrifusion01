#!/usr/bin/env node
/**
 * Post-build SEO smoke checks against a running Next server.
 * Usage: BASE_URL=http://127.0.0.1:3000 node scripts/seo-audit.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { XMLParser } from "./seo-audit-xml.mjs";

const INDEXNOW_KEY = fs
  .readdirSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public"))
  .find((name) => /^[a-f0-9]{32}\.txt$/i.test(name))
  ?.replace(/\.txt$/i, "");

const BASE_URL = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(
  /\/$/,
  ""
);
const MAX_PAGES = Number(process.env.SEO_AUDIT_MAX || 40);
const WWW_HOST = "thetrifusion.in";

const failures = [];
const warnings = [];

function fail(msg) {
  failures.push(msg);
  console.error(`FAIL: ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.warn(`WARN: ${msg}`);
}

function ok(msg) {
  console.log(`OK: ${msg}`);
}

async function fetchText(url) {
  const res = await fetch(url, {
    redirect: "manual",
    headers: { "user-agent": "TheTriFusion-SEO-Audit/1.0" },
  });
  const text = await res.text();
  return { res, text };
}

function countMatches(html, re) {
  return (html.match(re) || []).length;
}

function extractMeta(html, name) {
  const named = html.match(
    new RegExp(
      `<meta[^>]+(?:name|property)=["']${name}["'][^>]+content=["']([^"']+)["']`,
      "i"
    )
  );
  if (named) return named[1];
  const reverse = html.match(
    new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:name|property)=["']${name}["']`,
      "i"
    )
  );
  return reverse ? reverse[1] : null;
}

function extractCanonical(html) {
  const m = html.match(
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i
  );
  if (m) return m[1];
  const m2 = html.match(
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i
  );
  return m2 ? m2[1] : null;
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return m ? m[1].trim() : null;
}

function extractJsonLd(html) {
  const blocks = [];
  const re =
    /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html))) {
    blocks.push(match[1]);
  }
  return blocks;
}

/** Keys that trigger Google Review snippet validation (must not appear). */
const REVIEW_SNIPPET_KEYS = new Set([
  "aggregateRating",
  "review",
  "reviews",
  "reviewRating",
  "ratingValue",
  "reviewCount",
  "ratingCount",
  "bestRating",
  "worstRating",
]);

const REVIEW_SNIPPET_TYPES = new Set(["Review", "AggregateRating", "Rating"]);

/**
 * Site has no verifiable third-party review data. Any Review / AggregateRating
 * markup (especially under Service) recreates GSC parent_node failures.
 */
function findReviewSnippetViolations(node, parentType = null, path = "$") {
  const hits = [];
  if (Array.isArray(node)) {
    node.forEach((item, i) => {
      hits.push(...findReviewSnippetViolations(item, parentType, `${path}[${i}]`));
    });
    return hits;
  }
  if (!node || typeof node !== "object") return hits;

  const types = node["@type"];
  const typeList = Array.isArray(types) ? types : types ? [types] : [];
  const selfType = typeList[0] || parentType;

  for (const t of typeList) {
    if (REVIEW_SNIPPET_TYPES.has(t)) {
      hits.push(`${path} @type=${t} (parent=${parentType || "none"})`);
    }
  }

  for (const [key, value] of Object.entries(node)) {
    if (REVIEW_SNIPPET_KEYS.has(key)) {
      hits.push(
        `${path}.${key} on @type=${JSON.stringify(types || parentType || "unknown")}`
      );
    }
    if (key === "@type") continue;
    hits.push(...findReviewSnippetViolations(value, selfType, `${path}.${key}`));
  }
  return hits;
}

async function auditPage(url) {
  const { res, text } = await fetchText(url);
  if (res.status !== 200) {
    fail(`${url} returned ${res.status}`);
    return;
  }

  const title = extractTitle(text);
  const description = extractMeta(text, "description");
  const robots = extractMeta(text, "robots") || "";
  const canonical = extractCanonical(text);
  const h1Count = countMatches(text, /<h1[\s>]/gi);
  const ogImage = extractMeta(text, "og:image");

  if (!title) fail(`${url} missing <title>`);
  if (!description) fail(`${url} missing meta description`);
  if (!canonical) fail(`${url} missing canonical`);
  if (h1Count === 0) {
    warn(`${url} has no H1 (may be client-rendered)`);
  } else if (h1Count !== 1) {
    warn(`${url} expected 1 H1, found ${h1Count}`);
  }

  if (canonical) {
    try {
      const c = new URL(canonical);
      if (c.hostname !== WWW_HOST && !c.hostname.includes("localhost")) {
        fail(`${url} canonical host is ${c.hostname}, expected ${WWW_HOST}`);
      }
    } catch {
      fail(`${url} invalid canonical: ${canonical}`);
    }
  }

  const isTool =
    /\/(estimate|planner|timeline|pricing\/calculator)(\/|$)/.test(url);
  if (isTool) {
    if (!/noindex/i.test(robots)) {
      warn(`${url} tool route should include noindex`);
    }
  } else if (/noindex/i.test(robots)) {
    fail(`${url} unexpectedly noindex`);
  }

  const jsonLdBlocks = extractJsonLd(text);
  for (const block of jsonLdBlocks) {
    let data;
    try {
      data = JSON.parse(block);
    } catch {
      fail(`${url} has invalid JSON-LD`);
      continue;
    }
    const reviewHits = findReviewSnippetViolations(data);
    for (const hit of reviewHits) {
      fail(
        `${url} JSON-LD must not emit Review/AggregateRating markup (no verifiable ratings): ${hit}`
      );
    }
  }

  if (ogImage && ogImage.startsWith("http")) {
    try {
      // Local CI audits against BASE_URL; apex og:image hosts are not deployed yet
      // for brand-new portfolio assets, so resolve same-site images to the local server.
      let probeUrl = ogImage;
      try {
        const og = new URL(ogImage);
        if (
          (og.hostname === WWW_HOST || og.hostname === `www.${WWW_HOST}`) &&
          BASE_URL.includes("127.0.0.1")
        ) {
          probeUrl = `${BASE_URL}${og.pathname}${og.search}`;
        }
      } catch {
        // keep ogImage
      }
      const ogRes = await fetch(probeUrl, { method: "HEAD", redirect: "follow" });
      if (!ogRes.ok) {
        warn(`${url} og:image not reachable (${ogRes.status}): ${ogImage}`);
      }
    } catch {
      warn(`${url} og:image fetch failed: ${ogImage}`);
    }
  }

  ok(url);
}

async function main() {
  console.log(`SEO audit against ${BASE_URL}`);

  const sitemapUrl = `${BASE_URL}/sitemap.xml`;
  const { res, text } = await fetchText(sitemapUrl);
  if (res.status !== 200) {
    fail(`sitemap.xml returned ${res.status}`);
    process.exit(1);
  }

  const parser = new XMLParser();
  let pageLocs = [];

  if (/<sitemapindex/i.test(text)) {
    const childLocs = parser.extractLocs(text);
    if (!childLocs.length) {
      fail("sitemap.xml index had no child <loc> entries");
      process.exit(1);
    }
    ok(`sitemap.xml is a sitemap index (${childLocs.length} children)`);
    const childPaths = childLocs.map((child) => {
      try {
        return new URL(child, BASE_URL).pathname;
      } catch {
        return child;
      }
    });
    if (childPaths.length !== 4) {
      fail(`sitemap index should have 4 children, got ${childPaths.length}`);
    }
    if (!childPaths.some((p) => p === "/sitemap-pages.xml")) {
      fail("sitemap index missing /sitemap-pages.xml");
    }
    if (!childPaths.some((p) => p === "/sitemap-services.xml")) {
      fail("sitemap index missing /sitemap-services.xml");
    }
    if (!childPaths.some((p) => p === "/sitemap-solutions.xml")) {
      fail("sitemap index missing /sitemap-solutions.xml");
    }
    if (!childPaths.some((p) => p === "/sitemap-blog.xml")) {
      fail("sitemap index missing /sitemap-blog.xml");
    }
    for (const child of childLocs) {
      let childUrl = child;
      let childPath = child;
      try {
        const parsed = new URL(child);
        childUrl = `${BASE_URL}${parsed.pathname}${parsed.search}`;
        childPath = parsed.pathname;
      } catch {
        // keep
      }
      const childRes = await fetchText(childUrl);
      if (childRes.res.status !== 200) {
        fail(`${childUrl} returned ${childRes.res.status}`);
        continue;
      }
      if (!/<urlset/i.test(childRes.text)) {
        fail(`${childUrl} is not a urlset`);
      }
      const locs = parser.extractLocs(childRes.text);
      if (locs.length > 1000) {
        fail(`${childPath} has ${locs.length} URLs; split at 1000`);
      }
      pageLocs.push(...locs);
    }
  } else {
    pageLocs = parser.extractLocs(text);
  }

  const unique = [...new Set(pageLocs)];
  if (!unique.length) {
    fail("No URLs found in sitemap");
    process.exit(1);
  }
  if (unique.length < 30) {
    fail(`sitemap has ${unique.length} URLs; expected at least 30`);
  } else if (unique.length > 50000) {
    fail(`sitemap has ${unique.length} URLs; over the 50,000 cap`);
  } else {
    ok(`Found ${unique.length} sitemap page URLs`);
  }

  const blogPaths = unique
    .map((u) => {
      try {
        return new URL(u, BASE_URL).pathname;
      } catch {
        return "";
      }
    })
    .filter((p) => p === "/blog" || p.startsWith("/blog/"));
  if (!blogPaths.includes("/blog")) {
    fail("sitemap missing /blog hub");
  } else {
    ok(`Blog URLs in sitemap (${blogPaths.length})`);
  }

  const localeHit = unique.find((u) =>
    /\/(es|pt|ar|id|hi)(\/|$)/.test(new URL(u, BASE_URL).pathname)
  );
  if (localeHit) fail(`locale URL still in sitemap: ${localeHit}`);

  const paidEcommerce = unique.find((u) =>
    /\/ecommerce-development(\/|$)/.test(new URL(u, BASE_URL).pathname)
  );
  if (paidEcommerce) fail(`paid ecommerce URL still in sitemap: ${paidEcommerce}`);

  const REDIRECTED_STATIC = [
    "/web-development",
    "/android-app-development",
    "/ios-app-development",
    "/ecommerce-development",
    "/services/mobile-app",
    "/services/android-app",
    "/services/ios-app",
    "/services/mlm-crm",
    "/services/mobile-development",
  ];
  for (const path of REDIRECTED_STATIC) {
    if (unique.some((u) => new URL(u, BASE_URL).pathname === path)) {
      fail(`redirected static path still in sitemap: ${path}`);
    }
  }

  const required = [
    "/solutions/ecommerce-website-development",
    "/services/fintech-app-development/bbps-software",
    "/services/fintech-app-development/aeps-software",
    "/services/fintech-app-development/dmt-software",
    "/services/fintech-app-development/recharge-software",
    "/sitemap",
    "/solutions/website-development-company-jaipur",
    "/solutions/custom-software-development-jaipur",
    "/solutions/mobile-app-development-company-jaipur",
    "/solutions/ecommerce-website-development-jaipur",
    "/solutions/digital-marketing-company-jaipur",
    "/solutions/fintech-app-development-jaipur",
    "/services/website-development",
    "/services/software-development",
    "/services/digital-marketing",
    "/services/mobile-app-development",
    "/services/fintech-app-development",
    "/contact",
    "/about",
    "/pricing",
  ];
  for (const path of required) {
    if (!unique.some((u) => new URL(u, BASE_URL).pathname === path)) {
      fail(`sitemap missing ${path}`);
    }
  }

  const removedCities = [
    "/solutions/website-development-company-delhi",
    "/solutions/website-development-company-mumbai",
    "/solutions/software-development-company-delhi",
    "/solutions/mobile-app-development-company-bangalore",
    "/solutions/ecommerce-website-development-mumbai",
    "/solutions/digital-marketing-company-jodhpur",
    "/solutions/fintech-app-development-delhi",
    "/solutions/website-development-company-bhilwara",
  ];
  for (const path of removedCities) {
    if (unique.some((u) => new URL(u, BASE_URL).pathname === path)) {
      fail(`removed city page still in sitemap: ${path}`);
    }
  }

  const urls = unique.slice(0, MAX_PAGES);

  // Rewrite production hosts to local base for CI
  const localUrls = urls.map((u) => {
    try {
      const parsed = new URL(u);
      return `${BASE_URL}${parsed.pathname}${parsed.search}`;
    } catch {
      return u;
    }
  });

  for (const url of localUrls) {
    await auditPage(url);
  }

  const extraRequiredPaths = required.filter(
    (path) => !localUrls.includes(`${BASE_URL}${path}`)
  );
  for (const path of extraRequiredPaths) {
    await auditPage(`${BASE_URL}${path}`);
  }

  // Spot-check tool noindex pages even if omitted from sitemap
  for (const path of ["/estimate", "/planner", "/timeline", "/pricing/calculator"]) {
    await auditPage(`${BASE_URL}${path}`);
  }

  // Locale EV copies stay 200 + noindex,follow but canonical/og:url/Link → English EV.
  const englishEv = "https://thetrifusion.in/services/ev-charging-app-development";
  for (const lang of ["es", "pt", "ar", "id", "hi"]) {
    const path = `/${lang}/services/ev-charging-app-development`;
    const { res, text } = await fetchText(`${BASE_URL}${path}`);
    const robots = extractMeta(text, "robots") || "";
    const canonical = extractCanonical(text);
    const ogUrl = extractMeta(text, "og:url");
    const linkHeader = res.headers.get("link") || "";
    const xRobots = res.headers.get("x-robots-tag") || "";
    if (res.status !== 200) {
      fail(`${path} should be 200, got ${res.status}`);
      continue;
    }
    if (!/noindex/i.test(robots) && !/noindex/i.test(xRobots)) {
      fail(`${path} should be noindex,follow`);
    }
    if (canonical !== englishEv) {
      fail(`${path} HTML canonical ${canonical}, expected ${englishEv}`);
    }
    if (ogUrl && ogUrl !== englishEv) {
      fail(`${path} og:url ${ogUrl}, expected ${englishEv}`);
    }
    if (!linkHeader.includes(`<${englishEv}>; rel="canonical"`)) {
      fail(`${path} Link header missing English EV canonical: ${linkHeader}`);
    } else {
      ok(`${path} → 200 noindex, English EV canonical`);
    }
  }

  const homeHtml = (await fetchText(`${BASE_URL}/`)).text;
  if (!/"@type":\s*"Person"/i.test(homeHtml) || !/Amardeep/.test(homeHtml)) {
    fail("homepage JSON-LD missing Person schema for Amardeep");
  } else {
    ok("homepage JSON-LD includes Person Amardeep");
  }
  if (!/wa\.me\/916378133780/.test(homeHtml)) {
    fail("homepage JSON-LD missing WhatsApp contactPoint");
  } else {
    ok("homepage JSON-LD includes WhatsApp contactPoint");
  }
  if (
    !/linkedin\.com\/company\/the-trifusion/.test(homeHtml) ||
    !/instagram\.com\/thetrifusion/.test(homeHtml)
  ) {
    fail("homepage JSON-LD missing Organization sameAs social profiles");
  } else {
    ok("homepage JSON-LD includes LinkedIn and Instagram sameAs");
  }

  // New blog hub is live; only retired legacy slugs stay 410 Gone.
  {
    const { res, text } = await fetchText(`${BASE_URL}/blog`);
    if (res.status !== 200) {
      fail(`/blog should be 200, got ${res.status}`);
    } else {
      ok("/blog → 200");
    }
    const robots = (res.headers.get("x-robots-tag") || "").toLowerCase();
    if (robots && /noindex/.test(robots)) {
      fail(`/blog X-Robots-Tag should allow indexing, got ${robots}`);
    }
    if (!/rel=["']canonical["'][^>]*href=["']https:\/\/thetrifusion\.in\/blog["']/i.test(text) &&
        !/href=["']https:\/\/thetrifusion\.in\/blog["'][^>]*rel=["']canonical["']/i.test(text) &&
        !/<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/thetrifusion\.in\/blog\/?["']/i.test(text)) {
      // Next metadata may emit canonical without self-closing quirks — also accept Link header.
      const link = res.headers.get("link") || "";
      if (!/https:\/\/thetrifusion\.in\/blog>;\s*rel="canonical"/i.test(link)) {
        fail("/blog missing self-canonical");
      } else {
        ok("/blog self-canonical (Link header)");
      }
    } else {
      ok("/blog self-canonical");
    }
  }

  for (const path of [
    "/blog-1",
    "/blog/website-development-cost-india-2026",
    "/blog/generative-ai-revolution",
    "/blog/f1-singapore-grand-prix-2026-race-day-guide",
    "/blog/how-to-build-ecommerce-website-india-2026",
    "/blog/google-gemini-vs-chatgpt-india-business",
    "/blog/rbi-mpc-meeting-5-7-october-2026/opengraph-image",
    "/blog/busan-film-festival-2026-oct-6-15-guide/opengraph-image",
    // GSC crawl waste: unknown /portfolio and /project slugs are 410 Gone.
    "/portfolio/asd1293uhjkhkjh2",
    "/portfolio/not-a-real-project-slug",
    "/project/asd1293uasdads1",
  ]) {
    const { res } = await fetchText(`${BASE_URL}${path}`);
    if (res.status !== 410) {
      fail(`${path} should be 410 Gone, got ${res.status}`);
    } else {
      ok(`${path} → 410`);
    }
  }

  // www host checks (GSC Redirect error): retired blogs must 410 with no prior hop;
  // money/about paths must single-hop 308 to apex final URL.
  // Node fetch cannot set Host; use curl locally. On production hit real www.
  const wwwCases = [
    ["/blog", "https://thetrifusion.in/blog"],
    ["/blog/how-to-build-ecommerce-website-india-2026", null],
    ["/blog/google-gemini-vs-chatgpt-india-business", null],
    ["/about", "https://thetrifusion.in/about"],
    [
      "/solutions/web-development-company-jaipur",
      "https://thetrifusion.in/services/website-development",
    ],
    [
      "/ios-app-development",
      "https://thetrifusion.in/services/ios-app-development",
    ],
    // Junk /portfolio and /project slugs are 410 Gone (no redirect hop).
    ["/portfolio/asd1293uhjkhkjh2", null],
    ["/portfolio/not-a-real-project-slug", null],
    ["/project/asd1293uasdads1", null],
    [
      "/project/plugone-ev-charging-platform",
      "https://thetrifusion.in/portfolio/plugone-ev-charging-platform",
    ],
    ["/es", "https://thetrifusion.in/"],
    ["/hi/services", "https://thetrifusion.in/services"],
    [
      "/services/digital-marketing",
      "https://thetrifusion.in/services/digital-marketing",
    ],
    [
      "/services/website-development",
      "https://thetrifusion.in/services/website-development",
    ],
    // Trailing slash on www used to 308 relatively (stay on www) then hop to
    // apex — GSC redirect-error. Must be one absolute apex Location.
    [
      "/services/digital-marketing/",
      "https://thetrifusion.in/services/digital-marketing",
    ],
    [
      "/services/website-development/",
      "https://thetrifusion.in/services/website-development",
    ],
    [
      "/solutions/ecommerce-website-development",
      "https://thetrifusion.in/solutions/ecommerce-website-development",
    ],
    // www /_next/static used to 404 without redirect — must single-hop to apex.
    [
      "/_next/static/chunks/webpack.js",
      "https://thetrifusion.in/_next/static/chunks/webpack.js",
    ],
  ];
  const wwwIsProd = /thetrifusion\.in$/i.test(new URL(BASE_URL).hostname);
  for (const [path, expectedLoc] of wwwCases) {
    let status = 0;
    let location = "";
    if (wwwIsProd) {
      const res = await fetch(`https://www.thetrifusion.in${path}`, {
        redirect: "manual",
        headers: { "user-agent": "TheTriFusion-SEO-Audit/1.0" },
      });
      status = res.status;
      location = res.headers.get("location") || "";
    } else {
      const { execFileSync } = await import("node:child_process");
      const raw = execFileSync(
        "curl",
        [
          "-sI",
          "--max-redirs",
          "0",
          "-H",
          "Host: www.thetrifusion.in",
          "-H",
          "user-agent: TheTriFusion-SEO-Audit/1.0",
          `${BASE_URL}${path}`,
        ],
        { encoding: "utf8" }
      );
      const statusMatch = raw.match(/^HTTP\/\S+\s+(\d+)/m);
      status = statusMatch ? Number(statusMatch[1]) : 0;
      const locMatch = raw.match(/^location:\s*(.+)\s*$/im);
      location = locMatch ? locMatch[1].trim() : "";
    }
    if (expectedLoc === null) {
      if (status !== 410) {
        fail(
          `www ${path} should be 410 Gone (no redirect hop), got ${status} ${location}`
        );
      } else {
        ok(`www ${path} → 410`);
      }
    } else if (status !== 301 && status !== 308) {
      fail(`www ${path} should permanently redirect, got ${status}`);
    } else if (location !== expectedLoc) {
      fail(`www ${path} redirects to ${location}, expected ${expectedLoc}`);
    } else {
      ok(`www ${path} → ${expectedLoc} (${status})`);
    }
  }

  const blogSitemap = await fetchText(`${BASE_URL}/sitemap-blog.xml`);
  if (blogSitemap.res.status !== 200) {
    fail(`sitemap-blog.xml should be 200, got ${blogSitemap.res.status}`);
  } else if (!/<urlset/i.test(blogSitemap.text)) {
    fail("sitemap-blog.xml is not a urlset");
  } else if (!/https:\/\/thetrifusion\.in\/blog</.test(blogSitemap.text)) {
    fail("sitemap-blog.xml missing /blog loc");
  } else {
    ok("sitemap-blog.xml → 200 with /blog");
  }

  for (const llmsPath of ["/llms.txt", "/llms-full.txt"]) {
    const llms = await fetchText(`${BASE_URL}${llmsPath}`);
    const ctype = llms.res.headers.get("content-type") || "";
    if (llms.res.status !== 200) {
      fail(`${llmsPath} should be 200, got ${llms.res.status}`);
    } else if (!/text\/plain/i.test(ctype)) {
      fail(`${llmsPath} content-type should be text/plain, got ${ctype}`);
    } else if (!/https:\/\/thetrifusion\.in\/blog\b/.test(llms.text)) {
      fail(`${llmsPath} missing /blog hub`);
    } else if (!/sitemap-blog\.xml/.test(llms.text)) {
      fail(`${llmsPath} missing sitemap-blog.xml`);
    } else if (/Blog URLs return 410 Gone/i.test(llms.text)) {
      fail(`${llmsPath} still claims blog URLs return 410`);
    } else {
      ok(`${llmsPath} → 200 text/plain with live blog`);
    }
  }

  if (!INDEXNOW_KEY) {
    fail("IndexNow key file missing from public/ (32-hex .txt)");
  } else {
    const keyUrl = `${BASE_URL}/${INDEXNOW_KEY}.txt`;
    const keyRes = await fetchText(keyUrl);
    if (keyRes.res.status !== 200) {
      fail(`IndexNow key ${keyUrl} returned ${keyRes.res.status}`);
    } else if (keyRes.text.trim() !== INDEXNOW_KEY) {
      fail("IndexNow key file body does not match the filename");
    } else {
      ok(`IndexNow key file live at /${INDEXNOW_KEY}.txt`);
    }
  }

  // GSC picked www as canonical for these money URLs — fail if we emit www.
  for (const path of [
    "/solutions/ecommerce-website-development",
    "/services/digital-marketing",
    "/services/website-development",
    "/solutions/website-development-company-jaipur",
  ]) {
    const url = `${BASE_URL}${path}`;
    const { res: pageRes, text: pageText } = await fetchText(url);
    const expected = `https://thetrifusion.in${path}`;
    const linkHeader = pageRes.headers.get("link") || "";
    const canonical = extractCanonical(pageText);
    const ogUrl = extractMeta(pageText, "og:url");
    if (pageRes.status !== 200) {
      fail(`${path} returned ${pageRes.status}`);
    }
    if (!linkHeader.includes(`<${expected}>; rel="canonical"`)) {
      fail(`${path} Link header missing apex canonical, got: ${linkHeader}`);
    } else {
      ok(`${path} Link header is apex canonical`);
    }
    if (!canonical) {
      fail(`${path} missing canonical`);
    } else if (canonical !== expected) {
      fail(`${path} canonical is ${canonical}, expected ${expected}`);
    } else {
      ok(`${path} canonical is apex ${canonical}`);
    }
    if (ogUrl && ogUrl !== expected) {
      fail(`${path} og:url is ${ogUrl}, expected ${expected}`);
    } else if (ogUrl) {
      ok(`${path} og:url is apex`);
    }
    if (/https:\/\/www\.thetrifusion\.in/i.test(pageText)) {
      fail(`${path} HTML still contains hard-coded https://www.thetrifusion.in`);
    } else {
      ok(`${path} HTML has no hard-coded www host`);
    }
    if (/https:\/\/(www\.)?thetrifusion\.com/i.test(pageText)) {
      fail(`${path} HTML still contains thetrifusion.com host`);
    } else {
      ok(`${path} HTML has no .com host`);
    }
    // Apex trailing slash must 308 to the non-slash money URL (middleware).
    const slash = await fetchText(`${BASE_URL}${path}/`);
    const slashLoc = slash.res.headers.get("location") || "";
    const slashPath = (() => {
      try {
        return new URL(slashLoc, BASE_URL).pathname;
      } catch {
        return slashLoc;
      }
    })();
    if (slash.res.status !== 301 && slash.res.status !== 308) {
      fail(`${path}/ should permanently redirect, got ${slash.res.status}`);
    } else if (slashPath !== path) {
      fail(`${path}/ redirects to ${slashPath || slashLoc}, expected ${path}`);
    } else {
      ok(`${path}/ → ${path} (${slash.res.status})`);
    }
  }

  // Every sitemap-services URL must self-declare apex canonical (HTML + Link).
  {
    const servicesXml = await fetchText(`${BASE_URL}/sitemap-services.xml`);
    if (servicesXml.res.status !== 200) {
      fail(`sitemap-services.xml returned ${servicesXml.res.status}`);
    } else {
      const serviceLocs = parser.extractLocs(servicesXml.text);
      if (serviceLocs.length < 20) {
        fail(`sitemap-services.xml expected 20+ locs, got ${serviceLocs.length}`);
      }
      for (const loc of serviceLocs) {
        let path;
        try {
          const u = new URL(loc);
          if (u.origin !== "https://thetrifusion.in") {
            fail(`sitemap-services loc not apex: ${loc}`);
            continue;
          }
          path = u.pathname;
        } catch {
          fail(`invalid sitemap-services loc: ${loc}`);
          continue;
        }
        const { res, text } = await fetchText(`${BASE_URL}${path}`);
        const expected = `https://thetrifusion.in${path}`;
        const linkHeader = res.headers.get("link") || "";
        const canonical = extractCanonical(text);
        if (res.status !== 200) {
          fail(`${path} from sitemap-services returned ${res.status}`);
          continue;
        }
        if (!linkHeader.includes(`<${expected}>; rel="canonical"`)) {
          fail(`${path} Link header not apex self-canonical: ${linkHeader}`);
        }
        if (canonical !== expected) {
          fail(`${path} HTML canonical ${canonical}, expected ${expected}`);
        } else {
          ok(`${path} sitemap service self-canonical apex`);
        }
      }
    }
  }

  // Legacy ads landings must 301/308 to /services (not 200 + noindex).
  const legacyRedirects = [
    ["/web-development", "/services/website-development"],
    ["/android-app-development", "/services/android-app-development"],
    ["/ios-app-development", "/services/ios-app-development"],
    ["/ai-development", "/services/ai-development"],
    ["/graphic-design", "/services/graphic-design"],
    // GSC "URL is unknown" after short service slugs 404+noindex
    ["/services/mobile-app", "/services/mobile-app-development"],
    ["/services/android-app", "/services/android-app-development"],
    ["/services/ios-app", "/services/ios-app-development"],
    ["/services/mlm-crm", "/services/mlm-crm-development"],
    ["/services/mobile-development", "/services/mobile-app-development"],
    // GSC Redirect error sample
    ["/solutions/web-development-company-jaipur", "/services/website-development"],
    ["/es", "/"],
    ["/hi/services", "/services"],
    ["/solutions/website-development-company-delhi", "/services/website-development"],
    ["/solutions/website-development-company-mumbai", "/services/website-development"],
    ["/solutions/software-development-company-delhi", "/services/software-development"],
    ["/solutions/mobile-app-development-company-bangalore", "/services/mobile-app-development"],
    [
      "/solutions/ecommerce-website-development-mumbai",
      "/solutions/ecommerce-website-development",
    ],
    ["/solutions/digital-marketing-company-jodhpur", "/services/digital-marketing"],
    ["/solutions/fintech-app-development-delhi", "/services/fintech-app-development"],
    ["/solutions/website-development-company-bhilwara", "/services/website-development"],
  ];
  for (const [from, to] of legacyRedirects) {
    const { res } = await fetchText(`${BASE_URL}${from}`);
    const location = res.headers.get("location") || "";
    const okStatus = res.status === 301 || res.status === 308;
    const destPath = (() => {
      try {
        return new URL(location, BASE_URL).pathname;
      } catch {
        return location;
      }
    })();
    if (!okStatus) {
      fail(`${from} should permanently redirect, got ${res.status}`);
    } else if (destPath !== to) {
      fail(`${from} redirects to ${destPath || location}, expected ${to}`);
    } else {
      ok(`${from} → ${to} (${res.status})`);
    }
  }

  console.log(
    `\nDone. ${failures.length} failure(s), ${warnings.length} warning(s).`
  );
  if (failures.length) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
