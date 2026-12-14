import {
  NAP,
  UPDATED,
  PRICES,
  officeFaq,
  gstFaq,
  siblingCitySlugs,
} from "./_shared";

const PARENT = "/solutions/ecommerce-website-development";
const PRICE = PRICES.ecommerce;

export const ecommerceCityLandings = [
  {
    slug: "ecommerce-website-development-jaipur",
    serviceAreaCity: "Jaipur",
    serviceAreaRegion: "Rajasthan",
    title: "Ecommerce Website Development in Jaipur | From ₹25,000",
    h1: "Ecommerce Website Development Company in Jaipur",
    navLabel: "Jaipur ecommerce (HQ)",
    metaDescription:
      "Ecommerce website development company in Jaipur: Shopify, WooCommerce or custom with Razorpay/UPI from ₹25,000. Jewellery, craft and D2C.",
    primaryKeyword: "ecommerce website development company in jaipur",
    secondaryKeywords: [
      "ecommerce website development in Jaipur",
      "jewellery ecommerce Jaipur",
      "Shopify development Jaipur",
      "Razorpay store Jaipur",
      "handicraft ecommerce Rajasthan",
      "WooCommerce Jaipur",
    ],
    outcomeLine:
      "A Jaipur jeweller or craft brand gets a store that states metal, size and GST the way a buyer checks out — from ₹25,000, built at Patrakar Colony.",
    intro: `TheTriFusion is an ecommerce website development company in Jaipur building Shopify, WooCommerce or custom stores with Razorpay/UPI, Shiprocket when you already have a courier, and GST invoices on the order. The studio is ${NAP}. Published packages: website ${PRICE.website}, + Android ${PRICE.android}, + Android + iOS ${PRICE.ios}, high-end logistics ${PRICE.logistics}. For platform comparison, pan-India FAQs and package detail, use the parent [ecommerce website development](${PARENT}) page.`,
    sections: [
      {
        title: "Jewellery, craft and D2C catalogues that can check out",
        body: `Jaipur jewellery needs metal, stone, weight and certification on the product page — and a made-to-order note when the piece is not in the tray. Craft and blue-pottery brands need size and shipping days that match the workshop, not a copied “24-hour dispatch”. Sitapura exporters going direct need English (sometimes Hindi) product pages and a dealer or retail checkout path. We will not invent a BIS hallmark you cannot show.`,
      },
      {
        title: "Razorpay, UPI, GST and courier on the order",
        body: `Checkout uses the gateway you contract. Your GSTIN is on the invoice. We do not hold settlement. COD is in scope only when you actually offer it. Shiprocket or Delhivery connect when you already have the courier account — we do not pretend to be the 3PL. AI shopping agents and feed readiness are a separate readiness topic; see [AI shopping agents / store readiness](/blog/ai-shopping-agents-online-store-readiness-india).`,
      },
      {
        title: "When Shopify vs WooCommerce vs custom in Jaipur",
        body: `Shopify for a standard D2C catalogue that needs to launch quickly. WooCommerce when the site is already WordPress. Custom when B2B rates, dealer logins or logistics rules will not fit an app. DailyConcepts India (dailyconceptsindia.com) is a live storefront we can name — not a GMV claim.`,
      },
      {
        title: "Packages and delivery from Patrakar Colony",
        body: `Website ${PRICE.website}. Website + Android ${PRICE.android}. Website + Android + iOS ${PRICE.ios}. High-end logistics ${PRICE.logistics}. Those are starting packages on the parent ecommerce page, not a GMV promise. Kickoff can be at ${NAP} or on video. Photos and SKUs usually gate the calendar more than code does.`,
      },
      {
        title: "When to use this page vs the India ecommerce page",
        body: `Use this Jaipur page for local jewellery, craft and D2C store briefs. Use [ecommerce website development](${PARENT}) for India-wide packages, Shopify vs WooCommerce tables and national FAQs. Company websites without checkout belong on [website development in Jaipur](/solutions/website-development-company-jaipur).`,
      },
    ],
    faqs: [
      officeFaq("Jaipur"),
      {
        question: "How much does an ecommerce website cost in Jaipur?",
        answer: `Published store packages start at ${PRICE.website} for the website, ${PRICE.android} with Android, ${PRICE.ios} with Android and iOS, and ${PRICE.logistics} for the high-end logistics package.`,
      },
      {
        question: "Can jewellers sell made-to-order pieces?",
        answer:
          "Yes. We can hide “buy now” and take a deposit or enquiry instead. We do not show stock you do not have.",
      },
      {
        question: "Do you connect Shiprocket?",
        answer:
          "When you already have the courier account. We do not pretend to be the 3PL.",
      },
      {
        question: "Is this the same as your India ecommerce page?",
        answer:
          "No. This page is Jaipur-local jewellery, craft and D2C context. The /solutions/ecommerce-website-development page is the India package and platform guide. Same studio.",
      },
      gstFaq("Jaipur"),
    ],
    deliverables: [
      "Catalogue, cart and checkout",
      "Razorpay/UPI when in scope",
      "GST invoice on the order",
      "Shopify, WooCommerce or custom as scoped",
      "GST invoice from this company for the project",
    ],
    processSteps: [
      {
        title: "Catalogue brief",
        description:
          "SKUs, photos, metals/sizes, and whether checkout is retail, deposit, or dealer login. Meet at Patrakar Colony or on video.",
      },
      {
        title: "Platform choice",
        description:
          "Shopify, WooCommerce or custom — written against your rules, not a default pitch.",
      },
      {
        title: "Store build",
        description:
          "Catalogue, cart, checkout, gateway and courier as scoped. Weekly staging demos.",
      },
      {
        title: "Launch",
        description:
          "GST invoice fields, test orders, and handover of admin access on your accounts.",
      },
    ],
    audiences: [
      "Jaipur jewellers",
      "Craft and apparel D2C",
      "Sitapura exporters going direct",
      "Local retailers who want UPI checkout",
    ],
    timelineRange:
      "A focused Jaipur store is often 4–10 weeks after photos and SKUs are ready.",
    whatsappMessage:
      "Hi TriFusion, I want an ecommerce store scoped at your Jaipur studio.",
    relatedPortfolioIds: ["dailyconcepts-ecommerce-pos"],
    relatedServiceSlugs: [
      "website-development",
      "mobile-app-development",
      "digital-marketing",
      "branding",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "ecommerce",
      "ecommerce-website-development-jaipur",
      ["ecommerce-website-development"]
    ),
    headings: { relatedLinks: "Related reading" },
    relatedLinks: [
      { href: PARENT, label: "Ecommerce website development company in India (parent page)" },
      {
        href: "/solutions/website-development-company-jaipur",
        label: "Website development company in Jaipur",
      },
      {
        href: "/blog/ai-shopping-agents-online-store-readiness-india",
        label: "AI shopping agents — online store readiness",
      },
      {
        href: "/blog/website-cost-jaipur-budget-vs-custom-nextjs-2026",
        label: "Website cost in Jaipur 2026",
      },
    ],
    cta: "Get a scoped Jaipur store estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "ecommerce-website-development-delhi",
    serviceAreaCity: "Delhi",
    serviceAreaRegion: "Delhi",
    title: "Ecommerce Website Development in Delhi NCR | From Jaipur, ₹25,000",
    h1: "Ecommerce Stores for Delhi NCR — From Our Jaipur Office",
    navLabel: "Delhi NCR ecommerce (from Jaipur)",
    metaDescription:
      "Ecommerce websites for Delhi, Gurgaon and Noida brands from TheTriFusion in Jaipur. Shopify/WooCommerce from ₹25,000. No Delhi office.",
    primaryKeyword: "ecommerce website development company in Delhi",
    secondaryKeywords: [
      "Shopify development Delhi NCR",
      "B2B ecommerce Noida",
      "D2C store Gurgaon",
      "WooCommerce Delhi from Jaipur",
      "GST ecommerce NCR",
    ],
    outcomeLine:
      "An NCR D2C or B2B brand gets a GST-ready store from Jaipur — marketplace rules called out, no fake Okhla warehouse for TheTriFusion.",
    intro: `Delhi NCR ecommerce briefs are D2C brands shipping pan-India, B2B wholesale portals for Noida units, and stores that must not contradict the Consumer Protection (E-Commerce) Rules. TheTriFusion has no Delhi office or warehouse. Delivery from ${NAP}. Packages from ${PRICE.website}.`,
    sections: [
      {
        title: "NCR D2C vs B2B",
        body: `A Gurgaon D2C brand needs returns copy that matches what you actually do when a parcel comes back to Okhla or a 3PL, not a template that copies Amazon. A Noida or Greater Noida manufacturer needs dealer logins, GST on the PO, and a price the logged-in buyer can see — not a fashion lookbook. We pick one first catalogue. The Consumer Protection (E-Commerce) Rules conversation on this site is a buyer guide; on the store we print the legal name, grievance path and returns that you approve. We are not your advocate. Marketplace (Amazon/Flipkart) ops are a different brief from this owned store. Packages start at ${PRICE.website}; Android and iOS add-ons sit on the parent ecommerce page.`,
      },
      {
        title: "E-commerce amendment rules, without legal advice",
        body: `The India buyer guide on this site covers the 2026–27 amendment conversation. On the store we put the legal name, grievance path and returns that you approve. We are not your advocate.`,
      },
      {
        title: "Warehousing honesty",
        body: `If you ship from Okhla or a 3PL, that address is yours. We will not print TheTriFusion as the fulfilment centre.`,
      },
      {
        title: "INR packages",
        body: `Website ${PRICE.website}. + Android ${PRICE.android}. + iOS ${PRICE.ios}. Logistics ${PRICE.logistics}.`,
      },
      {
        title: "Parent page",
        body: `Packages and platform choice: ecommerce website development.`,
      },
    ],
    faqs: [
      officeFaq("Delhi"),
      {
        question: "Can you build a B2B ordering portal for Noida?",
        answer:
          "Yes. Dealer logins and GST on the order are custom or Shopify Plus/apps — we say which after seeing SKUs.",
      },
      {
        question: "Do you run our Amazon/Flipkart as well?",
        answer:
          "This page is your own store. Marketplaces are a different ops brief.",
      },
      {
        question: "How much does an NCR ecommerce website cost?",
        answer: `Published packages start at ${PRICE.website}.`,
      },
      gstFaq("Delhi"),
    ],
    deliverables: [
      "D2C or B2B catalogue as scoped",
      "GST on the order",
      "Returns copy you approve",
      "Razorpay/UPI when in scope",
      "GST invoice from Jaipur for the project",
    ],
    audiences: [
      "NCR D2C brands",
      "Noida wholesale units",
      "Gurgaon consumer startups",
      "Exporters selling in India",
    ],
    timelineRange:
      "A focused NCR store is often 4–10 weeks after SKUs are ready.",
    whatsappMessage:
      "Hi TriFusion, I want a Delhi NCR ecommerce store from your Jaipur team.",
    relatedServiceSlugs: [
      "website-development",
      "digital-marketing",
      "mobile-app-development",
      "software-development",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "ecommerce",
      "ecommerce-website-development-delhi",
      ["ecommerce-website-development"]
    ),
    relatedLinks: [
      { href: PARENT, label: "Ecommerce website development company in India (parent page)" },
    ],
    cta: "Get a scoped Delhi NCR store estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "ecommerce-website-development-mumbai",
    serviceAreaCity: "Mumbai",
    serviceAreaRegion: "Maharashtra",
    title: "Ecommerce Website Development in Mumbai | From Jaipur, ₹25,000",
    h1: "Ecommerce Stores for Mumbai — From Our Jaipur Office",
    navLabel: "Mumbai ecommerce (from Jaipur)",
    metaDescription:
      "Ecommerce websites for Mumbai D2C and fashion brands from TheTriFusion in Jaipur. Shopify/WooCommerce from ₹25,000. No Mumbai office.",
    primaryKeyword: "ecommerce website development company in Mumbai",
    secondaryKeywords: [
      "Shopify development Mumbai from Jaipur",
      "fashion ecommerce Maharashtra",
      "D2C store Bandra",
      "Razorpay store Mumbai",
      "WooCommerce Mumbai",
    ],
    outcomeLine:
      "A Mumbai fashion or D2C brand gets a store that can take UPI on a phone in a local train — from ₹25,000, no invented Bandra warehouse.",
    intro: `Mumbai ecommerce briefs are fashion and beauty D2C, food labels that already have FSSAI, and trading houses that want a discreet B2B cart. TheTriFusion has no Mumbai warehouse. Delivery from ${NAP}. Packages from ${PRICE.website}.`,
    sections: [
      {
        title: "Fashion drops and size honesty",
        body: `If the SKU is a pre-order from a Bandra or Andheri drop, the page says so. We will not show “ships tomorrow” on a monsoon delay you already know about. Size charts are yours to approve. Food and beauty labels show FSSAI numbers you provide; export goods show IEC when you sell that way. Checkout is Razorpay/UPI when in scope, kept light enough to finish on 4G in a local train. A 4K lookbook is a website page, not the payment step. We do not invent a Bandra warehouse for TheTriFusion. Festive launches only if photos and SKUs are actually ready — we will not invent a Diwali date we cannot hit.`,
      },
      {
        title: "FSSAI, IEC and what belongs on the product page",
        body: `Food and export goods show the licence numbers you provide. We do not invent an FSSAI. Maharashtra shipping copy names the courier you use.`,
      },
      {
        title: "UPI on 4G",
        body: `Checkout is Razorpay/UPI when in scope. We keep the cart light. A 4K lookbook is a website page, not the payment step.`,
      },
      {
        title: "INR packages",
        body: `Website ${PRICE.website}. + Android ${PRICE.android}. + iOS ${PRICE.ios}. Logistics ${PRICE.logistics}.`,
      },
      {
        title: "Parent page",
        body: `India packages: ecommerce website development.`,
      },
    ],
    faqs: [
      officeFaq("Mumbai"),
      {
        question: "Can you launch before a festive drop?",
        answer:
          "If photos and SKUs are ready, a focused catalogue can land in weeks. We will not invent a Diwali date we cannot hit.",
      },
      {
        question: "Do you integrate our existing Shopify?",
        answer:
          "Yes, theme and app work, or a rebuild. We say which after seeing the store.",
      },
      {
        question: "How much does a Mumbai ecommerce website cost?",
        answer: `Published packages start at ${PRICE.website}.`,
      },
      gstFaq("Mumbai"),
    ],
    deliverables: [
      "Fashion or D2C catalogue",
      "UPI/Razorpay checkout when in scope",
      "Size/returns copy you approve",
      "Optional store apps",
      "GST invoice from Jaipur",
    ],
    audiences: [
      "Mumbai fashion D2C",
      "Beauty and food labels with licences",
      "B2B trading carts",
      "Brands shipping pan-India from Maharashtra",
    ],
    timelineRange:
      "A focused Mumbai store is often 4–10 weeks after SKUs are ready.",
    whatsappMessage:
      "Hi TriFusion, I want a Mumbai ecommerce store from your Jaipur team.",
    relatedServiceSlugs: [
      "website-development",
      "branding",
      "digital-marketing",
      "mobile-app-development",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "ecommerce",
      "ecommerce-website-development-mumbai",
      ["ecommerce-website-development"]
    ),
    relatedLinks: [
      { href: PARENT, label: "Ecommerce website development company in India (parent page)" },
    ],
    cta: "Get a scoped Mumbai store estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "ecommerce-website-development-bangalore",
    serviceAreaCity: "Bengaluru",
    serviceAreaRegion: "Karnataka",
    title: "Ecommerce Website Development in Bangalore | From Jaipur, ₹25,000",
    h1: "Ecommerce Stores for Bangalore — From Our Jaipur Office",
    navLabel: "Bangalore ecommerce (from Jaipur)",
    metaDescription:
      "Ecommerce websites for Bangalore product and D2C teams from TheTriFusion in Jaipur. Shopify or custom from ₹25,000. No Bengaluru office.",
    primaryKeyword: "ecommerce website development company in Bangalore",
    secondaryKeywords: [
      "Shopify development Bangalore from Jaipur",
      "D2C store Whitefield",
      "custom ecommerce Koramangala",
      "SaaS + store Karnataka",
      "WooCommerce Bengaluru",
    ],
    outcomeLine:
      "A Bangalore product or D2C team gets a store on Shopify or a custom stack — INR packages, IST demos, no fake Indiranagar warehouse.",
    intro: `Bangalore ecommerce briefs are D2C brands run by product people, electronics and peripherals catalogues, and the occasional “SaaS plus a merch shop”. TheTriFusion has no Bangalore warehouse. Delivery from ${NAP}. Packages from ${PRICE.website}.`,
    sections: [
      {
        title: "Product people who want a clean checkout",
        body: `If you already have design tokens from a Koramangala or Whitefield product team, we can match them on Shopify or a custom store. If the shop is an afterthought, we still need SKUs, GSTIN and a returns path before we theme. Electronics and peripherals catalogues need serial or warranty fields you actually honour. A merch shop next to a SaaS product can sit on the same Next.js app as a custom build, or on Shopify when the catalogue is separate — we say which after seeing inventory. ONDC is a buyer-guide topic on this site; we do not sell an ONDC seller guarantee here. Starter packages assume a standard catalogue; B2B dealer rates are quoted after discovery.`,
      },
      {
        title: "Custom when Shopify apps will not hold B2B rules",
        body: `Dealer rates, GST on B2B, and inventory that already lives in your API — that is custom, quoted after discovery. Starter packages assume a standard catalogue.`,
      },
      {
        title: "INR packages",
        body: `Website ${PRICE.website}. + Android ${PRICE.android}. + iOS ${PRICE.ios}. Logistics ${PRICE.logistics}.`,
      },
      {
        title: "ONDC and what we will not claim",
        body: `ONDC is a buyer-guide topic on this site. We do not sell an ONDC seller guarantee on this page.`,
      },
      {
        title: "Parent page",
        body: `India packages: ecommerce website development.`,
      },
    ],
    faqs: [
      officeFaq("Bangalore"),
      {
        question: "Can the store sit on the same Next.js app as our product?",
        answer:
          "Yes, as a custom build. Shopify is faster when the shop is a separate catalogue.",
      },
      {
        question: "Do you connect our existing inventory API?",
        answer:
          "When you have one. We read the spec before we promise stock accuracy.",
      },
      {
        question: "How much does a Bangalore ecommerce website cost?",
        answer: `Published packages start at ${PRICE.website}. Custom B2B is quoted after discovery.`,
      },
      gstFaq("Bangalore"),
    ],
    deliverables: [
      "Shopify, WooCommerce or custom store",
      "Checkout with your gateway",
      "GST on the order",
      "Optional apps",
      "GST invoice from Jaipur",
    ],
    audiences: [
      "Bangalore D2C brands",
      "Product teams adding a shop",
      "Electronics catalogues",
      "Karnataka SMEs who want INR packages",
    ],
    timelineRange:
      "A focused Bangalore store is often 4–10 weeks after SKUs are ready.",
    whatsappMessage:
      "Hi TriFusion, I want a Bangalore ecommerce store from your Jaipur team.",
    relatedServiceSlugs: [
      "website-development",
      "software-development",
      "mobile-app-development",
      "digital-marketing",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "ecommerce",
      "ecommerce-website-development-bangalore",
      ["ecommerce-website-development"]
    ),
    relatedLinks: [
      { href: PARENT, label: "Ecommerce website development company in India (parent page)" },
    ],
    cta: "Get a scoped Bangalore store estimate",
    updatedAt: UPDATED,
  },
  {
    slug: "ecommerce-website-development-jodhpur",
    serviceAreaCity: "Jodhpur",
    serviceAreaRegion: "Rajasthan",
    title: "Ecommerce Website Development in Jodhpur | From Jaipur, ₹25,000",
    h1: "Ecommerce Stores for Jodhpur — From Our Jaipur Office",
    navLabel: "Jodhpur ecommerce (from Jaipur)",
    metaDescription:
      "Ecommerce websites for Jodhpur handicraft exporters and hotels from TheTriFusion in Jaipur. Catalogues with checkout from ₹25,000. No Jodhpur office.",
    primaryKeyword: "ecommerce website development company in Jodhpur",
    secondaryKeywords: [
      "handicraft ecommerce Jodhpur",
      "furniture store website Jodhpur",
      "Shopify Rajasthan from Jaipur",
      "export catalogue checkout Jodhpur",
      "WooCommerce Jodhpur",
    ],
    outcomeLine:
      "A Jodhpur handicraft exporter gets a catalogue that can take a deposit or a full checkout — without showing stock the workshop cannot crate this week.",
    intro: `Jodhpur ecommerce briefs are furniture and handicraft catalogues with a checkout or a deposit, and hotel gift shops. TheTriFusion has no Jodhpur warehouse. Delivery from ${NAP}. Packages from ${PRICE.website}. Made-to-order pieces should not use a “buy now” that claims same-week dispatch.`,
    sections: [
      {
        title: "Made-to-order vs stock",
        body: `Furniture that ships in eight weeks from a Jodhpur workshop needs a lead-time on the product page. We would rather take an enquiry or a Razorpay deposit than show a cart you cannot honour this week. Smaller craft SKUs — metalware, textiles, smaller wood pieces — can check out when they are actually on the shelf. A US wholesale enquiry is not the same store as an India UPI cart; we pick one first release. IEC and shipping rates are yours; we do not invent landed cost or crate a sofa. Photos should be the workshop SKU, not a stock haveli interior. When the scope includes a visit, we can shoot in Jodhpur; otherwise you share photos. TheTriFusion has no Jodhpur warehouse.`,
      },
      {
        title: "Export vs India D2C",
        body: `A US wholesale enquiry is not the same store as an India UPI cart. We pick one first release. IEC and shipping rates are yours; we do not invent landed cost.`,
      },
      {
        title: "Photos from the workshop",
        body: `Stock interiors of a haveli are not your SKU. When the scope includes a visit, we can shoot in Jodhpur. Otherwise you share photos.`,
      },
      {
        title: "INR packages",
        body: `Website ${PRICE.website}. + Android ${PRICE.android}. + iOS ${PRICE.ios}. Logistics ${PRICE.logistics}.`,
      },
      {
        title: "Parent page",
        body: `India packages: ecommerce website development.`,
      },
    ],
    faqs: [
      officeFaq("Jodhpur"),
      {
        question: "Can buyers pay a deposit instead of full checkout?",
        answer:
          "Yes. Razorpay can take a partial payment when that is how you sell.",
      },
      {
        question: "Do you ship the furniture?",
        answer:
          "No. You and your transporter do. We can show dispatch status if you give us the fields.",
      },
      {
        question: "How much does a Jodhpur ecommerce website cost?",
        answer: `Published packages start at ${PRICE.website}. Large furniture catalogues are scoped after we see SKUs.`,
      },
      gstFaq("Jodhpur"),
    ],
    deliverables: [
      "Catalogue with honest lead times",
      "Checkout or deposit as scoped",
      "Hindi/English option",
      "Optional workshop visit",
      "GST invoice from Jaipur",
    ],
    audiences: [
      "Handicraft and furniture exporters",
      "Craft D2C from Jodhpur",
      "Hotel shops",
      "Workshops selling in India with UPI",
    ],
    timelineRange:
      "A focused Jodhpur catalogue store is often 4–10 weeks after photos are ready.",
    whatsappMessage:
      "Hi TriFusion, I want a Jodhpur handicraft store from your Jaipur team.",
    relatedServiceSlugs: [
      "website-development",
      "digital-marketing",
      "branding",
      "mobile-app-development",
    ],
    relatedSolutionSlugs: siblingCitySlugs(
      "ecommerce",
      "ecommerce-website-development-jodhpur",
      ["ecommerce-website-development"]
    ),
    relatedLinks: [
      { href: PARENT, label: "Ecommerce website development company in India (parent page)" },
    ],
    cta: "Get a scoped Jodhpur store estimate",
    updatedAt: UPDATED,
  },
];
