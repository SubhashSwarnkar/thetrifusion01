import {
  NAP,
  UPDATED,
  PRICES,
  officeFaq,
  gstFaq,
  siblingCitySlugs,
} from "./_shared";

const PARENT = "/services/digital-marketing";
const PRICE = PRICES.digitalMarketing;

export const digitalMarketingCityLandings = [
  {
    slug: "digital-marketing-company-jaipur",
    serviceAreaCity: "Jaipur",
    serviceAreaRegion: "Rajasthan",
    title: "Digital Marketing Company in Jaipur | From ₹15,000",
    h1: "Digital Marketing Company in Jaipur",
    navLabel: "Jaipur digital marketing (HQ)",
    metaDescription:
      "Digital marketing company in Jaipur: local SEO, Google Ads and Meta Ads from ₹15,000. Ad spend separate. Studio at Patrakar Colony. No ranking guarantee.",
    primaryKeyword: "digital marketing company jaipur",
    secondaryKeywords: [
      "digital marketing company in Jaipur",
      "SEO company Jaipur",
      "Google Ads agency Jaipur",
      "Meta Ads Jaipur jewellers",
      "local SEO Patrakar Colony",
      "performance marketing Rajasthan",
    ],
    outcomeLine:
      "A Jaipur jeweller, hotel or exporter gets SEO and ads on the site they already have — monthly reports, ad spend in their own accounts, no invented first-page promise.",
    intro: `TheTriFusion is a digital marketing company in Jaipur running SEO, Google Business Profile help, Google Ads and Meta Ads from ${NAP}. Published plans start at ${PRICE.basic}. Ad spend is billed to your Ads or Meta account, not included in the fee. We do not guarantee rankings. This page is the Jaipur service area; the parent [digital marketing](${PARENT}) page is the India capability write-up.`,
    sections: [
      {
        title: "Local SEO for a real Jaipur NAP",
        body: `Hotels, clinics and shops need the same name, address and phone on the site, the GST invoice and Google Business Profile. Typical Jaipur work: category cleanup, photo guidance, and on-page titles that match how a C-Scheme or Sitapura buyer searches. We will not create a second GBP for TheTriFusion at your shop. Rankings still depend on reviews and how crowded the query is.`,
      },
      {
        title: "Ads and email for jewellery, hotels and exporters",
        body: `Google Ads for “jewellery showroom C-Scheme” is a different campaign from a Sitapura exporter looking for dealers. Meta Ads need creatives that match the live site. Email campaigns belong in your own ESP account — see the [Mailchimp / email marketing plan for India](/blog/mailchimp-sale-email-marketing-plan-india) for a practical sequence. Graphic design is a sibling service when you need the creative pack.`,
      },
      {
        title: "Published INR plans and delivery from Patrakar Colony",
        body: `Basic ${PRICE.basic}, Standard ${PRICE.standard}, Premium ${PRICE.premium}. Ad spend is extra. We do not invent ROAS. Kickoff can be at ${NAP} or on video. Monthly written reports track the metric named in the scope — leads, qualified enquiries, or revenue only if you share access.`,
      },
      {
        title: "The site has to be eligible first",
        body: `If the page cannot rank as a normal blue link, ads waste money. Fix titles and sitemap on [website development in Jaipur](/solutions/website-development-company-jaipur) or the parent [website development](/services/website-development) page, then market it.`,
      },
      {
        title: "When to use this page vs the India digital marketing page",
        body: `Use this page for Jaipur-local SEO and ads briefs. Use [digital marketing](${PARENT}) for the India-wide service write-up, pricing tables and choosing criteria. Same studio at Patrakar Colony; different search intent.`,
      },
    ],
    faqs: [
      officeFaq("Jaipur"),
      {
        question: "Do you guarantee first-page rankings in Jaipur?",
        answer:
          "No. We can fix the site, the listing and the campaigns. Google decides the rest.",
      },
      {
        question: "How much does digital marketing cost in Jaipur?",
        answer: `Published plans start at ${PRICE.basic}, then ${PRICE.standard} and ${PRICE.premium}. Ad spend is separate and billed to your accounts.`,
      },
      {
        question: "Will ads run from TheTriFusion’s account?",
        answer:
          "No. Campaigns sit in your Google Ads and Meta accounts. We ask for access.",
      },
      {
        question: "Can we meet at your Jaipur office?",
        answer: `Yes. The studio is at ${NAP}, Monday to Saturday, 10:00 AM to 7:00 PM IST. Discovery can also be video if you cannot leave the shop.`,
      },
      gstFaq("Jaipur"),
    ],
    deliverables: [
      "On-page and local SEO as scoped",
      "Google Ads / Meta Ads in your accounts",
      "Monthly written report",
      "Landing-page CRO notes",
      "GST invoice from Jaipur",
    ],
    processSteps: [
      {
        title: "Site and account review",
        description:
          "Search Console, live URLs, and Ads/Meta access. Visit Patrakar Colony or meet on video.",
      },
      {
        title: "Written 90-day plan",
        description:
          "Channels, metric, and fee from the published plans. Ad spend stays on your accounts.",
      },
      {
        title: "Build and launch",
        description:
          "On-page fixes, listing hygiene, and first campaigns against the scoped metric.",
      },
      {
        title: "Monthly report",
        description:
          "Written summary of what moved, what did not, and what to keep or kill.",
      },
    ],
    audiences: [
      "Jaipur jewellers and hotels",
      "Sitapura exporters",
      "Clinics and coaching",
      "SMEs with a live site",
    ],
    timelineRange:
      "SEO is ongoing. A first Ads sprint is often a month after the site is crawlable.",
    whatsappMessage:
      "Hi TriFusion, I want Jaipur SEO or ads scoped at your studio.",
    relatedServiceSlugs: [
      "digital-marketing",
      "website-development",
      "graphic-design",
      "branding",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "digitalMarketing",
      "digital-marketing-company-jaipur"
    ),
    headings: { relatedLinks: "Related reading" },
    relatedLinks: [
      { href: PARENT, label: "Digital marketing company in India (parent page)" },
      {
        href: "/solutions/website-development-company-jaipur",
        label: "Website development company in Jaipur",
      },
      {
        href: "/blog/mailchimp-sale-email-marketing-plan-india",
        label: "Mailchimp / email marketing plan for India",
      },
      {
        href: "/blog/rcs-business-messaging-india-whatsapp-sms-2026",
        label: "RCS vs WhatsApp vs SMS for Indian businesses",
      },
    ],
    cta: "Get a scoped Jaipur marketing estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "digital-marketing-company-delhi",
    serviceAreaCity: "Delhi",
    serviceAreaRegion: "Delhi",
    title: "Digital Marketing Company in Delhi NCR | From Jaipur, ₹15,000",
    h1: "Digital Marketing for Delhi NCR — From Our Jaipur Office",
    navLabel: "Delhi NCR marketing (from Jaipur)",
    metaDescription:
      "SEO and Google Ads for Delhi, Gurgaon and Noida firms from TheTriFusion in Jaipur. Plans from ₹15,000. Ad spend separate. No Delhi office.",
    primaryKeyword: "digital marketing company in Delhi",
    secondaryKeywords: [
      "SEO company Delhi NCR from Jaipur",
      "Google Ads Gurgaon",
      "B2B SEO Noida",
      "Meta Ads Delhi",
      "performance marketing NCR",
    ],
    outcomeLine:
      "An NCR B2B or D2C team gets SEO and ads from Jaipur — IST reports, your own ad accounts, no invented Connaught Place agency.",
    intro: `Delhi NCR marketing briefs are B2B SEO for Gurgaon services firms, Google Ads for Noida manufacturers, and local SEO only when you have a real NCR address. TheTriFusion has no Delhi office. Delivery from ${NAP}. Plans from ${PRICE.basic}.`,
    sections: [
      {
        title: "B2B search in NCR, not tourism keywords",
        body: `Vendors selling into Gurgaon, Noida and Okhla procurement need capability pages, a GST footer and a live URL Google can snippet before we spend on “best company Delhi” ads. Tourism and “agency in Connaught Place” keywords do not help a manufacturer get a PO. Local SEO and Google Business Profile work only if you actually sit in NCR — that pin stays yours. We will not open a TheTriFusion Delhi listing. IndiaMART or Justdial management is not a packaged product; if a listing is in the written scope, we say so. Published plans start at ${PRICE.basic}; ad spend is extra and sits in your Google/Meta accounts. No ranking or pipeline guarantee.`,
      },
      {
        title: "GBP only if you sit in NCR",
        body: `If the factory is in Noida, the profile is yours. We will not open a TheTriFusion Delhi pin.`,
      },
      {
        title: "INR plans",
        body: `From ${PRICE.basic}. Ad spend extra. No ranking guarantee.`,
      },
      {
        title: "Parent page",
        body: `Process and FAQs: digital marketing.`,
      },
      {
        title: "Related city pages",
        body: `Jaipur HQ, Mumbai, Bangalore and Jodhpur have their own marketing city pages so this copy stays about NCR B2B.`,
      },
    ],
    faqs: [
      officeFaq("Delhi"),
      {
        question: "Can you run Google Ads for a Gurgaon SaaS?",
        answer:
          "Yes, in your account, after the site is eligible. We do not invent a pipeline number.",
      },
      {
        question: "Do you do IndiaMART or Justdial management?",
        answer:
          "Not as a packaged product. If a listing is in the written scope, we say so.",
      },
      {
        question: "How much does digital marketing cost in Delhi NCR?",
        answer: `Published plans start at ${PRICE.basic}. The PIN does not add a surcharge.`,
      },
      gstFaq("Delhi"),
    ],
    deliverables: [
      "B2B or local SEO as scoped",
      "Ads in your accounts",
      "Monthly report",
      "IST communication",
      "GST invoice from Jaipur",
    ],
    audiences: [
      "Gurgaon services firms",
      "Noida manufacturers",
      "NCR D2C brands",
      "GSTN-facing vendors with a live site",
    ],
    timelineRange:
      "A first month of Ads can start after the site is crawlable. SEO is ongoing.",
    whatsappMessage:
      "Hi TriFusion, I want Delhi NCR SEO or ads from your Jaipur team.",
    relatedServiceSlugs: [
      "digital-marketing",
      "website-development",
      "software-development",
      "graphic-design",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "digitalMarketing",
      "digital-marketing-company-delhi"
    ),
    relatedLinks: [
      { href: PARENT, label: "Digital marketing company in India (parent page)" },
    ],
    cta: "Get a scoped Delhi NCR marketing estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "digital-marketing-company-mumbai",
    serviceAreaCity: "Mumbai",
    serviceAreaRegion: "Maharashtra",
    title: "Digital Marketing Company in Mumbai | From Jaipur, ₹15,000",
    h1: "Digital Marketing for Mumbai — From Our Jaipur Office",
    navLabel: "Mumbai marketing (from Jaipur)",
    metaDescription:
      "SEO, Google Ads and Meta Ads for Mumbai D2C and services firms from TheTriFusion in Jaipur. From ₹15,000. No Mumbai office.",
    primaryKeyword: "digital marketing company in Mumbai",
    secondaryKeywords: [
      "SEO company Mumbai from Jaipur",
      "Meta Ads D2C Mumbai",
      "Google Ads Maharashtra",
      "performance marketing Bandra",
      "ecommerce ads Mumbai",
    ],
    outcomeLine:
      "A Mumbai D2C or services firm gets ads and SEO from Jaipur — creatives that match the live store, spend in your accounts, no fake Bandra agency.",
    intro: `Mumbai marketing briefs are Meta and Google Ads for D2C drops, SEO for services firms, and landing-page CRO. TheTriFusion has no Mumbai office. Delivery from ${NAP}. Plans from ${PRICE.basic}.`,
    sections: [
      {
        title: "Festive D2C without a fake ROAS",
        body: `We will not print a Diwali multiplier or a Bandra-agency ROAS. Campaigns sit in your Meta and Google accounts. Creatives should match the live SKUs and size chart on the store that actually checks out — see ecommerce website development in Mumbai. Fashion, beauty and food labels only advertise what they can ship; we will not run a drop onto a 404. Local SEO is only for a shop or studio with a real Mumbai address. TheTriFusion is not listed in Andheri. Published plans start at ${PRICE.basic}; spend is extra. Slow or unindexed stores waste that spend — fix the website first.`,
      },
      {
        title: "INR plans",
        body: `From ${PRICE.basic}. Ad spend extra.`,
      },
      {
        title: "Local SEO only with a real Mumbai address",
        body: `Your shop or studio keeps the GBP. We do not list TheTriFusion in Andheri.`,
      },
      {
        title: "Parent page",
        body: `digital marketing.`,
      },
      {
        title: "Site first",
        body: `Slow or unindexed stores waste spend. Fix the website, then advertise.`,
      },
    ],
    faqs: [
      officeFaq("Mumbai"),
      {
        question: "Can you run Meta Ads for a Mumbai fashion drop?",
        answer:
          "Yes, in your account, with creatives that match the live SKUs. We do not invent a sell-out.",
      },
      {
        question: "Do you guarantee ROAS?",
        answer: "No.",
      },
      {
        question: "How much does digital marketing cost in Mumbai?",
        answer: `Published plans start at ${PRICE.basic}. Spend is extra.`,
      },
      gstFaq("Mumbai"),
    ],
    deliverables: [
      "SEO and/or Ads as scoped",
      "Creatives notes or graphic-design sibling",
      "Monthly report",
      "Your ad accounts",
      "GST invoice from Jaipur",
    ],
    audiences: [
      "Mumbai D2C",
      "Services firms",
      "Fashion and beauty labels",
      "Stores that already check out",
    ],
    timelineRange:
      "Ads can start in the first month after the store is eligible. SEO is ongoing.",
    whatsappMessage:
      "Hi TriFusion, I want Mumbai SEO or ads from your Jaipur team.",
    relatedServiceSlugs: [
      "digital-marketing",
      "website-development",
      "branding",
      "graphic-design",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "digitalMarketing",
      "digital-marketing-company-mumbai"
    ),
    relatedLinks: [
      { href: PARENT, label: "Digital marketing company in India (parent page)" },
    ],
    cta: "Get a scoped Mumbai marketing estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "digital-marketing-company-bangalore",
    serviceAreaCity: "Bengaluru",
    serviceAreaRegion: "Karnataka",
    title: "Digital Marketing Company in Bangalore | From Jaipur, ₹15,000",
    h1: "Digital Marketing for Bangalore — From Our Jaipur Office",
    navLabel: "Bangalore marketing (from Jaipur)",
    metaDescription:
      "SEO and Google Ads for Bangalore SaaS and SME sites from TheTriFusion in Jaipur. From ₹15,000. No Bengaluru office.",
    primaryKeyword: "digital marketing company in Bangalore",
    secondaryKeywords: [
      "SaaS SEO Bangalore from Jaipur",
      "Google Ads Whitefield",
      "content SEO Koramangala",
      "B2B marketing Karnataka",
      "performance marketing Bengaluru",
    ],
    outcomeLine:
      "A Bangalore SaaS or SME gets technical SEO and search ads from Jaipur — IST overlap, INR, no fake Koramangala growth team.",
    intro: `Bangalore marketing briefs are product SEO, Google Ads for trials, and content that matches the docs. TheTriFusion has no Bangalore office. Delivery from ${NAP}. Plans from ${PRICE.basic}.`,
    sections: [
      {
        title: "SEO for a product site, not a brochure",
        body: `Bangalore SaaS and SME sites need titles, internals and docs URLs that Google can snippet — not a five-page brochure that says “best IT company Whitefield”. We will not sell “AI Overviews hacks”; the AI Overviews website guide on this site is the honest version. Search ads go onto a live trial or pricing URL, not a Notion page. LinkedIn Ads only when they are in the written scope; published plans are SEO, Google Ads and Meta. GBP only if you have a real Karnataka address. Published plans start at ${PRICE.basic}; ad spend extra; no ranking or signup-rate guarantee. IST overlap from Jaipur is the delivery model, not a Koramangala growth pod we do not have.`,
      },
      {
        title: "Ads onto a trial, not a Notion page",
        body: `If the pricing page 404s, we will not spend. Website first.`,
      },
      {
        title: "INR plans",
        body: `From ${PRICE.basic}. Ad spend extra. No ranking guarantee.`,
      },
      {
        title: "Parent page",
        body: `digital marketing.`,
      },
      {
        title: "GBP",
        body: `Only if you have a real Karnataka address. Not a TheTriFusion pin.`,
      },
    ],
    faqs: [
      officeFaq("Bangalore"),
      {
        question: "Do you do product-led SEO for SaaS?",
        answer:
          "We do technical SEO and content against queries you approve. We do not invent a signup rate.",
      },
      {
        question: "Can you run LinkedIn Ads?",
        answer:
          "When it is in the written scope. Published plans are SEO, Google Ads and Meta.",
      },
      {
        question: "How much does digital marketing cost in Bangalore?",
        answer: `Published plans start at ${PRICE.basic}.`,
      },
      gstFaq("Bangalore"),
    ],
    deliverables: [
      "Technical and content SEO as scoped",
      "Search ads in your account",
      "Monthly report",
      "IST communication",
      "GST invoice from Jaipur",
    ],
    audiences: [
      "Bangalore SaaS",
      "SME sites",
      "Product companies with a live URL",
      "Karnataka firms who want INR retainers",
    ],
    timelineRange:
      "SEO is ongoing. A first Ads month can start after the product URL is crawlable.",
    whatsappMessage:
      "Hi TriFusion, I want Bangalore SEO or ads from your Jaipur team.",
    relatedServiceSlugs: [
      "digital-marketing",
      "website-development",
      "software-development",
      "ai-development",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "digitalMarketing",
      "digital-marketing-company-bangalore"
    ),
    relatedLinks: [
      { href: PARENT, label: "Digital marketing company in India (parent page)" },
    ],
    cta: "Get a scoped Bangalore marketing estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "digital-marketing-company-jodhpur",
    serviceAreaCity: "Jodhpur",
    serviceAreaRegion: "Rajasthan",
    title: "Digital Marketing Company in Jodhpur | From Jaipur, ₹15,000",
    h1: "Digital Marketing for Jodhpur — From Our Jaipur Office",
    navLabel: "Jodhpur marketing (from Jaipur)",
    metaDescription:
      "SEO and Google Ads for Jodhpur hotels, handicraft exporters and solar firms from TheTriFusion in Jaipur. From ₹15,000. No Jodhpur office.",
    primaryKeyword: "digital marketing company in Jodhpur",
    secondaryKeywords: [
      "hotel SEO Jodhpur",
      "handicraft Google Ads Jodhpur",
      "local SEO Jodhpur from Jaipur",
      "tourism marketing Rajasthan",
      "exporter SEO Jodhpur",
    ],
    outcomeLine:
      "A Jodhpur hotel or handicraft exporter gets local SEO and ads from Jaipur — on their real address, not a fake Sojati Gate agency pin.",
    intro: `Jodhpur marketing briefs are hotel local SEO, handicraft export search ads, and Google Business Profile work for a real property. TheTriFusion has no Jodhpur office. Delivery from ${NAP}. Plans from ${PRICE.basic}.`,
    sections: [
      {
        title: "Hotels: photos of that haveli",
        body: `GBP photos should be that Jodhpur property — the courtyard, the room, the real NAP — not a competitor rooftop. Booking ads only if the site can take the enquiry or a WhatsApp that reaches the duty desk. Handicraft and furniture exporters need SKU language (wood, metal, size, crate) rather than “best hotel Jodhpur”. Solar EPCs around the city need capability pages a procurement team can open, not tourism keywords. We can guide GBP posts in your Google account; the profile stays at your address. TheTriFusion has no Sojati Gate pin. Published plans start at ${PRICE.basic}; ad spend extra. Udaipur hotels and Bhilwara mills have their own website city pages so this copy stays about Jodhpur stays and export.`,
      },
      {
        title: "Exporters: product queries, not “best hotel Jodhpur”",
        body: `Furniture and metalware search is SKU language. Tourism keywords do not sell a crate.`,
      },
      {
        title: "INR plans",
        body: `From ${PRICE.basic}. Ad spend extra.`,
      },
      {
        title: "Parent page",
        body: `digital marketing.`,
      },
      {
        title: "Related Rajasthan pages",
        body: `Udaipur hotels and Bhilwara mills have website city pages. This marketing page stays about Jodhpur stays and export.`,
      },
    ],
    faqs: [
      officeFaq("Jodhpur"),
      {
        question: "Can you manage our hotel Google Business Profile?",
        answer:
          "We can guide posts, photos and NAP consistency. The profile stays in your Google account at your address.",
      },
      {
        question: "Do you run ads to the US for our furniture?",
        answer:
          "When the catalogue and shipping copy are honest. We do not invent landed cost.",
      },
      {
        question: "How much does digital marketing cost in Jodhpur?",
        answer: `Published plans start at ${PRICE.basic}.`,
      },
      gstFaq("Jodhpur"),
    ],
    deliverables: [
      "Local SEO / GBP guidance",
      "Search ads as scoped",
      "Monthly report",
      "Hindi/English communication",
      "GST invoice from Jaipur",
    ],
    audiences: [
      "Heritage hotels",
      "Handicraft exporters",
      "Solar EPCs",
      "Jodhpur SMEs with a live site",
    ],
    timelineRange:
      "GBP hygiene can start immediately. Ads after the site is eligible.",
    whatsappMessage:
      "Hi TriFusion, I want Jodhpur SEO or ads from your Jaipur team.",
    relatedServiceSlugs: [
      "digital-marketing",
      "website-development",
      "branding",
      "graphic-design",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "digitalMarketing",
      "digital-marketing-company-jodhpur"
    ),
    relatedLinks: [
      { href: PARENT, label: "Digital marketing company in India (parent page)" },
    ],
    cta: "Get a scoped Jodhpur marketing estimate",
    updatedAt: UPDATED,
  },
];
