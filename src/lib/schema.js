import { siteConfig, absoluteSiteUrl } from "../config/site.js";
import {
  FOUNDER,
  founderImageUrl,
  founderProfileUrl,
  whatsappMeUrl,
} from "../data/founder.js";
import { lookupOrganizer } from "./eventOrganizers.js";

const HOME_DESCRIPTION =
  "Trifusion Infotech Private Limited (TheTriFusion) is a software development company in Jaipur, Rajasthan offering custom software, ecommerce websites, mobile apps, UI/UX, and digital marketing for businesses across India.";

const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
const LOCAL_BUSINESS_ID = `${siteConfig.url}/#localbusiness`;
export const FOUNDER_ID = `${siteConfig.url}/#founder`;

/** HQ city + state + India + worldwide. No invented coordinates. */
const AREA_SERVED = [
  { "@type": "City", name: "Jaipur" },
  { "@type": "AdministrativeArea", name: "Rajasthan" },
  { "@type": "Country", name: "India" },
  { "@type": "Place", name: "Worldwide" },
];

/** LocalBusiness areaServed: HQ city + state + country only. */
const LOCAL_AREA_SERVED = [
  { "@type": "City", name: siteConfig.city },
  { "@type": "AdministrativeArea", name: siteConfig.region },
  { "@type": "Country", name: "India" },
];

const ORGANIZATION_SAME_AS = [
  siteConfig.instagram,
  siteConfig.linkedin,
  "https://www.goodfirms.co/company/thetrifusion",
  "https://clutch.co/profile/trifusion-infotech",
  "https://www.f6s.com/trifusion-infotech-pvt-ltd",
  "https://www.agencyspotter.com/trifusion-infotech-pvt-ltd",
  "https://www.hotfrog.in/company/AaIHUnh2cRC_dV2iKDiZYg/trifusion-infotech-pvt-ltd/jaipur/software",
  "https://github.com/TheTriFusion",
];

/** Shared knowsAbout topics for Organization + LocalBusiness. */
const LOCAL_BUSINESS_KNOWS_ABOUT = [
  "Software Development",
  "Website Development",
  "Ecommerce Website Development",
  "Ecommerce Development",
  "Mobile App Development",
  "Android App Development",
  "iOS App Development",
  "White-label Software Development",
  "UI/UX Design",
  "Digital Marketing",
  "RPA",
  "Branding",
  "MLM CRM Development",
  "Fintech App Development",
  "BBPS Software",
  "AEPS Software",
  "DMT Software",
  "XDMT Software",
  "EV Charging Management Software (CMS & App)",
  "CRM and ERP Development",
  "MLM Software",
  "Hire Dedicated Developers",
  "Branding Agency",
  "Legacy Software Modernization",
  "Large Language Models",
  "Retrieval Augmented Generation",
  "WhatsApp Business API",
];

const EXTRA_KNOWS_ABOUT = [
  "OCPP",
  "OCPI",
  "EV Charging App Development",
  "ERP Software Development",
  "CRM Software Development",
  "AI Chatbot Development",
  "AI Agent Development",
  "DevOps",
  "Cloud Migration",
];

const ORGANIZATION_KNOWS_ABOUT = [
  ...LOCAL_BUSINESS_KNOWS_ABOUT,
  ...EXTRA_KNOWS_ABOUT,
];

/**
 * Founder Person from TeamMembers (Amardeep, CEO). No personal LinkedIn,
 * years-of-experience, or certifications are stored in this repo.
 * TODO OWNER: personal LinkedIn URL for founder.sameAs.
 * TODO OWNER: CIN / company registration number.
 * TODO OWNER: DPIIT Startup India certificate number before adding hasCredential.
 * TODO OWNER: Google Business Profile URL, YouTube, X — add to sameAs only when live.
 * TODO OWNER: aggregateRating — do not add until third-party reviews exist.
 * Never attach review / aggregateRating to Service (Google review-snippet
 * parent_node error). Do not invent ratings; omit markup until verifiable.
 * Clutch sameAs is the profile URL only — no Clutch ratings/reviews markup.
 */
export function founderPerson() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER.name,
    jobTitle: FOUNDER.jobTitle,
    description: FOUNDER.bio,
    url: founderProfileUrl(),
    image: founderImageUrl(),
    worksFor: { "@id": ORGANIZATION_ID },
    telephone: siteConfig.phoneSchema,
    address: postalAddress(),
  };
}

function founderRef() {
  return { "@id": FOUNDER_ID };
}

function contactPoints() {
  const points = [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
      telephone: siteConfig.phoneSchema,
      url: absoluteSiteUrl("/contact"),
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    },
  ];
  const wa = whatsappMeUrl();
  if (wa) {
    points.push({
      "@type": "ContactPoint",
      contactType: "customer service",
      name: "WhatsApp",
      telephone: siteConfig.phoneSchema,
      url: wa,
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    });
  }
  return points;
}

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: siteConfig.streetAddress,
    addressLocality: siteConfig.city,
    addressRegion: siteConfig.region,
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.country,
  };
}

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    // Brand-facing legal short form for entity disambiguation (contracts may
    // still say Private Limited). Do not invent foundingDate / sameAs here.
    legalName: "Trifusion Infotech Pvt Ltd",
    alternateName: ["TheTriFusion", "Trifusion Infotech"],
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: siteConfig.logoUrl,
    },
    image: siteConfig.defaultOgImage,
    description: HOME_DESCRIPTION,
    email: siteConfig.email,
    telephone: siteConfig.phoneSchema,
    address: postalAddress(),
    foundingDate: "2026",
    founder: founderRef(),
    // About page: "a team of about ten developers and consultants."
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: 10,
    },
    areaServed: AREA_SERVED,
    knowsAbout: ORGANIZATION_KNOWS_ABOUT,
    contactPoint: contactPoints(),
    // sameAs: Instagram, LinkedIn, GoodFirms, Clutch, F6S, Agency Spotter,
    // Hotfrog India, GitHub (profile URLs only — no ratings markup).
    // TODO OWNER: GBP, YouTube, X URLs. Crunchbase only when re-confirmed live.
    sameAs: ORGANIZATION_SAME_AS,
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "en-IN",
    description: HOME_DESCRIPTION,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

function localBusinessNode() {
  return {
    "@type": ["ProfessionalService", "LocalBusiness"],
    // Distinct @id from Organization so the site graph does not collide two
    // typed nodes on the same identifier.
    "@id": LOCAL_BUSINESS_ID,
    name: siteConfig.name,
    legalName: "Trifusion Infotech Pvt Ltd",
    alternateName: ["TheTriFusion", "Trifusion Infotech"],
    url: siteConfig.url,
    parentOrganization: { "@id": ORGANIZATION_ID },
    image: siteConfig.defaultOgImage,
    logo: {
      "@type": "ImageObject",
      url: siteConfig.logoUrl,
    },
    description: HOME_DESCRIPTION,
    slogan: siteConfig.tagline,
    email: siteConfig.email,
    telephone: siteConfig.phoneSchema,
    address: postalAddress(),
    foundingDate: "2026",
    founder: founderRef(),
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: 10,
    },
    priceRange: "₹₹",
    openingHours: siteConfig.openingHours,
    // Hours match siteConfig.openingHours / hoursLabel (Mon–Sat 10:00–19:00 IST).
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "19:00",
    },
    hasMap: siteConfig.mapsUrl,
    // geo: { "@type": "GeoCoordinates", latitude, longitude }
    // TODO: add only after verifying a GPS pin from Google Business Profile.
    // No coordinates are stored in this repo today — do not invent them.
    currenciesAccepted: "INR",
    paymentAccepted: "UPI, Bank Transfer, Cards",
    areaServed: LOCAL_AREA_SERVED,
    knowsLanguage: ["en-IN", "hi"],
    knowsAbout: [...LOCAL_BUSINESS_KNOWS_ABOUT, ...EXTRA_KNOWS_ABOUT],
    contactPoint: contactPoints(),
    sameAs: ORGANIZATION_SAME_AS,
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    ...organizationNode(),
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    ...localBusinessNode(),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    ...websiteNode(),
  };
}

/**
 * Sitewide graph: Organization + WebSite + Founder.
 * LocalBusiness is emitted on homepage, /contact, /services, /services/*,
 * and Jaipur HQ /solutions/* landings (same @id / NAP — do not diverge).
 */
export function siteGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode(), founderPerson()],
  };
}

export function videoObjectSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Software development work from TheTriFusion in Jaipur",
    description: HOME_DESCRIPTION,
    thumbnailUrl: siteConfig.defaultOgImage,
    contentUrl: `${siteConfig.url}/videos/hero-showcase.mp4`,
    uploadDate: "2026-08-20",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function itemListSchema({ name, items = [] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteSiteUrl(item.path),
    })),
  };
}

export function softwareApplicationSchema({
  name,
  description,
  path,
  applicationCategory,
  operatingSystem,
  price,
}) {
  const url = absoluteSiteUrl(path);
  const fromAmount = Number(price);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url,
    applicationCategory: applicationCategory || "BusinessApplication",
    ...(operatingSystem ? { operatingSystem } : {}),
    provider: { "@id": ORGANIZATION_ID },
    ...(Number.isFinite(fromAmount) && fromAmount > 0
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            url,
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "INR",
              minPrice: fromAmount,
            },
          },
        }
      : {}),
  };
}

/**
 * Service JSON-LD. Google review snippets do not support Service as a parent,
 * so this node must never include review, reviews, or aggregateRating.
 * Fake ratings (e.g. 4.9 / 48) caused GSC "Invalid object type for field
 * <parent_node>" and were removed — do not re-add without real client data
 * on a Google-supported type (and never self-serve on LocalBusiness alone).
 */
export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  price,
  offers = [],
  pricedOffers = [],
  additionalOffers = [],
  areaServed,
  inLanguage,
  subjectOf = [],
}) {
  const url = absoluteSiteUrl(path);
  const offerUrl = (value) => {
    if (!value) return undefined;
    return absoluteSiteUrl(value);
  };
  const exactOfferNodes =
    pricedOffers.length > 0
      ? pricedOffers.map((offer) => ({
          "@type": "Offer",
          name: offer.name,
          description: offer.description,
          priceCurrency: "INR",
          price: String(offer.price),
          availability: "https://schema.org/InStock",
          validFrom: offer.validFrom || "2026-01-01",
          ...(offer.validThrough ? { validThrough: offer.validThrough } : {}),
          ...(offer.priceValidUntil
            ? { priceValidUntil: offer.priceValidUntil }
            : {}),
          url: offer.url ? absoluteSiteUrl(offer.url) : url,
        }))
      : [];
  const extraOfferNodes = additionalOffers.map((offer) => ({
    "@type": "Offer",
    name: offer.name,
    description: offer.description,
    priceCurrency: "INR",
    price: String(offer.price ?? 0),
    availability: "https://schema.org/InStock",
    url: offer.url ? absoluteSiteUrl(offer.url) : url,
  }));
  const fromAmount = Number(price);
  const fromPriceOffer =
    exactOfferNodes.length === 0 && Number.isFinite(fromAmount) && fromAmount > 0
      ? {
          "@type": "Offer",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "INR",
            minPrice: fromAmount,
          },
        }
      : null;
  const pricedBlock =
    exactOfferNodes.length > 1
      ? [
          {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: String(
              Math.min(...pricedOffers.map((offer) => Number(offer.price)))
            ),
            highPrice: String(
              Math.max(...pricedOffers.map((offer) => Number(offer.price)))
            ),
            offerCount: exactOfferNodes.length,
            offers: exactOfferNodes,
          },
        ]
      : exactOfferNodes;
  const priceOfferNodes = [
    ...(fromPriceOffer ? [fromPriceOffer] : []),
    ...pricedBlock,
    ...extraOfferNodes,
  ];

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    ...(serviceType ? { serviceType, alternateName: serviceType } : {}),
    description,
    url,
    ...(inLanguage ? { inLanguage } : {}),
    category: "Information Technology Services",
    provider: { "@id": `${siteConfig.url}/#organization` },
    brand: { "@id": `${siteConfig.url}/#organization` },
    author: founderRef(),
    areaServed: areaServed || [
      { "@type": "City", name: "Jaipur" },
      { "@type": "AdministrativeArea", name: siteConfig.region },
      { "@type": "City", name: "Delhi" },
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Bengaluru" },
      { "@type": "Country", name: siteConfig.countryName },
    ],
    termsOfService: absoluteSiteUrl("/terms"),
    ...(priceOfferNodes.length > 0
      ? {
          offers:
            priceOfferNodes.length === 1
              ? priceOfferNodes[0]
              : priceOfferNodes,
        }
      : {}),
    ...(offers && offers.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${name} Offerings`,
            itemListElement: offers.map((offer, index) => {
              const itemUrl = offerUrl(offer.url);
              return {
                "@type": "Offer",
                ...(itemUrl ? { url: itemUrl } : {}),
                itemOffered: {
                  "@type": "Service",
                  name: offer.title || offer.name,
                  description: offer.description,
                  ...(itemUrl ? { url: itemUrl } : {}),
                },
                position: index + 1,
              };
            }),
          },
        }
      : {}),
    ...(subjectOf.length > 0
      ? {
          subjectOf: subjectOf.map((item) => {
            if (typeof item === "string") {
              return absoluteSiteUrl(item);
            }
            return {
              "@type": item["@type"] || "CreativeWork",
              ...(item.url || item.path
                ? { url: absoluteSiteUrl(item.url || item.path) }
                : {}),
              ...(item.name ? { name: item.name } : {}),
            };
          }),
        }
      : {}),
  };
}

export function breadcrumbSchema(items, { id } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteSiteUrl(item.path === "/" ? "/" : item.path),
    })),
  };
}

export function collectionPageSchema({
  name,
  description,
  path = "/blog",
  items = [],
}) {
  const url = absoluteSiteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      "@id": absoluteSiteUrl("/"),
      name: siteConfig.name,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteSiteUrl(`/blog/${item.slug}`),
        name: item.title,
      })),
    },
  };
}

export function webPageSchema({
  path,
  name,
  dateModified,
  aboutId,
  breadcrumbId,
}) {
  const url = absoluteSiteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    ...(aboutId ? { about: { "@id": aboutId } } : {}),
    publisher: { "@id": `${siteConfig.url}/#organization` },
    ...(breadcrumbId ? { breadcrumb: { "@id": breadcrumbId } } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

/** ContactPage + Organization graph for /contact indexing signals. */
export function contactPageSchema() {
  const url = absoluteSiteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#contactpage`,
        url,
        name: "Contact TheTriFusion in Jaipur",
        description:
          "Contact Trifusion Infotech Pvt Ltd (TheTriFusion) in Jaipur for custom software, websites, apps, fintech panels, and dedicated developers. Call, email, or use the form.",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": ORGANIZATION_ID },
        mainEntity: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en-IN",
      },
      organizationNode(),
    ],
  };
}

export function faqSchema(faqItems = [], inLanguage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(inLanguage ? { inLanguage } : {}),
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}


const TRENDS_EXPLAINER_RE = /why-trending|why trending|\bexplained\b|explainer/i;

/** Year-round offsets only. DST countries stay unzoned when the post has no offset. */
const STABLE_OFFSET_BY_COUNTRY = {
  IN: "+05:30",
  PK: "+05:00",
  CN: "+08:00",
  JP: "+09:00",
  KR: "+09:00",
  TH: "+07:00",
  SG: "+08:00",
  AE: "+04:00",
  SA: "+03:00",
  BD: "+06:00",
  LK: "+05:30",
  NP: "+05:45",
};

/**
 * Trends explainers ("why trending", "explained") are not fixtures.
 * A post that also carries a real startDate is still a scheduled event.
 */
export function isTrendsExplainer(post) {
  if (!post) return false;
  return TRENDS_EXPLAINER_RE.test(`${post.slug || ""} ${post.title || ""}`);
}

function plainText(value) {
  if (!value || typeof value !== "string") return "";
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function schemaOrgUrl(value, fallback) {
  const raw = value || fallback;
  if (typeof raw === "string" && /^https?:\/\//i.test(raw)) return raw;
  return `https://schema.org/${raw || fallback}`;
}

function apexImageUrl(pathOrUrl) {
  return absoluteSiteUrl(pathOrUrl || "/");
}

function eventImage(post) {
  if (post && post.slug) {
    return [apexImageUrl(`/blog/${post.slug}/opengraph-image`)];
  }
  if (post && post.imageUrl) {
    return [apexImageUrl(post.imageUrl)];
  }
  return [apexImageUrl(siteConfig.defaultOgImage)];
}

function eventDescription(post) {
  return plainText(post.metaDescription || post.description || post.excerpt);
}

function sportBlob(post, ev) {
  return [post.slug, post.title, ev.name, ev.organizer, ev.type, ...(post.tags || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function cleanSide(side) {
  return String(side || "")
    .replace(/\s*[—–-]\s+.*$/u, "")
    .replace(/\s+\d+(?:st|nd|rd|th)\s+(?:t20i|odi|test)\b.*$/i, "")
    .replace(/\s+(?:t20i|odi)\b(?:\s+series)?(?:\s+\d{4})?.*$/i, "")
    .trim();
}

function knownTeams(post, ev) {
  if (ev.type !== "SportsEvent") return null;
  const named = (value) => {
    if (typeof value === "string") return value.trim();
    if (value && typeof value === "object" && value.name) return String(value.name).trim();
    return "";
  };
  const explicitHome = named(ev.homeTeam);
  const explicitAway = named(ev.awayTeam);
  if (explicitHome && explicitAway) {
    return { home: explicitHome, away: explicitAway };
  }

  const blob = sportBlob(post, ev);
  const name = String(ev.name || "");
  if (/\s+at\s+/i.test(name) && /\b(nba|nfl|national football league)\b/.test(blob)) {
    const parts = name.split(/\s+at\s+/i);
    if (parts.length === 2) {
      return { away: parts[0].trim(), home: parts[1].trim() };
    }
  }
  if (!/\s+vs\.?\s+/i.test(name)) return null;
  if (/\b(nfl|national football league|nba)\b/.test(blob)) return null;
  if (/asian games|hockey/.test(blob)) return null;
  const homeFirst =
    /premier league|uefa|laliga|lega serie a|bundesliga|all india football|aiff|fifa|nations league|football|bcci|cricket|t20|odi|new zealand cricket|pakistan cricket/.test(
      blob
    );
  if (!homeFirst) return null;
  const parts = name.split(/\s+vs\.?\s+/i);
  if (parts.length !== 2) return null;
  const home = cleanSide(parts[0]);
  const away = cleanSide(parts[1]);
  if (!home || !away) return null;
  return { home, away };
}

function durationMinutes(post, ev) {
  if (!String(ev.startDate).includes("T")) return null;
  const blob = sportBlob(post, ev);
  if (/\bnfl\b|national football league/.test(blob)) return 210;
  if (/\bt20/.test(blob)) return 240;
  if (/\bodi\b/.test(blob)) return 480;
  if (/asian games|hockey|nba\b|formula|marathon|tennis|\batp\b|\bwta\b/.test(blob)) {
    return null;
  }
  const football =
    /premier league|uefa|laliga|lega serie a|bundesliga|all india football|aiff|fifa|nations league/.test(
      blob
    );
  if (football && /\bvs\b/.test(blob) && !/season start|season-start/.test(blob)) {
    return 120;
  }
  return null;
}

function formatWithOffset(instantMs, offset) {
  let offsetMinutes = 0;
  if (offset !== "Z") {
    const sign = offset.startsWith("-") ? -1 : 1;
    const [hours, mins] = offset.slice(1).split(":").map(Number);
    offsetMinutes = sign * (hours * 60 + mins);
  }
  const shifted = new Date(instantMs + offsetMinutes * 60000);
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(
    shifted.getUTCDate()
  )}T${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:${pad(
    shifted.getUTCSeconds()
  )}`;
  return offset === "Z" ? `${stamp}Z` : `${stamp}${offset}`;
}

function addMinutesKeepingOffset(iso, minutes) {
  const match = String(iso).match(
    /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})([+-]\d{2}:\d{2}|Z)$/
  );
  if (!match) return null;
  const instant = Date.parse(iso);
  if (Number.isNaN(instant)) return null;
  return formatWithOffset(instant + minutes * 60000, match[5]);
}

function isoToMs(iso) {
  const value = String(iso || "");
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return Date.parse(`${value}T00:00:00Z`);
  if (/[+-]\d{2}:\d{2}$/.test(value) || value.endsWith("Z")) return Date.parse(value);
  if (/T/.test(value)) return Date.parse(`${value}Z`);
  return Number.NaN;
}

function isEndBeforeStart(endDate, startDate) {
  const end = isoToMs(endDate);
  const start = isoToMs(startDate);
  if (Number.isNaN(end) || Number.isNaN(start)) return false;
  return end < start;
}

function endOfLocalDay(startDate, ev) {
  const timed = String(startDate).match(
    /^(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}:\d{2}([+-]\d{2}:\d{2}|Z)$/
  );
  if (timed) return `${timed[1]}T23:59:00${timed[2]}`;
  const day = String(startDate).match(/^(\d{4}-\d{2}-\d{2})/);
  if (!day) return null;
  const country =
    ev.location && typeof ev.location === "object" ? ev.location.addressCountry : "";
  const offset = STABLE_OFFSET_BY_COUNTRY[country];
  return offset ? `${day[1]}T23:59:00${offset}` : `${day[1]}T23:59:00`;
}

function resolveEndDate(post, ev) {
  if (ev.endDate && !isEndBeforeStart(ev.endDate, ev.startDate)) return ev.endDate;
  const minutes = durationMinutes(post, ev);
  if (minutes) {
    const added = addMinutesKeepingOffset(ev.startDate, minutes);
    if (added && !isEndBeforeStart(added, ev.startDate)) return added;
  }
  return endOfLocalDay(ev.startDate, ev);
}

function asPerformerNode(value) {
  if (typeof value === "string" && value.trim()) {
    return { "@type": "Person", name: value.trim() };
  }
  if (value && typeof value === "object" && value.name) {
    const name = String(value.name).trim();
    if (!name) return null;
    return {
      "@type": value["@type"] || "Person",
      name,
      ...(value.url ? { url: String(value.url) } : {}),
    };
  }
  return null;
}

function oneOrMany(nodes) {
  if (!nodes || nodes.length === 0) return null;
  return nodes.length === 1 ? nodes[0] : nodes;
}

function sportsTeam(name) {
  return { "@type": "SportsTeam", name };
}

function contestSides(name) {
  const value = String(name || "");
  if (/\slive\s+/i.test(value)) return null;
  const versus = value.split(/\s+vs\.?\s+/i);
  if (versus.length === 2) {
    const sides = versus.map((side) => cleanSide(side)).filter(Boolean);
    return sides.length === 2 ? sides : null;
  }
  const at = value.split(/\s+at\s+/i);
  if (at.length === 2) {
    const sides = at.map((side) => side.trim()).filter(Boolean);
    return sides.length === 2 ? sides : null;
  }
  return null;
}

function explicitPerformer(ev) {
  if (!ev.performer) return null;
  const list = Array.isArray(ev.performer) ? ev.performer : [ev.performer];
  return oneOrMany(list.map(asPerformerNode).filter(Boolean));
}

function namedAthletes(ev) {
  const raw = ev.athletes ?? ev.athlete;
  if (raw == null || raw === "") return null;
  const list = Array.isArray(raw) ? raw : [raw];
  const people = list
    .map((athlete) => {
      const node = asPerformerNode(athlete);
      if (!node) return null;
      if (!node["@type"] || node["@type"] === "Person") node["@type"] = "Person";
      return node;
    })
    .filter(Boolean);
  return oneOrMany(people);
}

function concertAct(ev) {
  const live = String(ev.name || "").match(/^(.+?)\s+live\s+(?:at|in)\b/i);
  if (!live) return null;
  const name = live[1].trim();
  if (!name) return null;
  const group = /guns n['’]? roses|\bband\b|\borchestra\b/i.test(name);
  return { "@type": group ? "MusicGroup" : "Person", name };
}

function organizerPerforms(post, ev) {
  if (!ev || ev.type === "SportsEvent") return false;
  const blob = sportBlob(post, ev);
  return (
    /film festival/.test(blob) ||
    /ballon|nobel|award|ceremony/.test(blob) ||
    /\bexpo\b|exhibition/.test(blob) ||
    /conference|\bigdc\b|summit/.test(blob) ||
    /\blaunch\b|\bpremiere\b|theatrical|\brelease\b|\bnetflix\b/.test(blob) ||
    /\bsale\b|big billion|great indian festival|big deal|black friday|singles.?day|11\.11/.test(
      blob
    ) ||
    /\belections?\b|bye-election|bypoll|knesset|midterms?/.test(blob) ||
    /\bmeetings?\b|\bmpc\b|\bfomc\b|cop31|climate change|g20|first committee|monetary policy/.test(
      blob
    )
  );
}

/**
 * Performer only when the post already names who is performing.
 * Team sports: both sides as SportsTeam. Single-athlete sports: named athletes.
 * Concerts: the act. Festivals, awards, expos, conferences, launches, sales,
 * elections and policy meetings: the organiser, when that organiser is emitted.
 */
function resolvePerformer(post, ev, teams, organizer) {
  if (ev.type === "SportsEvent") {
    if (teams) {
      return [sportsTeam(teams.home), sportsTeam(teams.away)];
    }
    const sides = contestSides(ev.name);
    if (sides) return sides.map(sportsTeam);
    return explicitPerformer(ev) || namedAthletes(ev);
  }

  return (
    explicitPerformer(ev) ||
    concertAct(ev) ||
    (organizerPerforms(post, ev) && organizer
      ? { "@type": "Organization", name: organizer.name, url: organizer.url }
      : null)
  );
}

const ITEM_AVAILABILITY = new Set([
  "BackOrder",
  "Discontinued",
  "InStock",
  "InStoreOnly",
  "LimitedAvailability",
  "OnlineOnly",
  "OutOfStock",
  "PreOrder",
  "PreSale",
  "SoldOut",
]);

function nestedOffer(ev) {
  return ev.offers && typeof ev.offers === "object" && !Array.isArray(ev.offers)
    ? ev.offers
    : {};
}

function priceString(value) {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return String(value);
  }
  if (typeof value === "string" && /^\d+(\.\d+)?$/.test(value.trim())) {
    return value.trim();
  }
  return null;
}

function currencyCode(value) {
  if (typeof value !== "string") return null;
  const code = value.trim().toUpperCase();
  return /^[A-Z]{3}$/.test(code) ? code : null;
}

function availabilityUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const name = value.trim().replace(/^https:\/\/schema\.org\//i, "");
  return ITEM_AVAILABILITY.has(name) ? `https://schema.org/${name}` : null;
}

function validFromValue(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?)?$/.test(
    trimmed
  )
    ? trimmed
    : null;
}

function absoluteHttpUrl(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!/^https?:\/\//i.test(trimmed)) return null;
  return absoluteSiteUrl(trimmed);
}

/**
 * Full Offer only when every Google-required offers field is already on the
 * event. A URL alone is not an offer: that partial node is what Search
 * Console reports as missing price, priceCurrency, availability and validFrom.
 * Returns null when any of those fields is absent, so callers omit `offers`.
 */
function resolveOffer(ev) {
  if (!ev || typeof ev !== "object") return null;
  const nested = nestedOffer(ev);
  const single = priceString(
    ev.ticketPrice != null ? ev.ticketPrice : ev.price != null ? ev.price : nested.price
  );
  const low = priceString(ev.lowPrice != null ? ev.lowPrice : nested.lowPrice);
  const high = priceString(ev.highPrice != null ? ev.highPrice : nested.highPrice);
  const currency = currencyCode(
    ev.ticketCurrency || ev.priceCurrency || nested.priceCurrency
  );
  const availability = availabilityUrl(ev.ticketAvailability || nested.availability);
  const validFrom = validFromValue(
    ev.ticketsOnSaleDate || ev.validFrom || nested.validFrom
  );
  const url = absoluteHttpUrl(ev.ticketUrl || ev.offerUrl || nested.url || nested.href);
  if (!currency || !availability || !validFrom || !url) return null;

  let price = single;
  let ranged = false;
  if (price == null) {
    if (low == null || high == null || Number(high) < Number(low)) return null;
    price = low;
    ranged = true;
  }

  return {
    "@type": ranged ? "AggregateOffer" : "Offer",
    url,
    price,
    priceCurrency: currency,
    availability,
    validFrom,
    ...(ranged ? { lowPrice: low, highPrice: high } : {}),
  };
}

/** Offer node for a post event, or null when ticket data is incomplete. */
export function confirmedEventOffer(ev) {
  return resolveOffer(ev);
}

/**
 * URL for a VirtualLocation. Not an Offer. Keeps the previous official-site
 * fallback so online events still name where to watch.
 */
function virtualLocationUrl(ev, post, organizer) {
  const nested = nestedOffer(ev);
  const direct = ev.ticketUrl || ev.offerUrl || nested.url || nested.href;
  if (typeof direct === "string" && direct.trim()) {
    const trimmed = direct.trim();
    return absoluteSiteUrl(trimmed);
  }
  if (organizer && organizer.offerUrl) return organizer.offerUrl;
  return absoluteSiteUrl(`/blog/${post.slug}`);
}

function locationNode(ev, attendanceMode, offerUrl) {
  const place = ev.location;
  const name = typeof place === "string" ? place : place && place.name ? place.name : null;
  if (!name) return null;

  const online = String(attendanceMode).includes("OnlineEventAttendanceMode");
  if (online) {
    return {
      "@type": "VirtualLocation",
      name,
      url: offerUrl,
    };
  }

  const address =
    place && typeof place === "object"
      ? {
          "@type": "PostalAddress",
          ...(place.addressLocality ? { addressLocality: place.addressLocality } : {}),
          ...(place.addressRegion ? { addressRegion: place.addressRegion } : {}),
          ...(place.addressCountry ? { addressCountry: place.addressCountry } : {}),
        }
      : null;

  return {
    "@type": "Place",
    name,
    ...(address && Object.keys(address).length > 1 ? { address } : {}),
  };
}

/**
 * Optional per-post Event / SportsEvent JSON-LD.
 * Pass post.event = {
 *   type: "SportsEvent" | "Event",
 *   name, startDate (ISO), endDate?,
 *   location: { name, addressLocality?, addressRegion?, addressCountry? },
 *   organizer?: string,
 *   eventStatus?: string (default EventScheduled),
 *   eventAttendanceMode?: string (default OfflineEventAttendanceMode),
 *   homeTeam?, awayTeam?, performer?,
 *   ticketPrice? or lowPrice?+highPrice?, ticketCurrency?,
 *   ticketAvailability? (schema.org ItemAvailability),
 *   ticketsOnSaleDate? (ISO 8601), ticketUrl? (absolute http(s))
 * }
 * `offers` is emitted only when ticketPrice (or both lowPrice and highPrice),
 * ticketCurrency, ticketAvailability, ticketsOnSaleDate and ticketUrl are all
 * present. Price 0 is valid when the post already says the event is free.
 * Anything less is omitted — a URL-only Offer is worse than no offers.
 * Trends explainers without a scheduled event object emit nothing.
 * Missing/invalid event objects are ignored so other posts stay unchanged.
 */
export function eventSchema(post) {
  if (!post || typeof post !== "object") return null;
  const ev = post.event;
  const scheduled =
    ev && typeof ev === "object" && ev.name && ev.startDate && ev.location;
  if (isTrendsExplainer(post) && !scheduled) return null;
  if (!scheduled) return null;

  const type = ev.type === "SportsEvent" ? "SportsEvent" : "Event";
  const attendanceMode = schemaOrgUrl(
    ev.eventAttendanceMode,
    "OfflineEventAttendanceMode"
  );
  const organizerRecord =
    ev.organizer && typeof ev.organizer === "object" && ev.organizer.url
      ? {
          name: ev.organizer.name,
          url: ev.organizer.url,
          offerUrl: ev.organizer.offerUrl || ev.organizer.url,
        }
      : lookupOrganizer(ev.organizer);
  const organizer =
    organizerRecord && organizerRecord.name && organizerRecord.url
      ? {
          "@type": "Organization",
          name: organizerRecord.name,
          url: organizerRecord.url,
        }
      : null;
  const offer = resolveOffer(ev);
  const location = locationNode(
    ev,
    attendanceMode,
    virtualLocationUrl(ev, post, organizerRecord)
  );
  if (!location) return null;

  const endDate = resolveEndDate(post, ev);
  const description = eventDescription(post);
  const teams = knownTeams(post, ev);
  const performer = resolvePerformer(post, ev, teams, organizer);

  return {
    "@context": "https://schema.org",
    "@type": type,
    name: ev.name,
    startDate: ev.startDate,
    ...(endDate ? { endDate } : {}),
    ...(description ? { description } : {}),
    image: eventImage(post),
    eventStatus: schemaOrgUrl(ev.eventStatus, "EventScheduled"),
    eventAttendanceMode: attendanceMode,
    location,
    url: absoluteSiteUrl(`/blog/${post.slug}`),
    ...(organizer ? { organizer } : {}),
    ...(offer ? { offers: offer } : {}),
    ...(teams
      ? {
          homeTeam: { "@type": "SportsTeam", name: teams.home },
          awayTeam: { "@type": "SportsTeam", name: teams.away },
        }
      : {}),
    ...(performer ? { performer } : {}),
  };
}

// Named CEO from /team. Stored bylines still show on the page; JSON-LD
// author is the Person entity Google and AI crawlers can cite.
function blogPostingAuthor() {
  return founderPerson();
}

export function articleSchema(post, options = {}) {
  const path = options.path || `/blog/${post.slug}`;
  const canonical = absoluteSiteUrl(path);
  const imageUrl = post.imageUrl
    ? absoluteSiteUrl(post.imageUrl)
    : siteConfig.defaultOgImage;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonical}#article`,
    headline: options.headline || post.title,
    description: options.description || post.excerpt,
    image: [imageUrl],
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    inLanguage: options.inLanguage || "en-IN",
    author: blogPostingAuthor(options.author || post.author || ""),
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: siteConfig.logoUrl,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    url: canonical,
    isPartOf: {
      "@type": "Blog",
      "@id": absoluteSiteUrl("/blog"),
      name: "TheTriFusion Blog",
      publisher: {
        "@type": "Organization",
        name: siteConfig.legalName,
      },
    },
    keywords: post.keywords || post.category,
    about: post.category,
  };
}

export function creativeWorkSchema(project, options = {}) {
  const liveUrl =
    typeof project.credit === "string" && /^https?:\/\//i.test(project.credit)
      ? project.credit
      : null;
  const path = `/portfolio/${project.id}`;
  const url = absoluteSiteUrl(path);
  const description =
    project.seoDescription ||
    project.description ||
    `${project.title} — ${project.type} project by ${siteConfig.name}`;
  const headline =
    project.seoTitle ||
    `${project.title} case study by ${siteConfig.name}`;

  return {
    "@context": "https://schema.org",
    "@type": options.asArticle ? ["CreativeWork", "Article"] : "CreativeWork",
    name: project.title,
    headline,
    description,
    creator: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: siteConfig.logoUrl,
      },
    },
    url,
    mainEntityOfPage: url,
    ...(project.imageUrl
      ? { image: absoluteSiteUrl(project.imageUrl) }
      : {}),
    ...(project.contentUpdatedAt
      ? { dateModified: project.contentUpdatedAt }
      : {}),
    ...(liveUrl ? { sameAs: liveUrl } : {}),
  };
}
