import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { getServiceBySlug } from "data/servicesData";
import { getFintechProductBySlug } from "data/fintechProductPages";
import { isRetiredBlogSlug } from "data/retiredBlogSlugs";

/**
 * Resolve a blog target_service_url to title + href for the related-service card.
 * Top-level /services/[slug] pages live in servicesData; the four fintech child
 * pages (bbps/aeps/dmt/recharge) live in fintechProductPages and use a nested path.
 */
function resolveRelatedService(targetService) {
  if (!targetService) return null;

  const service = getServiceBySlug(targetService);
  if (service) {
    return {
      title: service.bannerTitle || service.title,
      href: `/services/${service.slug}`,
    };
  }

  let productSlug = targetService;
  if (targetService.startsWith("fintech-app-development/")) {
    productSlug = targetService.slice("fintech-app-development/".length);
  }
  const product = getFintechProductBySlug(productSlug);
  if (product) {
    return {
      title: product.h1,
      href: product.path,
    };
  }

  return null;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

marked.setOptions({
  gfm: true,
  breaks: false,
});

function wrapTables(html) {
  return String(html || "").replace(
    /<table[\s\S]*?<\/table>/gi,
    (table) => `<div class="table-scroll">${table}</div>`
  );
}

function ensureContentDir() {
  if (!fs.existsSync(CONTENT_DIR)) return false;
  return true;
}

function parseSources(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item) return null;
      if (typeof item === "string") {
        const value = item.trim();
        if (!value) return null;
        // Plain URL strings in front matter → clickable source links.
        if (/^https?:\/\//i.test(value)) {
          return { title: value, url: value };
        }
        return { title: value, url: "" };
      }
      return {
        title: String(item.title || item.name || "").trim(),
        url: String(item.url || "").trim(),
      };
    })
    .filter((item) => item && item.title);
}

/**
 * Pull a leading Short answer block (and optional leading H1) out of HTML so
 * the detail template can render Short answer immediately under the page H1,
 * before the founder byline. Existing posts that start with Short answer get
 * the same treatment; posts without one are unchanged.
 */
function extractShortAnswerLead(html) {
  let remaining = String(html || "");
  let shortAnswerHtml = null;

  // Drop a leading H1 — the page template already renders post.title as H1.
  remaining = remaining.replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, "");

  const shortAnswerMatch = remaining.match(
    /^\s*(<(?:p|div)\b[^>]*>\s*(?:<(?:strong|b)\b[^>]*>)?\s*Short answer:[\s\S]*?<\/(?:p|div)>)\s*/i
  );
  if (shortAnswerMatch) {
    shortAnswerHtml = shortAnswerMatch[1];
    remaining = remaining.slice(shortAnswerMatch[0].length);
  }

  return { shortAnswerHtml, content: remaining };
}

function parseFaqs(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item) return null;
      const question = String(item.question || item.q || "").trim();
      const answer = String(item.answer || item.a || "").trim();
      if (!question || !answer) return null;
      return { question, answer };
    })
    .filter(Boolean);
}

/**
 * Decode HTML entities in heading / TOC text so React text nodes show real
 * quotes and apostrophes instead of literal &quot; / &#39; / &amp;.
 */
function decodeHtmlEntities(value) {
  let text = String(value || "");
  // Numeric and hex character references first
  text = text.replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
    const code = Number.parseInt(hex, 16);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  });
  text = text.replace(/&#(\d+);/g, (_, dec) => {
    const code = Number.parseInt(dec, 10);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  });
  // Named entities (including smart quotes / apostrophes)
  const named = {
    amp: "&",
    quot: '"',
    apos: "'",
    lt: "<",
    gt: ">",
    nbsp: " ",
    ldquo: "\u201C",
    rdquo: "\u201D",
    lsquo: "\u2018",
    rsquo: "\u2019",
    mdash: "\u2014",
    ndash: "\u2013",
    hellip: "\u2026",
  };
  text = text.replace(
    /&([a-z]+);/gi,
    (match, name) => named[name.toLowerCase()] ?? match
  );
  // marked may leave &amp;quot; after a prior escape — decode amp once more
  if (text.includes("&amp;")) {
    text = text.replace(/&amp;/gi, "&");
    text = text.replace(
      /&([a-z]+);/gi,
      (match, name) => named[name.toLowerCase()] ?? match
    );
  }
  return text;
}

function stripTags(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugifyHeading(text) {
  return decodeHtmlEntities(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function injectHeadingIds(html) {
  const toc = [];
  const withIds = String(html || "").replace(
    /<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi,
    (full, level, attrs = "", inner) => {
      const text = decodeHtmlEntities(stripTags(inner));
      if (!text) return full;
      const existing = /\sid=["']([^"']+)["']/i.exec(attrs || "");
      const id = existing ? existing[1] : slugifyHeading(text);
      toc.push({ id, text, level: Number(level) });
      if (existing) return full;
      return `<h${level}${attrs || ""} id="${id}">${inner}</h${level}>`;
    }
  );
  return { html: withIds, toc };
}

function estimateReadTime(html) {
  const words = String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

/**
 * Normalize a service path, URL, or slug to the matching key used by
 * getMarkdownGuidesForService (e.g. "website-development" or
 * "fintech-app-development/bbps-software").
 */
export function normalizeServiceKey(value) {
  if (!value) return null;
  let raw = String(value).trim();
  if (!raw) return null;
  try {
    if (/^https?:\/\//i.test(raw)) {
      raw = new URL(raw).pathname;
    }
  } catch {
    // keep raw
  }
  raw = raw.replace(/\/+$/, "");
  const servicesIdx = raw.indexOf("/services/");
  if (servicesIdx >= 0) {
    raw = raw.slice(servicesIdx + "/services/".length);
  } else if (raw.startsWith("services/")) {
    raw = raw.slice("services/".length);
  } else if (raw.startsWith("/")) {
    raw = raw.slice(1);
  }
  raw = raw.replace(/^\/+|\/+$/g, "");
  return raw || null;
}

function parseSecondaryServiceUrls(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const keys = [];
  for (const item of raw) {
    const key = normalizeServiceKey(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}

function postMatchesService(post, serviceSlug) {
  if (!serviceSlug || !post) return false;
  const target = normalizeServiceKey(serviceSlug);
  if (!target) return false;
  const keys = [
    post.targetService,
    ...(post.secondaryServiceKeys || []),
  ].filter(Boolean);
  if (keys.includes(target)) return true;
  // Parent fintech hub also surfaces posts aimed at its children.
  if (target === "fintech-app-development") {
    return keys.some((key) =>
      String(key).startsWith("fintech-app-development/")
    );
  }
  return false;
}

function guideCard(post) {
  return {
    slug: post.slug,
    href: `/blog/${post.slug}`,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
  };
}

/**
 * Listing / related-card fields only. Omits article HTML (content,
 * contentWithLead, shortAnswerHtml, toc, faqs, sources) so /blog and other
 * client views do not serialize multi-MB post bodies into the RSC payload.
 */
export function toMarkdownBlogCard(post) {
  if (!post) return null;
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    excerpt: post.excerpt,
    date: post.date,
    readTime: post.readTime,
    serviceHref: post.serviceHref,
    serviceTitle: post.serviceTitle,
    imageUrl: post.imageUrl,
  };
}

function normalizePost(filePath, raw) {
  const { data, content } = matter(raw);
  const fileSlug = path.basename(filePath, path.extname(filePath));
  const slug = String(data.slug || fileSlug)
    .trim()
    .replace(/^\/+|\/+$/g, "");
  if (!slug || isRetiredBlogSlug(slug)) return null;

  const title = String(data.title || "").trim();
  // Accept meta_description (daily draft convention) alongside description/excerpt.
  const description = String(
    data.description || data.meta_description || data.excerpt || ""
  ).trim();
  if (!title || !description) return null;

  const dateValue = data.date ? new Date(data.date) : null;
  if (!dateValue || Number.isNaN(dateValue.getTime())) return null;

  const htmlBody = wrapTables(marked.parse(content || ""));
  const { shortAnswerHtml, content: bodyWithoutLead } =
    extractShortAnswerLead(htmlBody);
  const { html, toc } = injectHeadingIds(bodyWithoutLead);
  // Prefer existing targetService slug; accept target_service_url as alias.
  const targetService =
    normalizeServiceKey(data.targetService) ||
    normalizeServiceKey(data.target_service_url) ||
    null;
  const secondaryFromUrls = parseSecondaryServiceUrls(
    data.secondary_service_urls
  );
  const secondaryFromLegacy = parseSecondaryServiceUrls(
    data.secondaryServiceUrls || data.secondaryServices
  );
  const secondaryServiceKeys = [
    ...new Set([...secondaryFromUrls, ...secondaryFromLegacy]),
  ].filter((key) => key && key !== targetService);
  const relatedService = resolveRelatedService(targetService);
  const faqs = parseFaqs(data.faqs);
  const sources = parseSources(data.sources);
  const author = String(data.author || "TheTriFusion Team").trim();
  const updatedAt = data.updatedAt
    ? new Date(data.updatedAt)
    : dateValue;

  return {
    slug,
    title,
    description,
    excerpt: description,
    date: dateValue.toISOString().slice(0, 10),
    updatedAt: Number.isNaN(updatedAt.getTime())
      ? dateValue.toISOString().slice(0, 10)
      : updatedAt.toISOString().slice(0, 10),
    author,
    targetService,
    secondaryServiceKeys,
    serviceTitle: relatedService ? relatedService.title : null,
    serviceHref: relatedService ? relatedService.href : null,
    sources,
    faqs,
    shortAnswerHtml,
    content: html,
    // Full HTML (including Short answer) for FAQ extraction / word counts.
    contentWithLead: shortAnswerHtml
      ? `${shortAnswerHtml}\n${html}`
      : html,
    toc,
    readTime: estimateReadTime(
      shortAnswerHtml ? `${shortAnswerHtml}\n${html}` : html
    ),
    imageUrl: data.imageUrl
      ? String(data.imageUrl)
      : "/images/Web.png",
    filePath,
  };
}

function readAllMarkdownFiles() {
  if (!ensureContentDir()) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((name) => /\.(md|mdx)$/i.test(name))
    .map((name) => path.join(CONTENT_DIR, name));
}

let cache = null;

function loadPosts() {
  if (cache) return cache;
  const posts = readAllMarkdownFiles()
    .map((filePath) => {
      try {
        return normalizePost(filePath, fs.readFileSync(filePath, "utf8"));
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  cache = posts;
  return posts;
}

/** Clear module cache (tests / HMR). */
export function clearBlogMarkdownCache() {
  cache = null;
}

export function getPublishedMarkdownPosts() {
  return loadPosts();
}

/** Hub listing cards — same order as getPublishedMarkdownPosts, without HTML. */
export function getPublishedMarkdownBlogCards() {
  return getPublishedMarkdownPosts().map(toMarkdownBlogCard);
}

export function getMarkdownPostBySlug(slug) {
  if (!slug || isRetiredBlogSlug(slug)) return null;
  return loadPosts().find((post) => post.slug === slug) || null;
}

export function getRelatedMarkdownPosts(slug, limit = 3) {
  const current = getMarkdownPostBySlug(slug);
  const posts = getPublishedMarkdownPosts().filter((post) => post.slug !== slug);
  let related;
  if (!current) {
    related = posts.slice(0, limit);
  } else {
    const sameService = posts.filter(
      (post) =>
        current.targetService && post.targetService === current.targetService
    );
    const rest = posts.filter(
      (post) => !sameService.some((item) => item.slug === post.slug)
    );
    related = [...sameService, ...rest].slice(0, limit);
  }
  return related.map(toMarkdownBlogCard);
}

export function getMarkdownGuidesForService(serviceSlug, limit = 6) {
  if (!serviceSlug) return [];
  return getPublishedMarkdownPosts()
    .filter((post) => postMatchesService(post, serviceSlug))
    .slice(0, limit)
    .map(guideCard);
}

export function getLatestMarkdownPosts(limit = 3) {
  return getPublishedMarkdownPosts().slice(0, limit);
}

/** Latest posts as RelatedGuides cards (home + /services hub). */
export function getLatestMarkdownGuides(limit = 4) {
  return getLatestMarkdownPosts(limit).map(guideCard);
}

export const BLOG_CONTENT_DIR = "content/blog";
