import { siteConfig, absoluteSiteUrl } from "config/site";

export const SITE_URL = siteConfig.url;
export const SITE_NAME = siteConfig.name;
export const SITE_TAGLINE = siteConfig.tagline;
// 1200×630 PNG from src/app/opengraph-image.jsx. JSON-LD keeps
// siteConfig.defaultOgImage (/images/Web.png) for the organization image.
export const DEFAULT_OG_IMAGE = absoluteSiteUrl("/opengraph-image");

export const pages = {
  "/": {
    title: "TheTriFusion | Software & App Development in Jaipur, India",
    description:
      "TheTriFusion (Trifusion Infotech Pvt Ltd) builds websites, mobile apps, EV charging and fintech software from Jaipur for teams across India.",
    keywords:
      "TheTriFusion Jaipur, Trifusion Infotech, website studio Rajasthan, mobile apps Jaipur, EV charging software Jaipur, fintech software Jaipur",
  },
  "/about": {
    title: "About TheTriFusion | Software Company in Jaipur",
    description:
      "TheTriFusion (Trifusion Infotech Pvt Ltd) is a Jaipur software company founded in 2026, DPIIT Startup India recognised — EV, apps and websites.",
    keywords:
      "software company Jaipur, IT company Rajasthan, about TheTriFusion, Startup India, EV charging software Jaipur",
  },
  "/services": {
    title: "Software, App & Web Development Services in India | Jaipur",
    description:
      "IT services from Jaipur: custom software, mobile apps, websites, ERP/CRM, fintech (BBPS, AEPS, DMT) and EV charging software, with published starting prices.",
    keywords:
      "software development services India, app development services Jaipur, web development India, ERP CRM fintech EV charging software, Jaipur IT company",
  },
  "/solutions": {
    title: "IT Solutions in Jaipur & Rajasthan | TheTriFusion",
    description:
      "Jaipur HQ solutions: website, ecommerce, fintech, digital marketing, MSP and Rajasthan software. Bhilwara and other cities served remotely.",
    keywords:
      "website development company Jaipur, IT companies in Bhilwara, software company Rajasthan, ecommerce website development Jaipur, digital marketing company Jaipur, MSP managed IT services, fintech app development Jaipur",
  },
  "/portfolio": {
    title: "Portfolio | Jaipur Software Projects | TheTriFusion",
    description:
      "Live work from TheTriFusion in Jaipur: PlugOne EV charging, DailyConcepts ecommerce, Connect Dairy ops, and more Indian product builds you can open.",
  },
  "/pricing": {
    title: "Pricing | Starting Ranges from Jaipur | TheTriFusion",
    description:
      "Starting ranges for websites, apps, MLM CRM, fintech, and EV charging from TheTriFusion in Jaipur. Ranges are not SKUs — we write a scope for every brief.",
  },
  "/pricing/calculator": {
    title: "Price Calculator | TheTriFusion",
    description:
      "Estimate project cost instantly for websites, apps, and digital services based on your requirements.",
    keywords:
      "price calculator, project cost estimator, website cost calculator, app pricing",
  },
  "/web-development": {
    title: "Website Development in Jaipur | TheTriFusion",
    description:
      "Business websites from TheTriFusion in Jaipur. React/Next.js, 6–8 week typical delivery, live work you can open, and support after launch.",
    keywords:
      "web development company Jaipur, hire React developer India, website development Jaipur, Next.js agency Rajasthan",
  },
  "/android-app-development": {
    title: "Android App Development in Jaipur | TheTriFusion",
    description:
      "Android apps from TheTriFusion in Jaipur. Kotlin or React Native, typical MVP in 8–12 weeks, Play Store listing, and post-launch support.",
    keywords:
      "android app development company Jaipur, hire app developers India, Play Store app development Jaipur",
  },
  "/ios-app-development": {
    title: "iOS App Development in Jaipur | TheTriFusion",
    description:
      "iOS apps from TheTriFusion in Jaipur. Swift or React Native, App Store submission, typical MVP in 8–12 weeks, and support after launch.",
    keywords:
      "iOS app development Jaipur, hire iOS developers India, App Store app development Rajasthan",
  },
  "/white-label-development": {
    title: "White-label Development in Jaipur | TheTriFusion",
    description:
      "White-label web and app delivery from TheTriFusion in Jaipur for agencies and AWS partners. You keep the client. We keep the build.",
    keywords:
      "white label development India, software development partner Jaipur, AWS partner development, agency white label apps",
  },
  "/contact": {
    title: "Contact TheTriFusion in Jaipur | Software Company Rajasthan",
    description:
      "Contact Trifusion Infotech Pvt Ltd (TheTriFusion) at Amoro Building, Patrakar Colony, Jaipur 302020. Call +91 63781 33780 or email contact@thetrifusion.in — Mon–Sat 10 AM–7 PM IST.",
    keywords:
      "contact software company Jaipur, hire web developers Rajasthan, website development quote Jaipur, TheTriFusion contact",
  },
  "/team": {
    title: "Our Team | TheTriFusion",
    description:
      "Meet the developers, designers, and project managers behind TheTriFusion.",
    keywords:
      "TheTriFusion team, developers, designers, project managers, software team",
  },
  "/blog": {
    title: "Tech, Software & AI Insights | TheTriFusion",
    description:
      "Practical tech, software, and AI insights from TheTriFusion in Jaipur — guides for Indian businesses buying websites, apps, and custom software.",
  },
  "/sitemap": {
    title: "HTML Sitemap | TheTriFusion",
    description:
      "HTML sitemap of TheTriFusion pages: services in Jaipur, ecommerce solutions, India guides, and contact.",
    keywords: "TheTriFusion sitemap, IT services Jaipur pages",
  },
  "/faq": {
    title: "FAQ | Software Company in Jaipur | TheTriFusion",
    description:
      "Answers about TheTriFusion services, pricing, timelines, payments and support from our Jaipur software studio — Trifusion Infotech Pvt Ltd.",
    keywords: "FAQ, frequently asked questions, TheTriFusion help, support",
  },
  "/appointment": {
    title: "Book an Appointment | TheTriFusion",
    description:
      "Schedule a consultation with TheTriFusion to discuss your website, app, or digital project.",
    keywords: "book appointment, consultation, meeting, TheTriFusion booking",
  },
  "/discuss-project": {
    title: "Discuss Your Project | TheTriFusion",
    description:
      "Share your project idea and get expert consultation and planning from TheTriFusion.",
    keywords: "discuss project, project consultation, get quote, project planning",
  },
  "/estimate": {
    title: "AI Project Estimator | TheTriFusion",
    description:
      "Get AI-powered estimates for cost, timeline, and features for your software project.",
    keywords:
      "AI estimator, project estimator, cost estimator, timeline calculator",
  },
  "/planner": {
    title: "Visual Page Planner | TheTriFusion",
    description:
      "Plan your website structure visually and get real-time pricing for the pages you need.",
    keywords: "page planner, website planner, site structure, website builder",
  },
  "/timeline": {
    title: "Timeline Calculator | TheTriFusion",
    description:
      "Estimate project milestones and delivery timelines based on project type and complexity.",
    keywords:
      "timeline calculator, project timeline, development duration, delivery estimate",
  },
  "/editorial-policy": {
    title: "Editorial Policy | TheTriFusion",
    description:
      "How the TheTriFusion team writes, reviews, fact-checks, and corrects the blog. No paid posts. Google ads do not influence the content.",
    keywords:
      "editorial policy, TheTriFusion blog, corrections, advertising disclosure",
  },
  "/privacy": {
    title: "Privacy Policy | TheTriFusion",
    description:
      "How Trifusion Infotech Pvt Ltd (TheTriFusion) in Jaipur collects, uses and stores enquiry and website data when you contact us or use thetrifusion.in.",
    keywords: "privacy policy, TheTriFusion, data protection",
  },
  "/terms": {
    title: "Terms of Service | TheTriFusion",
    description:
      "Terms for using thetrifusion.in and hiring Trifusion Infotech Pvt Ltd (TheTriFusion) in Jaipur for software, websites, apps and digital projects.",
    keywords: "terms of service, TheTriFusion",
  },
};

export function absoluteUrl(path = "/") {
  return absoluteSiteUrl(path);
}

function robotsFor(noIndex) {
  // Keep follow:true on noindex pages so Google can still pass link equity
  // to money pages linked from tools, thank-you, and archived blogs.
  return {
    index: !noIndex,
    follow: true,
    googleBot: {
      index: !noIndex,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

/**
 * Paid / legacy paths. /white-label-development stays HTTP 200 noindex
 * for campaigns. /ecommerce-development 301s to the ecommerce solution.
 */
export const ADS_LANDING_PATHS = new Set(["/white-label-development"]);

/**
 * Former ads landings that permanently redirect to /services/* (next.config).
 * Keep out of sitemaps; do not treat as indexable static pages.
 */
export const REDIRECTED_STATIC_PATHS = new Set([
  "/web-development",
  "/android-app-development",
  "/ios-app-development",
  "/ai-development",
  "/graphic-design",
  "/ecommerce-development",
]);

/** Tool routes, thin team page, and remaining paid landings (noindex). */
export const NOINDEX_PATHS = new Set([
  "/estimate",
  "/planner",
  "/timeline",
  "/pricing/calculator",
  "/thank-you",
  "/appointment",
  "/discuss-project",
  "/team",
  ...ADS_LANDING_PATHS,
]);

export function pageMetadata(path, options = {}) {
  const page = pages[path] || pages["/"];
  const url = absoluteUrl(path === "/" ? "/" : path);
  const noIndex = Boolean(options.noIndex || NOINDEX_PATHS.has(path));

  return {
    title: {
      absolute: page.title,
    },
    description: page.description,
    ...(page.keywords ? { keywords: page.keywords } : {}),
    alternates: {
      canonical: url,
      // Ads landings stay self-canonical but must not advertise hreflang
      // alternates that point at the noindex URL.
      ...(ADS_LANDING_PATHS.has(path)
        ? {}
        : {
            languages: {
              "en-IN": url,
              "x-default": url,
            },
          }),
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: siteConfig.locale,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: robotsFor(noIndex),
  };
}

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  publishedTime,
  authors,
  keywords,
  noIndex = false,
  languages,
  locale,
}) {
  const url = absoluteUrl(path);
  // Always run through absoluteUrl so www/.com image hosts cannot leak into og:image.
  const ogImage = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE;

  return {
    title: {
      absolute: title,
    },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      // `languages: null` omits hreflang. Undefined keeps the self alternates.
      ...(languages === null
        ? {}
        : {
            languages: languages || {
              "en-IN": url,
              "x-default": url,
            },
          }),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: locale || siteConfig.locale,
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: robotsFor(noIndex),
  };
}

/** Compatibility wrappers — prefer importing from lib/schema */
export {
  organizationSchema as organizationJsonLd,
  websiteSchema as websiteJsonLd,
  articleSchema as articleJsonLd,
  faqSchema as faqPageJsonLd,
  breadcrumbSchema as breadcrumbJsonLd,
} from "lib/schema";
