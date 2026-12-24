// Portfolio Img Imports
import Recruiting from "../assets/images/Portfolio/Recruiting.png";
import Stream from "../assets/images/Portfolio/Stream.png";
import Freelance from "../assets/images/Portfolio/Freelance.png";
import Aura from "../assets/images/Portfolio/Aura.png";
import Surtido from "../assets/images/Portfolio/Surtido.png";
import ManagementApp from "../assets/images/Portfolio/ManagementApp.png";
import ShopNovaImg from "../assets/images/Portfolio/ShopNova.jpg";
import PaySwiftImg from "../assets/images/Portfolio/PaySwift.jpg";

// TeamMembers - Shared imports for testimonials and team
import CEO from "../assets/images/TeamMembers/CEO.png";
import HRD from "../assets/images/TeamMembers/HRD.jpg";
import ProjectManager from "../assets/images/TeamMembers/Project-manager.png";
import Frontend1 from "../assets/images/TeamMembers/Frontend1.png";
import Frontend2 from "../assets/images/TeamMembers/Frontend2.png";
import Backend1 from "../assets/images/TeamMembers/Backend1.png";
import Backend2 from "../assets/images/TeamMembers/Backend2.png";
import Mobile1 from "../assets/images/TeamMembers/Mobile1.jpg";
import Mobile2 from "../assets/images/TeamMembers/Mobile2.png";
import UIUX1 from "../assets/images/TeamMembers/UIUX1.png";

const liveShot = (id) => `/images/portfolio/${id}.jpg`;

/** Early homepage service cards — priority Jaipur commercial intents first. */
export const Services = [
  { title: "Custom Software", slug: "software-development" },
  { title: "Website Development", slug: "website-development" },
  { title: "Mobile App Development", slug: "mobile-app-development" },
  { title: "CRM Development", slug: "crm-erp-development" },
  { title: "UI/UX Design", slug: "ui-ux-design" },
  { title: "Digital Marketing", slug: "digital-marketing" },
];

/** Demo / template portfolio URLs should stay out of Google's index. */
const DEMO_CREDIT_HOST =
  /\.pages\.dev(?:\/|$)|vercel\.app(?:\/|$)|netlify\.app(?:\/|$)/i;

function caseStudyWordCount(project) {
  const study = project && project.caseStudy;
  const text =
    typeof study === "string"
      ? study
      : study && typeof study === "object"
        ? Object.values(study)
            .flatMap((value) => (Array.isArray(value) ? value : [value]))
            .filter((value) => typeof value === "string")
            .join(" ")
        : "";
  const plain = text
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plain ? plain.split(" ").length : 0;
}

/**
 * Index a portfolio URL only when it has a real case study (at least 300
 * words) and is not a demo template. Short cards stay live and noindex.
 */
export function portfolioKind(project) {
  const credit = String(project?.credit || "").trim();
  if (!credit) return "concept";
  if (DEMO_CREDIT_HOST.test(credit)) return "demo";
  return "live";
}

export function portfolioKindLabel(project) {
  const kind = portfolioKind(project);
  if (kind === "concept") return "Concept demo";
  if (kind === "demo") return "Concept demo";
  return "Live client site";
}

export function portfolioImageAlt(project) {
  if (!project) return "Portfolio project by TheTriFusion";
  if (project.imageAlt) return project.imageAlt;
  const kind = portfolioKind(project);
  const suffix =
    kind === "live"
      ? "live website screenshot"
      : kind === "demo"
        ? "hosted demo screenshot"
        : "concept preview";
  return `${project.title} — ${suffix} by TheTriFusion`;
}

export function isIndexablePortfolio(project) {
  if (!project) return false;
  if (caseStudyWordCount(project) < 300) return false;
  if (project.featured) return true;
  const credit = String(project.credit || "").trim();
  if (!credit) return false;
  if (DEMO_CREDIT_HOST.test(credit)) return false;
  return true;
}

export const Portfolios = [
  {
    id: "plugone-ev-charging-platform",
    title: "PlugOne",
    imageUrl: liveShot("plugone-ev-charging-platform"),
    type: "Mobile Apps",
    featured: true,
    contentUpdatedAt: "2026-11-25",
    cardDescription:
      "EV charging management software — OCPP + OCPI, live charger map, iOS + Android + web",
    relatedServiceSlug: "ev-charging-app-development",
    relatedServiceLabel: "EV charging CMS & app",
    seoTitle: "PlugOne EV Charging Platform | OCPP CSMS | India",
    seoDescription:
      "Case study: TheTriFusion built PlugOne’s EV charging platform — OCPP CSMS, driver apps and OCPI roaming in India. Live at plugone.in.",
    description:
      "PlugOne is India's unified EV charging platform. It connects EV owners to nearby charging stations in real time, with an interactive map, charging-status tracking, a smart mobility dashboard, and session management across charging networks.",
    responsibility: [
      "Mobile App Development",
      "UI/UX Design",
      "Backend Integration",
      "Maps & Real-time Tracking",
      "OCPP & OCPI Integration",
      "CMS / CSMS",
    ],
    credit: "https://plugone.in/",
    caseStudy: {
      heading: "Case study: PlugOne EV charging product",
      summary:
        "PlugOne (plugone.in) is a live TheTriFusion client — an EV charging platform with a CMS, driver apps, and open-protocol connectivity. It uses OCPP for charger-to-CMS control and OCPI for roaming, including Ecoplug, Sonic, ChargeMOD, and other networks through the ChargeIndia OCPI hub.",
      problem:
        "EV drivers need a trustworthy way to find chargers, start a session, and see status without calling a station operator. Operators need a content and session layer that can talk to charging networks using open protocols rather than a one-off vendor lock-in. The brief for PlugOne was a real product surface — not a brochure site — covering mobile clients and a web console that operators can update.",
      whatWeBuilt:
        "TheTriFusion built the PlugOne client product stack that is live at plugone.in: an interactive charger map, charging-status tracking, session management across networks, and a smart mobility dashboard. Delivery covered iOS and Android mobile clients plus web, with UI/UX for map and session flows, a CMS/CSMS operators can run, backend integration for live charger data, OCPP for direct charger connection, and OCPI for roaming and aggregation via ChargeIndia. Tested / integrated with Ecoplug, Sonic, ChargeMOD, and ChargeIndia (OCPI hub). The public site is the product home for that work; store listing download counts are not published and are not invented here.",
      deliveryNotes:
        "Work was led from the Jaipur studio with the same mobile and backend seats that ship other field products. The technical approach keeps hardware on OCPP and roaming on OCPI so the product is not trapped in a single charger vendor API. Related capability pages on this site are [EV charging CMS & app](/services/ev-charging-app-development) for CSMS-style briefs, [OCPP EV charging software](/services/ev-charging-app-development) for protocol-led builds, and [mobile app development for iOS and Android](/services/mobile-app-development) when the buyer needs a cross-platform MVP pattern without the EV protocol layer. We name PlugOne as a client case study because the live credit URL is public on this portfolio. Outcome metrics (sessions, revenue, rating averages) stay unpublished until the product owner supplies numbers we can verify.",
      forBuyers:
        "If you are comparing Jaipur mobile or custom software vendors for a map-plus-session product, PlugOne is evidence that we ship live client software with maps, real-time status, multi-surface delivery (iOS, Android, web), and both OCPP and OCPI. Ask for a written scope that lists the first-release jobs: map, auth, session start/stop, admin fields your operators will edit weekly, and which charger models must pass a protocol test. Do not expect a fake “#1 EV app” claim on this page — the case study only restates what the live product and this repo already show.",
      faqs: [
        {
          question: "What is PlugOne?",
          answer:
            "PlugOne is a live EV charging platform client of TheTriFusion. Drivers use the product to find chargers, see live status, and manage sessions; operators use a CMS. The public product home is plugone.in.",
        },
        {
          question: "Does PlugOne use both OCPP and OCPI?",
          answer:
            "Yes. OCPP connects chargers to the CMS. OCPI handles roaming and aggregation between networks. PlugOne uses both.",
        },
        {
          question: "Which chargers and networks are integrated?",
          answer:
            "Owner-confirmed integrations include Ecoplug, Sonic and ChargeMOD chargers, plus other charging networks through the ChargeIndia OCPI hub.",
        },
        {
          question: "Is PlugOne a TheTriFusion product or a client build?",
          answer:
            "PlugOne is a TheTriFusion client. This case study documents the client product stack we built; it is not a TheTriFusion-operated public charging network.",
        },
        {
          question: "Can TheTriFusion build similar EV charging CMS software for us?",
          answer:
            "Yes. Start on the EV charging management software page for modules, protocols and starting ranges, then contact or WhatsApp the Jaipur team with your charger models and sites. We describe capabilities here; we do not invent outcome metrics.",
        },
      ],
    },
  },
  {
    id: "connect-dairy-supply-chain",
    title: "Connect Dairy",
    imageUrl: liveShot("connect-dairy-supply-chain"),
    type: "Mobile Apps",
    featured: true,
    contentUpdatedAt: "2026-11-25",
    cardDescription:
      "Agri logistics web & mobile — milk/feed fleets, live tracking, role dashboards",
    relatedServiceSlug: "crm-erp-development",
    relatedServiceLabel: "Custom CRM development in Jaipur",
    seoTitle: "Connect Dairy Supply Chain | Portfolio | TheTriFusion",
    seoDescription:
      "Connect Dairy case study: agri-logistics web and mobile — milk/feed fleets, live tracking, role dashboards and P&L. Live at connectdairy.in.",
    description:
      "Connect Dairy (AtharvNarayan) is a live agri-logistics platform for dairy and feed operations: milk-truck management, feed-truck distribution, feed business workflows, live fleet tracking, role-based dashboards, and P&L variance analytics.",
    responsibility: [
      "Web & Mobile Development",
      "UI/UX Design",
      "Dashboard & Analytics",
      "Supply Chain Integration",
    ],
    credit: "https://www.connectdairy.in/",
    caseStudy: {
      heading: "Case study: Connect Dairy operations platform",
      problem:
        "Dairy and cattle-feed logistics teams juggle milk trucks, feed trucks, role-based approvals, and P&L variance across the day. Spreadsheets and chat threads break when fleets move and managers need one console. Connect Dairy needed a live operations product — web plus mobile — that treats fleet, roles, and variance as first-class workflows rather than afterthought reports.",
      whatWeBuilt:
        "TheTriFusion delivered the Connect Dairy platform live at connectdairy.in: milk-truck management, feed-truck distribution, feed business workflows, live fleet tracking, role-based dashboards, and P&L variance analytics. Delivery included web and [mobile app for fleet and operations teams](/services/mobile-app-development), UI/UX for dense ops screens, dashboard and analytics views for managers, and supply-chain style integration points the operations team runs daily. The product is agri-logistics software, not a marketing microsite.",
      deliveryNotes:
        "This is the named live reference for [custom CRM and operations software](/services/crm-erp-development) and for broader custom software on /services/software-development. Full warehouse, GST ledger, and manufacturing ERP depth is documented separately on [ERP software development for inventory, GST and multi-branch](/services/erp-software-development) so buyers do not confuse a sales or fleet CRM with a multi-branch ERP programme. Quantitative before/after metrics are not stored in this repository and are not fabricated for SEO. Screenshots beyond the portfolio card need client permission before we publish them.",
      forBuyers:
        "Jaipur and Rajasthan operators evaluating a custom CRM or ops build can open connectdairy.in, then ask us for a scoped module MVP (published CRM plans start from ₹3,00,000 on pricing). Bring your roles, the one report managers check every morning, and whether field staff need a phone companion. We will say when a boxed SaaS CRM is enough — Connect Dairy exists because the workflow did not fit a generic seat product without weekly fighting. Office visits are optional; day-to-day delivery runs on video, WhatsApp, and shared boards from Patrakar Colony, Jaipur, with the same in-house engineering seats listed on the team page.",
    },
  },
  {
    id: "atharv-narayan-dairy-logistics-website",
    title: "Atharv Narayan Dairy Solutions",
    imageUrl: liveShot("atharv-narayan-dairy-logistics-website"),
    type: "Website",
    featured: true,
    contentUpdatedAt: "2026-11-25",
    tags: [
      "dairy logistics",
      "milk transportation",
      "manpower",
      "cattle feed",
      "tenders",
      "bilingual",
      "Bhilwara",
      "Jaipur",
    ],
    imageAlt:
      "Atharv Narayan Dairy Solutions website on laptop and phone — bilingual dairy logistics site for milk transport, manpower, cattle feed, and tenders in Bhilwara and Jaipur",
    cardDescription:
      "Bilingual dairy logistics website — Bhilwara & Jaipur milk transport, manpower, cattle feed, tenders",
    relatedServiceSlug: "website-development",
    relatedServiceLabel: "Website development",
    seoTitle: "Atharv Narayan Dairy Solutions | Portfolio | TheTriFusion",
    seoDescription:
      "Atharv Narayan Dairy Solutions: bilingual English/Hindi dairy logistics website for Bhilwara and Jaipur — milk transport, manpower, cattle feed and tenders.",
    description:
      "Atharv Narayan Dairy Solutions is a live bilingual (English/Hindi) website for a dairy logistics and manpower partner in Bhilwara and Jaipur, Rajasthan. The site presents hygienic temperature-controlled milk transportation, trained dairy manpower, cattle-feed supply, and tender documentation support, with service pages, enquiry forms, and WhatsApp-ready contact. Group verticals on the live site include Manvender Singh Enterprises, Atharv Narayan Cattle Feed, and Atharv Narayan Tenders.",
    responsibility: [
      "Web Development",
      "UI/UX Design",
      "Bilingual English / Hindi",
      "Lead, enquiry & WhatsApp flows",
    ],
    credit: "https://www.atharvnarayan.in/",
    caseStudy: {
      heading: "Case study: Atharv Narayan dairy logistics website",
      problem:
        "A Rajasthan dairy logistics and manpower partner needed a public site that works in English and Hindi, explains milk transport, manpower, cattle feed, and tender support, and routes enquiries without forcing every visitor through a single generic contact form. The service area includes Bhilwara and Jaipur; TheTriFusion’s office remains Jaipur — Bhilwara is a service geography on the client site, not a claim that TheTriFusion’s HQ is in Bhilwara.",
      whatWeBuilt:
        "We shipped the bilingual marketing site live at atharvnarayan.in: service pages for temperature-controlled milk transportation, trained dairy manpower, cattle-feed supply, and tender documentation support; enquiry forms; and WhatsApp-ready contact. Group verticals visible on the live site include Manvender Singh Enterprises, Atharv Narayan Cattle Feed, and Atharv Narayan Tenders. Delivery covered web development, UI/UX, English/Hindi presentation, and lead capture flows a local operations buyer can use from a phone.",
      deliveryNotes:
        "This is the named live website reference on /services/website-development. It is distinct from Connect Dairy (connectdairy.in), which is the operations platform for fleet and P&L workflows. Buyers who need a company site should start on website development; buyers who need roles, fleets, and dashboards should open CRM development or custom software. Titles, sitemap, and Search Console setup at launch follow the published website process on this site.",
      forBuyers:
        "If you want a Jaipur website development partner for a bilingual Rajasthan service business, Atharv Narayan is evidence we can ship Hindi/English service pages with enquiry and WhatsApp paths. Published website plans start from ₹15,000 on pricing. Bring your service list, the languages you must support, and whether old URLs must redirect. We will not invent traffic or lead-volume claims for this case study. When the marketing site later needs logins, roles, or fleet tools, the same studio can continue into custom software or CRM without forcing a second agency handoff.",
    },
  },
  {
    id: "dailyconcepts-ecommerce-pos",
    title: "DailyConcepts",
    imageUrl: Recruiting,
    type: "Mobile Apps",
    featured: true,
    contentUpdatedAt: "2026-11-25",
    cardDescription:
      "Ecommerce + POS admin — checkout, inventory, online and offline Indian retail",
    relatedServiceSlug: "website-development",
    relatedServiceLabel: "Website development company in India",
    seoTitle: "DailyConcepts Ecommerce + POS | Portfolio | TheTriFusion",
    seoDescription:
      "DailyConcepts India case study: ecommerce storefront with POS-style admin for online and offline retail. Live at dailyconceptsindia.com.",
    description:
      "Daily Concepts India is an e-commerce platform offering a seamless shopping experience with an integrated Point of Sales (POS) system in the Admin Panel. It features UI/UX-focused design, efficient order management, and a smooth checkout process, making it ideal for both online and offline sales.",
    responsibility: [
      "Development",
      "UI/UX Design",
      "Admin Pannel",
      "Point of Sales App ",
    ],
    credit: "https://dailyconceptsindia.com",
    caseStudy: {
      heading: "Case study: DailyConcepts ecommerce and POS admin",
      problem:
        "Indian retail teams often need one stack for online catalogue sales and an admin that can behave like a point-of-sale counter — inventory, orders, and checkout — instead of bolting a separate till tool onto a brochure site. DailyConcepts required an ecommerce experience plus a POS-style admin panel so online and offline sales share the same operational backbone.",
      whatWeBuilt:
        "TheTriFusion built Daily Concepts India, live at dailyconceptsindia.com: a storefront shopping experience with order management and checkout, plus an integrated POS-style system in the admin panel for inventory-minded retail workflows. Delivery included development and UI/UX focused on usable admin screens, not only the public catalogue. The live credit URL is the evidence; GMV, order counts, and conversion rates are kept confidential rather than stated as public marketing numbers.",
      deliveryNotes:
        "On this site, DailyConcepts supports two buyer paths without cannibalizing URLs: website / ecommerce-minded briefs on /services/website-development and /solutions/ecommerce-website-development, and admin-workflow briefs alongside Connect Dairy on /services/crm-erp-development. Product screens for catalogue and POS admin often start with [UI/UX design company in Jaipur](/services/ui-ux-design); storefront identity work sits next to [branding and logo design in Jaipur](/services/branding). The portfolio card stays related to website development because the public storefront is the primary artifact; CRM and software pages may still cite the admin lesson in copy.",
      forBuyers:
        "Jaipur buyers comparing website or light ops vendors should treat DailyConcepts as proof we can ship catalogue + admin together. If you only need a five-page company site, start with the Basic website plan from ₹15,000. If the admin is the product, bring your SKU rules, tax invoices, and whether staff will work primarily in a browser or on a phone — we will scope ecommerce versus custom CRM honestly after discovery. Hosting and domain accounts should stay in your company’s name; we can configure them or work with accounts you already own, then hand over the repo and admin access after completion and payment. For a pure catalogue without custom POS logic, the ecommerce website development solutions page may be the cleaner brief.",
    },
  },
  {
    id: "arkis-one-crm",
    title: "Arkis One (Arkis CRM)",
    imageUrl: liveShot("arkis-one-crm"),
    type: "Website", // MUST be "Website" or "Mobile Apps": /portfolio tabs only render those two types
    featured: true,
    contentUpdatedAt: "2026-12-24",
    cardDescription:
      "AI-native sales CRM for AWS Partner teams — pipeline, inbox, AI outbound and voice",
    relatedServiceSlug: "crm-erp-development",
    relatedServiceLabel: "Custom CRM software development",
    seoTitle: "Arkis One (Arkis CRM) | AI Sales CRM | TheTriFusion",
    seoDescription:
      "Arkis CRM case study: multi-tenant, white-label sales CRM for AWS Partner teams with pipeline, inbox, AI outbound and voice. Live at arkisone.com.",
    description:
      "Arkis CRM (arkisone.com) is a live sales CRM built by Trifusion Infotech — described on its site as “the sales operating system for AWS Partner teams — CRM, outbound, and voice in one place.” It combines contacts and companies, a drag-and-drop deal pipeline with AI close scores, an omnichannel inbox for email, WhatsApp and call notes, AI outbound campaigns, analytics, and white-label reseller support.",
    responsibility: [
      "SaaS Product Development",
      "CRM Development",
      "UI/UX Design",
      "AI Outbound & Voice Workflows",
      "Multi-tenant & White-label Architecture",
    ],
    credit: "https://arkisone.com/",
    imageAlt:
      "Arkis CRM homepage on arkisone.com — sales operating system for AWS Partner teams built by Trifusion Infotech",
    tags: [
      "Arkis One",
      "Arkis CRM",
      "AI sales CRM",
      "CRM for AWS Partners",
      "AI outbound",
      "white-label CRM",
      "multi-tenant SaaS",
    ],
    caseStudy: {
      heading: "Case study: Arkis CRM, the sales operating system for AWS Partner teams",
      problem:
        "The Arkis About page describes the problem directly: partner sellers live in too many tools — a CRM here, a sequencer there, a dialer somewhere else — and the story of the deal gets lost between them. The brief was a modern outbound CRM that keeps sourcing, campaigns, inbox, voice and pipeline on one record, feels calm rather than cluttered, and can be sold by resellers under their own brand.",
      whatWeBuilt:
        "Trifusion Infotech built Arkis CRM, live at arkisone.com, and the About page states that Arkis is built by Trifusion Infotech. The public product pages show the modules: contacts and companies with firmographics, enrichment cards and lifecycle status; a drag-and-drop deal pipeline with AI close scores and activity history tied to contacts and companies; an omnichannel inbox that keeps email, WhatsApp and call notes on one shared timeline, with AI draft replies you can edit before sending and intent tags on inbound messages; AI outbound; analytics covering campaign pulse, win rates and pipeline health; and white-label support for reseller domains, branding and sub-tenant billing. The AI outbound loop runs in six steps shown on the site — source verified contacts with firmographics, run multi-touch campaigns, triage replies as hot, warm, out-of-office or not interested, queue hot leads for an AI voice agent that returns transcripts and a live hand-off, nurture warm leads, and move qualified opportunities into the pipeline. The platform is multi-tenant by design, with roles, subscriptions and reseller sub-tenants, and a Super Admin console for platform control.",
      deliveryNotes:
        "Arkis is delivered as a self-serve SaaS product: visitors can create a workspace from the public site, and plans are billed in INR with online payments collected by Razorpay. The published plans are Starter, Pro, Enterprise (custom, with a self-hosted option and SSO / advanced security) and White-Label (custom domain and branding, revenue share billing, PWA rebrand), with a 14-day trial. The public site runs on Next.js behind nginx. On this website, Arkis is the named live reference for sales-CRM and SaaS product work alongside Connect Dairy and DailyConcepts on [custom CRM software development in Jaipur](/services/crm-erp-development). No customer counts, revenue, conversion or usage figures are published on arkisone.com, and none are stated here.",
      forBuyers:
        "If you are comparing CRM development partners for a sales pipeline, lead inbox or outbound product, open arkisone.com and look at the product, AI outbound, pricing and white-label pages yourself. Arkis shows that TheTriFusion (Trifusion Infotech, Jaipur) can design and ship a multi-tenant SaaS CRM with subscriptions, an omnichannel inbox, AI outbound and voice qualification, and reseller white-label support. Bring your sales stages, the channels your team uses (email, WhatsApp, calls), and whether you need separate workspaces for different teams or resellers. Published custom CRM plans start from ₹3,00,000 on our pricing page; we will scope honestly after discovery and will not quote outcome metrics for Arkis that have not been published.",
    },
  },
  {
    id: "meditative-yoga-platform",
    title: "Meditative",
    imageUrl: liveShot("meditative-yoga-platform"),
    type: "Website",
    cardDescription: "Yoga/wellness marketing site — class pages, mobile-first layout",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://yoga-80f.pages.dev/",
  },
  {
    id: "pet-sitting-services-website",
    title: "Pet Sitting",
    imageUrl: liveShot("pet-sitting-services-website"),
    type: "Website",
    cardDescription: "Pet care services website — bookings, service pages, mobile layout",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://petcare-c3n.pages.dev/services",
  },
  {
    id: "podcast-landing-page",
    title: "Podcast.",
    imageUrl: liveShot("podcast-landing-page"),
    type: "Website",
    cardDescription: "Podcast landing page — episode list, brand site, responsive web",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://podcast-ctw.pages.dev/",
  },
  {
    id: "resto-restaurant-website",
    title: "Resto",
    imageUrl: liveShot("resto-restaurant-website"),
    type: "Website",
    cardDescription: "Restaurant website — menu, reservation CTA, mobile-first design",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://resto-4tn.pages.dev/",
  },
  {
    id: "alime-photography-website",
    title: "Alime",
    imageUrl: liveShot("alime-photography-website"),
    type: "Website",
    cardDescription: "Photography portfolio site — gallery, booking inquiry, visual CMS",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://alimephotographer.pages.dev/",
  },
  {
    id: "applab-mobile-app",
    title: "AppLab",
    imageUrl: liveShot("applab-mobile-app"),
    type: "Mobile Apps",
    cardDescription: "App marketing site + product UI — iOS/Android showcase pages",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://app-lab.pages.dev/",
  },
  {
    id: "dentista-dental-clinic",
    title: "Dentista",
    imageUrl: liveShot("dentista-dental-clinic"),
    type: "Website",
    cardDescription: "Dental clinic website — services, appointment lead form, local SEO",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://dentista-dental-clinic.vercel.app/",
  },
  {
    id: "travelix-travel-booking-website",
    title: "Travelix",
    imageUrl: liveShot("travelix-travel-booking-website"),
    type: "Website",
    cardDescription: "Travel booking website — packages, inquiry flow, destination pages",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://travelix-neon.vercel.app/",
  },
  {
    id: "dentacare-dental-clinic",
    title: "DentaCare",
    imageUrl: liveShot("dentacare-dental-clinic"),
    type: "Website",
    cardDescription: "Dental clinic web app — treatments, contact, mobile-friendly site",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://dente-ua67.vercel.app/",
  },
  {
    id: "macro-photography-website",
    title: "Macro",
    imageUrl: liveShot("macro-photography-website"),
    type: "Website",
    cardDescription: "Photography studio site — portfolio grid, visual storytelling pages",
    responsibility: ["Web Development", "UI/UX Design"],
    credit: "https://photography-dwap.vercel.app/",
  },
  {
    id: "shopnova-ecommerce-platform",
    title: "ShopNova",
    imageUrl: ShopNovaImg,
    type: "Website",
    cardDescription:
      "Ecommerce web app — filters, wishlist, multi-step checkout (demo storefront)",
    description:
      "ShopNova is a premium full-featured e-commerce website with a luxury fashion focus. It includes a product grid with smart filters, hero banners, wishlist, multi-step checkout, cart management, and a fully responsive mobile experience. Built for high-conversion retail businesses.",
    responsibility: [
      "Web Development",
      "UI/UX Design",
      "E-commerce Integration",
      "Payment Gateway",
    ],
    credit: "",
  },
  {
    id: "payswift-fintech-payment-gateway",
    title: "PaySwift",
    imageUrl: PaySwiftImg,
    type: "Website",
    cardDescription:
      "Fintech payment UI — analytics, webhooks, checkout widget (demo, not a live bank)",
    relatedServiceSlug: "fintech-app-development",
    description:
      "PaySwift is a robust fintech payment gateway platform offering real-time transaction analytics, multi-currency support, API integration panel, settlement reports, webhook management, and a secure embeddable checkout widget. Designed for high-volume payment processing businesses.",
    responsibility: [
      "Web Development",
      "UI/UX Design",
      "Fintech API Integration",
      "Payment Gateway",
      "Security & Compliance",
    ],
    credit: "",
  },
  {
    id: "fittrack-ios-android-fitness-app",
    title: "FitTrack",
    imageUrl: Stream,
    type: "Mobile Apps",
    cardDescription:
      "iOS + Android fitness app — steps, heart rate, workout library (demo)",
    description:
      "FitTrack is a cross-platform iOS & Android fitness tracking app featuring calorie burn ring charts, step counter, heart rate monitoring, weekly progress analytics, workout category library, and streak tracker. It connects to wearables and syncs health data in real time.",
    responsibility: [
      "iOS & Android Development",
      "UI/UX Design",
      "Wearable Integration",
      "Health Data Analytics",
    ],
    credit: "",
  },
  {
    id: "dataforge-dsa-visualizer",
    title: "DataForge",
    imageUrl: Aura,
    type: "Website",
    cardDescription:
      "EdTech web app — DSA visualizer, code editor, complexity notes (demo)",
    description:
      "DataForge is an interactive DSA (Data Structures & Algorithms) learning and visualization platform. It provides animated algorithm visualizations for sorting, graph traversal, trees, and dynamic programming. Includes coding challenges, complexity analysis, and a built-in code editor.",
    responsibility: [
      "Web Development",
      "UI/UX Design",
      "Algorithm Visualization",
      "Interactive Code Editor",
    ],
    credit: "",
  },
  {
    id: "realnest-real-estate-app",
    title: "RealNest",
    imageUrl: Recruiting,
    type: "Mobile Apps",
    cardDescription:
      "Real estate iOS + Android app — map search, EMI, agent chat (demo)",
    description:
      "RealNest is a smart real estate property listing mobile app for iOS & Android. It features map-based property search, advanced filters (price, BHK, locality), virtual tour integration, EMI calculator, agent connect chat, and saved property wishlist — built to simplify home buying and renting.",
    responsibility: [
      "iOS & Android Development",
      "UI/UX Design",
      "Maps & Location Services",
      "Virtual Tour Integration",
    ],
    credit: "",
  },
  {
    id: "eduspark-edtech-learning-platform",
    title: "EduSpark",
    imageUrl: Surtido,
    type: "Website",
    cardDescription:
      "EdTech LMS website — live classes, quizzes, certificates (demo)",
    description:
      "EduSpark is a modern EdTech learning management platform offering live classes, recorded video courses, quizzes, progress tracking, certification, and mentor-student interaction. Designed with engaging UI for students across K-12, competitive exams, and professional upskilling.",
    responsibility: [
      "Web Development",
      "UI/UX Design",
      "LMS Integration",
      "Video Streaming",
      "Gamification",
    ],
    credit: "",
  },
  {
    id: "cryptovault-crypto-tracker-app",
    title: "CryptoVault",
    imageUrl: ManagementApp,
    type: "Mobile Apps",
    cardDescription:
      "Crypto tracker iOS + Android — prices, P&L, alerts (demo, not a live exchange)",
    description:
      "CryptoVault is a sleek iOS & Android crypto portfolio tracker and wallet app. It displays live coin prices, portfolio P&L charts, market cap rankings, news feed, price alerts, and multi-wallet management — all in a dark-themed, data-rich UI optimized for crypto enthusiasts and traders.",
    responsibility: [
      "iOS & Android Development",
      "UI/UX Design",
      "Crypto API Integration",
      "Real-time Data Streaming",
    ],
    credit: "",
  },
  {
    id: "medconnect-telemedicine-app",
    title: "MedConnect",
    imageUrl: Freelance,
    type: "Mobile Apps",
    cardDescription:
      "Telemedicine iOS + Android — video consult, e-prescription (demo)",
    description:
      "MedConnect is a comprehensive telemedicine and healthcare mobile app for iOS & Android. It features online doctor consultations via video call, appointment booking, e-prescription, medical records management, lab report uploads, and a health vitals tracker — making quality healthcare accessible from anywhere.",
    responsibility: [
      "iOS & Android Development",
      "UI/UX Design",
      "Video Call Integration",
      "Healthcare API & HIPAA Compliance",
    ],
    credit: "",
  },
  {
    id: "clouddesk-saas-project-management",
    title: "CloudDesk",
    imageUrl: Stream,
    type: "Website",
    cardDescription:
      "SaaS project web app — Kanban, sprints, time tracking (demo)",
    description:
      "CloudDesk is a powerful SaaS project management and team collaboration platform. It offers Kanban boards, sprint planning, time tracking, Gantt charts, file sharing, in-app chat, role-based permissions, and integrations with GitHub and Slack — built for modern agile development teams.",
    responsibility: [
      "Web Development",
      "UI/UX Design",
      "SaaS Architecture",
      "Third-party Integrations",
    ],
    credit: "",
  },
  {
    id: "foodrush-food-delivery-app",
    title: "FoodRush",
    imageUrl: Aura,
    type: "Mobile Apps",
    cardDescription:
      "Food delivery iOS + Android — live map tracking, payments (demo)",
    description:
      "FoodRush is a feature-rich food delivery app for iOS & Android connecting users with local restaurants. It includes real-time order tracking on map, restaurant discovery with filters, smart recommendations, live order status, multi-address management, and an integrated loyalty rewards program.",
    responsibility: [
      "iOS & Android Development",
      "UI/UX Design",
      "Real-time GPS Tracking",
      "Payment Gateway Integration",
    ],
    credit: "",
  },
];

export const Advantages = [
  [
    {
      title: "Written scope before build",
      description:
        "Every engagement starts with a written scope and estimate before we write code — not a vague verbal promise.",
      imageUrl: "/images/advantages/Communicative.png",
    },
    {
      title: "You own the code",
      description:
        "After completion and payment, you own the source code repository. Hosting and store accounts stay in your company's name.",
      imageUrl: "/images/advantages/Management.png",
    },
  ],
  [
    {
      title: "Jaipur office, real hours",
      description:
        "Studio at 5th Floor, Amoro Building, Patrakar Colony, Jaipur 302020. Monday to Saturday, 10:00 AM to 7:00 PM IST.",
      imageUrl: "/images/advantages/Collaborative.png",
    },
    {
      title: "Named live projects",
      description:
        "Open these portfolio pages — live URLs you can verify yourself:",
      imageUrl: "/images/advantages/Favorite.png",
      links: [
        { href: "/portfolio/plugone-ev-charging-platform", label: "PlugOne" },
        { href: "/portfolio/connect-dairy-supply-chain", label: "Connect Dairy" },
        {
          href: "/portfolio/dailyconcepts-ecommerce-pos",
          label: "DailyConcepts",
        },
        {
          href: "/portfolio/atharv-narayan-dairy-logistics-website",
          label: "Atharv Narayan",
        },
      ],
    },
  ],
];
export const Testimonials = [
  {
    id: 1,
    name: "PlugOne",
    company: "Case: EV charging platform",
    testimoni:
      "Built a production EV charging product with station maps, session tracking, and an operator dashboard — live at plugone.in so you can verify the stack yourself.",
    imageUrl: liveShot("plugone-ev-charging-platform"),
    url: "https://plugone.in/",
    linkLabel: "Open live case → plugone.in",
  },
  {
    id: 2,
    name: "Connect Dairy",
    company: "Case: dairy & feed logistics",
    testimoni:
      "Shipped agri-logistics for milk trucks, feed distribution, and ops dashboards — public URL at connectdairy.in, not a mockup slide.",
    imageUrl: liveShot("connect-dairy-supply-chain"),
    url: "https://www.connectdairy.in/",
    linkLabel: "Open live case → connectdairy.in",
  },
  {
    id: 3,
    name: "DailyConcepts",
    company: "Case: ecommerce + admin",
    testimoni:
      "Catalog, checkout, and POS-style order handling in production — open dailyconceptsindia.com to check the storefront and flows.",
    imageUrl: Recruiting,
    url: "https://dailyconceptsindia.com",
    linkLabel: "Open live case → dailyconceptsindia.com",
  },
  {
    id: 4,
    name: "Atharv Narayan Dairy Solutions",
    company: "Case: dairy logistics website",
    testimoni:
      "Bilingual lead-gen site for dairy logistics and manpower across Bhilwara and Jaipur — milk transport, trained staff, cattle feed, tenders, and enquiry forms live at atharvnarayan.in.",
    imageUrl: liveShot("atharv-narayan-dairy-logistics-website"),
    url: "https://www.atharvnarayan.in/",
    linkLabel: "Open live case → atharvnarayan.in",
  },
  {
    id: 5,
    name: "Meditative",
    company: "Concept demo: yoga platform",
    testimoni:
      "Public yoga-platform concept demo (design + front-end) hosted for review — open the URL to inspect layout and interactions; this is not a client case study or star rating.",
    imageUrl: liveShot("meditative-yoga-platform"),
    url: "https://yoga-80f.pages.dev/",
    linkLabel: "Open concept demo → yoga-80f.pages.dev",
  },
];

export const TeamMembers = [
  {
    name: "Amardeep",
    position: "CEO",
    imageUrl: CEO,
  },
  {
    name: "Hari",
    position: "HRD",
    imageUrl: HRD,
  },

  {
    name: "Manvender",
    position: "Project Manager",
    imageUrl: ProjectManager,
  },
  {
    name: "Rahul",
    position: "Front-end Developer",
    imageUrl: Frontend1,
  },
  {
    name: "Subhash",
    position: "Front-end Developer",
    imageUrl: Frontend2,
  },
  {
    name: "Anjali",
    position: "Back-end Developer",
    imageUrl: Backend1,
  },
  {
    name: "Ajay",
    position: "Back-end Developer",
    imageUrl: Backend2,
  },
  {
    name: "Ashutosh",
    position: "Mobile Developer",
    imageUrl: Mobile1,
  },
  {
    name: "Karan",
    position: "Mobile Developer",
    imageUrl: Mobile2,
  },

  {
    name: "Aradhana",
    position: "UI/UX Designer",
    imageUrl: UIUX1,
  },
];
