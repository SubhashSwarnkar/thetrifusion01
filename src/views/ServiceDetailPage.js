"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import Header from "parts/Header";
import Footer from "parts/Footer";
import Breadcrumbs from "components/Breadcrumbs";
import BrandTrustStrip from "components/BrandTrustStrip";
import ServiceIcon from "components/ServiceIcon";
import WhatsAppButton from "components/WhatsAppButton";
import ShortLeadForm from "components/ShortLeadForm";
import ServiceInquiryForm from "components/ServiceInquiryForm";
import ServiceConversionProof from "components/ServiceConversionProof";
import { getServiceBySlug, services } from "data/servicesData";
import {
  INDEXED_HUB_REFERRING_LINKS,
  SERVICE_SIBLINGS,
} from "data/serviceIndexLinks";
import {
  canonicalInternalHref,
} from "lib/internalLinks";
import { absoluteSiteUrl } from "config/site";
import { accentAt, accentForSlug } from "lib/themeAccents";
import NotFoundPage from "./NotFoundPage";
import SEO from "components/common/SEO";
import RelatedGuides from "components/RelatedGuides";
import FounderByline from "components/FounderByline";
import EvChargingProductLayout from "components/EvChargingProductLayout";
import { FOUNDER } from "data/founder";
import { trackEvent, AnalyticsEvents } from "utils/analytics";
import {
  COMPANY_EMAIL,
  COMPANY_PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from "data/companyInfo";
import { isRetiredBlogSlug } from "data/retiredBlogSlugs";

function isUsableServiceLink(path) {
  if (!path) return false;
  if (!path.startsWith("/blog/")) return true;
  const slug = path
    .replace(/^\/blog\//, "")
    .replace(/\/+$/, "")
    .split(/[?#]/)[0];
  return !isRetiredBlogSlug(slug);
}

const FINTECH_CHILD_PRODUCTS = [
  {
    href: "/services/fintech-app-development/bbps-software",
    title: "BBPS software",
    text: "Bharat BillPay fetch/pay, biller categories and BBPOU reconciliation.",
  },
  {
    href: "/services/fintech-app-development/aeps-software",
    title: "AEPS software",
    text: "AePS biometric capture, cash services and sponsor-bank device flows.",
  },
  {
    href: "/services/fintech-app-development/dmt-software",
    title: "DMT software",
    text: "Remitter KYC, beneficiaries and IMPS/NEFT status for send-money.",
  },
  {
    href: "/services/fintech-app-development/recharge-software",
    title: "Recharge software",
    text: "Mobile/DTH operator APIs, plan fetch and commission slabs.",
  },
];

function SectionHeading({ children, kicker, id }) {
  return (
    <div className="mb-8" id={id}>
      {kicker ? (
        <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-theme-purple mb-3">
          {kicker}
        </span>
      ) : null}
      <h2 className="text-3xl sm:text-4xl font-black text-theme-blue tracking-tight">{children}</h2>
      <div className="mt-3 h-1.5 w-16 rounded-full bg-gradient-to-r from-theme-purple via-theme-cyan to-theme-pink" />
    </div>
  );
}

function InlineText({ text }) {
  if (!text) return null;
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes = [];
  let last = 0;
  let match;
  let key = 0;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const rawHref = match[2];
    const external = /^https?:\/\//i.test(rawHref);
    const href = external ? rawHref : canonicalInternalHref(rawHref);
    if (external) {
      nodes.push(
        <a
          key={key++}
          href={href}
          className="font-semibold text-theme-purple hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {match[1]}
        </a>
      );
    } else {
      nodes.push(
        <Link
          key={key++}
          href={href}
          className="font-semibold text-theme-purple hover:underline"
        >
          {match[1]}
        </Link>
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function AccentCards({ items }) {
  if (!items?.length) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {items.map((item, idx) => {
        const accent = accentAt(idx);
        return (
          <div
            key={item.title}
            className={`relative p-6 pl-7 rounded-2xl border overflow-hidden ${accent.card}`}
          >
            <span className={`absolute left-0 top-0 h-full w-1.5 ${accent.bar}`} />
            <h3 className="text-lg font-bold text-theme-blue mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600 font-light leading-relaxed">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}

const WHY_CHOOSE_POINTS = [
  {
    title: "100% In-House Engineering",
    description: "No anonymous subcontractors or black-box freelancers. Direct Slack/WhatsApp access to the developers writing your code.",
    icon: "🏢",
  },
  {
    title: "100% IP & Source Code Ownership",
    description: "Full repository handover, clear documentation, and database schemas with zero vendor lock-in from day one.",
    icon: "🔐",
  },
  {
    title: "Weekly Working Demos",
    description: "We ship visible milestone builds every Friday. You test functioning software on staging, not slide decks.",
    icon: "🚀",
  },
  {
    title: "30-Day Free Post-Launch Warranty",
    description: "Every deployment includes a 30-day bug-fix guarantee, monitoring, and go-live assistance for store & server setups.",
    icon: "🛡️",
  },
];

function DetailBlock({ section }) {
  return (
    <section
      id={section.id}
      className="container mx-auto px-5 py-14 border-t border-gray-100 scroll-mt-28"
    >
      <h2 className="text-3xl sm:text-4xl font-black text-theme-blue tracking-tight">
        {section.heading}
      </h2>
      <div className="mt-3 mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r from-theme-purple via-theme-cyan to-theme-pink" />
      <div className="max-w-3xl space-y-4">
        {section.paragraphs?.map((paragraph) => (
          <p key={paragraph} className="text-gray-600 font-light leading-relaxed">
            <InlineText text={paragraph} />
          </p>
        ))}
      </div>
      {section.roles?.map((role) => (
        <div key={role.id} id={role.id} className="mt-10 max-w-3xl scroll-mt-28">
          <h3 className="text-2xl font-black text-theme-blue tracking-tight mb-3">
            {role.heading}
          </h3>
          <div className="space-y-4">
            {role.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="text-gray-600 font-light leading-relaxed">
                <InlineText text={paragraph} />
              </p>
            ))}
          </div>
          {role.points?.length ? (
            <ul className="mt-4 space-y-2">
              {role.points.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-gray-600 font-light leading-relaxed">
                  <span aria-hidden="true" className="text-emerald-600 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
      {section.comparison ? (
        <div className="mt-10 max-w-5xl">
          <h3 className="text-2xl font-black text-theme-blue tracking-tight mb-3">
            {section.comparison.heading}
          </h3>
          {section.comparison.intro ? (
            <p className="text-gray-600 font-light leading-relaxed max-w-3xl mb-4">
              <InlineText text={section.comparison.intro} />
            </p>
          ) : null}
          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-50 text-theme-blue">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">
                    {section.comparison.rowHeader || " "}
                  </th>
                  {section.comparison.columns.map((column) => (
                    <th key={column} scope="col" className="px-4 py-3 font-bold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.comparison.rows.map((row) => (
                  <tr key={row.label} className="border-t border-gray-100">
                    <th scope="row" className="px-4 py-3 font-semibold text-theme-blue align-top">
                      {row.label}
                    </th>
                    {row.cells.map((cell, index) => (
                      <td key={`${row.label}-${index}`} className="px-4 py-3 text-gray-600 font-light align-top">
                        <InlineText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
      {section.included?.length || section.tools?.length ? (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
          {section.included?.length ? (
            <div>
              <h3 className="text-lg font-bold text-theme-blue mb-3">What&apos;s included</h3>
              <ul className="space-y-2">
                {section.included.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-gray-600 font-light leading-relaxed">
                    <span aria-hidden="true" className="text-emerald-600 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {section.tools?.length ? (
            <div>
              <h3 className="text-lg font-bold text-theme-blue mb-3">Typical tools</h3>
              <ul className="flex flex-wrap gap-2">
                {section.tools.map((tool) => (
                  <li key={tool} className="px-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs font-semibold text-theme-blue">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

function AnswerFirst({ block }) {
  if (!block?.text) return null;
  return (
    <section
      id={block.id || "quick-answer"}
      aria-label={block.heading}
      className="container mx-auto px-5 py-10 scroll-mt-28"
    >
      <div className="max-w-4xl rounded-2xl border border-theme-purple/20 bg-light-theme-purple/20 p-6 md:p-8">
        <h2 className="text-2xl sm:text-3xl font-black text-theme-blue tracking-tight mb-3">
          {block.heading}
        </h2>
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
          <InlineText text={block.text} />
        </p>
        {block.facts?.length ? (
          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {block.facts.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-white border border-gray-100 px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-widest text-gray-500">{fact.label}</dt>
                <dd className="mt-1 text-sm font-semibold text-theme-blue">
                  <InlineText text={fact.value} />
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}

const STANDARD_DELIVERABLES = [
  "Full source code repository, handed over to you",
  "Production-ready deployment & CI/CD pipeline setup",
  "Full interactive Figma UI design kit & assets",
  "REST / GraphQL API specifications & documentation",
  "Automated testing & security audit report",
  "30-day post-launch support & stability warranty",
];

function phoneTelHref() {
  const digits = String(WHATSAPP_NUMBER || "").replace(/\D/g, "");
  return digits ? `tel:+${digits}` : "tel:+916378133780";
}

function servicePrimaryHref(service) {
  return canonicalInternalHref(
    service.primaryCtaHref ||
      (service.inquiryForm ? "#lead-form" : `/contact?service=${service.slug}`)
  );
}

function ServiceLeadForm({ service }) {
  if (service.inquiryForm) {
    return (
      <ServiceInquiryForm
        serviceLabel={service.leadProjectType || service.title}
        leadSource={`service_${service.slug}`}
        heading={
          service.formHeading ||
          "Request a Quote / Book a 15-min Architecture Call"
        }
        submitLabel={service.formSubmitLabel || "Request a quote"}
      />
    );
  }
  return (
    <ShortLeadForm
      defaultProjectType={service.leadProjectType || "Other"}
      leadSource={`service_${service.slug}`}
      heading={service.formHeading || "Get a scoped next step"}
    />
  );
}

function ServiceMidCta({ service }) {
  const contactHref = servicePrimaryHref(service);
  return (
    <section className="container mx-auto px-5 py-10">
      <div className="bg-gradient-to-r from-theme-blue via-theme-purple to-theme-cyan rounded-[2rem] p-8 md:p-10 text-white shadow-xl">
        <p className="text-lg md:text-xl font-semibold max-w-3xl mb-6">
          {service.midCtaText ||
            "Share your brief on WhatsApp and get a written estimate."}
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <WhatsAppButton
            directLink
            message={
              service.whatsappMessage ||
              `Hi TheTriFusion, I need help with ${service.title}.`
            }
            className="inline-flex items-center justify-center px-7 py-3.5 bg-emerald-500 text-white rounded-full font-bold hover:bg-emerald-600 transition-colors"
            label="WhatsApp us"
          >
            WhatsApp us
          </WhatsAppButton>
          <Link
            href={contactHref}
            className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-theme-purple rounded-full font-bold hover:bg-light-theme-purple transition-colors"
          >
            Get a written estimate
          </Link>
          <a
            href={phoneTelHref()}
            onClick={() =>
              trackEvent(AnalyticsEvents.CLICK_PHONE, {
                source: `service_${service.slug}_mid`,
              })
            }
            className="inline-flex items-center justify-center px-4 py-3 text-white/95 font-semibold underline-offset-4 hover:underline"
          >
            Call {COMPANY_PHONE_DISPLAY || "+91 63781 33780"}
          </a>
        </div>
      </div>
    </section>
  );
}

function ServiceStickyMobileBar({ service }) {
  const waMessage =
    service.whatsappMessage ||
    `Hi TheTriFusion, I need help with ${service.title}.`;
  const waHref = `https://wa.me/${String(WHATSAPP_NUMBER || "916378133780").replace(/\D/g, "")}?text=${encodeURIComponent(waMessage)}`;
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[85] bg-white/95 backdrop-blur border-t border-gray-100 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.08)]">
      <div className="flex gap-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent(AnalyticsEvents.CLICK_WHATSAPP, {
              source: `service_${service.slug}_sticky`,
            })
          }
          className="flex-1 text-center py-3 rounded-full bg-emerald-500 text-white font-bold text-sm"
        >
          WhatsApp
        </a>
        <a
          href={phoneTelHref()}
          onClick={() =>
            trackEvent(AnalyticsEvents.CLICK_PHONE, {
              source: `service_${service.slug}_sticky`,
            })
          }
          className="flex-1 text-center py-3 rounded-full border border-theme-purple text-theme-purple font-bold text-sm"
        >
          Call
        </a>
      </div>
    </div>
  );
}

export default function ServiceDetailPage({
  relatedBlog = null,
  relatedGuides = [],
  languageSwitcher = null,
}) {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const siblingFromLinks = (service?.relatedLinks || [])
    .map((item) => {
      const href = canonicalInternalHref(item.href || "");
      const match = href.match(/^\/services\/([a-z0-9-]+)(?:\/|$)/);
      return match ? services.find((entry) => entry.slug === match[1]) : null;
    })
    .filter((item) => item && item.slug !== slug);
  const meshSlugs = SERVICE_SIBLINGS[slug] || [];
  const siblingFromMesh = meshSlugs
    .map((meshSlug) => services.find((entry) => entry.slug === meshSlug))
    .filter(Boolean);
  const seenSiblings = new Set();
  const relatedSiblings = [];
  for (const item of [...siblingFromMesh, ...siblingFromLinks]) {
    if (seenSiblings.has(item.slug) || item.slug === slug) continue;
    seenSiblings.add(item.slug);
    relatedSiblings.push(item);
  }
  const otherServices = (
    relatedSiblings.length
      ? relatedSiblings
      : services.filter((item) => item.slug !== slug)
  ).slice(0, relatedSiblings.length > 5 ? 9 : 5);
  const hubReferringLinks = INDEXED_HUB_REFERRING_LINKS[slug] || [];
  const primary = accentForSlug(service?.slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return <NotFoundPage />;
  }

  const startingPrice = service.startingFrom || service.pricing?.basic;
  const detailSections = service.detailSections || [];
  const leadSections = detailSections.filter((section) => section.lead);
  const bodySections = detailSections.filter((section) => !section.lead);

  if (slug === "ev-charging-app-development") {
    const seen = new Set();
    const mergedLinks = [];
    for (const item of [...hubReferringLinks, ...(service.relatedLinks || [])]) {
      const path = canonicalInternalHref(item.href);
      if (!isUsableServiceLink(path) || seen.has(path)) continue;
      seen.add(path);
      mergedLinks.push({ ...item, href: absoluteSiteUrl(path) });
    }
    return (
      <div className="min-h-screen bg-white">
        <SEO
          title={`${service.title} - TheTriFusion`}
          description={service.description}
          image={service.imageUrl}
        />
        <Header />
        <Breadcrumbs />
        {languageSwitcher}
        <main>
          <EvChargingProductLayout
            service={service}
            relatedLinks={mergedLinks}
            relatedGuides={relatedGuides}
            otherServices={otherServices}
          />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={`${service.title} - TheTriFusion`}
        description={service.description}
        image={service.imageUrl}
      />
      <Header />
      <Breadcrumbs />
      {languageSwitcher}
      <main>

      {/* Hero Section */}
      <section id="overview" className="relative pt-8 pb-14 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-light-theme-purple via-white to-cyan-50 -z-10" />
        <div className="absolute top-10 right-0 w-[28rem] h-[28rem] bg-theme-pink/15 rounded-full blur-[120px] -z-10" />
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.16em] mb-5 ${primary.chip} border`}>
                <ServiceIcon slug={service.slug} className="w-3.5 h-3.5" />
                {service.title}
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-theme-blue tracking-tight leading-[1.12] mb-4">
                {service.bannerTitle || service.title}
              </h1>
              <div className="mb-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-theme-purple via-theme-cyan to-theme-pink" />
              <p className="text-lg text-gray-600 font-light leading-relaxed mb-4 max-w-xl">
                {service.bannerDescription || service.shortDescription}
              </p>
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/80 border border-gray-200 text-xs text-theme-blue font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {service.locationLine ||
                  "Built from Jaipur, Rajasthan — delivered remotely across India & Globally."}
              </div>

              {service.platforms?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {service.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="px-3 py-1.5 rounded-full bg-theme-blue text-white text-xs font-bold uppercase tracking-wide shadow-sm"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-3">
                <a
                  href={servicePrimaryHref(service)}
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-theme-purple text-white rounded-full font-bold shadow-lg shadow-theme-purple/25 hover:bg-dark-theme-purple hover:scale-[1.02] transition-all"
                >
                  {service.primaryCtaLabel || "Request a quote"}
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <WhatsAppButton
                  directLink
                  message={
                    service.whatsappMessage ||
                    `Hi TheTriFusion, I need help with ${service.title}.`
                  }
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-emerald-500 text-white rounded-full font-bold hover:bg-emerald-600 transition-colors"
                  label="WhatsApp us"
                >
                  WhatsApp us
                </WhatsAppButton>
                {service.secondaryCtaHref ? (
                  <Link
                    href={canonicalInternalHref(service.secondaryCtaHref)}
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-theme-purple border-2 border-theme-purple/40 rounded-full font-bold hover:bg-light-theme-purple transition-colors"
                  >
                    {service.secondaryCtaLabel || "Learn more"}
                  </Link>
                ) : null}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8 text-sm">
                <a
                  href={phoneTelHref()}
                  onClick={() =>
                    trackEvent(AnalyticsEvents.CLICK_PHONE, {
                      source: `service_${service.slug}_hero`,
                    })
                  }
                  className="font-semibold text-theme-blue hover:text-theme-purple underline-offset-4 hover:underline"
                >
                  Call {COMPANY_PHONE_DISPLAY || "+91 63781 33780"}
                </a>
                <a
                  href={`mailto:${COMPANY_EMAIL || "contact@thetrifusion.in"}`}
                  className="font-semibold text-theme-blue hover:text-theme-purple underline-offset-4 hover:underline"
                >
                  {COMPANY_EMAIL || "contact@thetrifusion.in"}
                </a>
                {service.hidePricingEstimates ? null : (
                  <Link
                    href="/pricing"
                    className="font-semibold text-gray-600 hover:text-theme-purple underline-offset-4 hover:underline"
                  >
                    View pricing
                  </Link>
                )}
              </div>

              {service.features?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {service.features.slice(0, 5).map((feature, idx) => {
                    const accent = accentAt(idx);
                    return (
                      <span
                        key={feature}
                        className={`px-3 py-1 rounded-full border text-xs font-semibold ${accent.chip}`}
                      >
                        ✓ {feature}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative space-y-6">
              <ServiceLeadForm service={service} />
              <div className="relative">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-theme-purple via-theme-cyan to-theme-pink opacity-50 blur-sm" />
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-gray-50">
                  <Image
                    src={service.imageUrl}
                    alt={
                      service.imageAlt ||
                      `${service.title} services in Jaipur by TheTriFusion`
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    quality={70}
                    priority
                  />
                </div>
                <div className={`absolute -bottom-4 -left-4 w-16 h-16 rounded-2xl shadow-xl flex items-center justify-center ${primary.check}`}>
                  <ServiceIcon slug={service.slug} className="w-7 h-7" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnswerFirst block={service.answerFirst} />

      <ServiceConversionProof proof={service.conversionProof} />

      <section
        aria-label={`${FOUNDER.name}, ${FOUNDER.jobTitle}`}
        className="container mx-auto px-5 pb-6"
      >
        <div className="max-w-4xl rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4">
          <FounderByline compact />
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            {FOUNDER.bio} {service.title} content is reviewed by {FOUNDER.name}.
          </p>
          {service.contentUpdatedAt ? (
            <p className="mt-2 text-sm text-gray-500">
              Last reviewed{" "}
              <time dateTime={service.contentUpdatedAt}>
                {new Date(service.contentUpdatedAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>{" "}
              · reviewed by {FOUNDER.name}, CEO
            </p>
          ) : null}
        </div>
      </section>

      {service.hideClientStrip ? null : <BrandTrustStrip />}

      {slug === "fintech-app-development" ? (
        <section
          id="fintech-modules"
          className="container mx-auto px-5 pb-10"
          aria-labelledby="fintech-modules-heading"
        >
          <div className="max-w-5xl rounded-2xl border border-theme-purple/20 bg-light-theme-purple/20 p-6 md:p-8">
            <h2
              id="fintech-modules-heading"
              className="text-2xl md:text-3xl font-black text-theme-blue mb-2"
            >
              BBPS, AEPS, DMT, and recharge software
            </h2>
            <p className="text-gray-600 font-light mb-5 max-w-3xl">
              Four white-label retailer panels under this hub. You bring the
              network or bank access; we build the software from Jaipur.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FINTECH_CHILD_PRODUCTS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block h-full rounded-xl border border-white bg-white p-4 hover:border-theme-purple/40 transition-colors"
                  >
                    <span className="block font-bold text-theme-purple mb-1">
                      {item.title}
                    </span>
                    <span className="block text-sm text-gray-600 font-light">
                      {item.text}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {leadSections.map((section) => (
        <DetailBlock key={section.id} section={section} />
      ))}

      {/* In-Page Quick Jump Navigation */}
      <nav aria-label="Page navigation" className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-y border-gray-100 hidden md:block">
        <div className="container mx-auto px-5 py-3 flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-gray-500 overflow-x-auto">
          {service.quickNav?.length ? (
            service.quickNav.map((item) => (
              <a key={item.href} href={canonicalInternalHref(item.href)} className="hover:text-theme-purple whitespace-nowrap transition-colors">
                {item.label}
              </a>
            ))
          ) : (
            <>
              <a href="#deliverables" className="hover:text-theme-purple whitespace-nowrap transition-colors">Deliverables</a>
              <a href="#stack" className="hover:text-theme-purple whitespace-nowrap transition-colors">Tech Stack</a>
              <a href="#process" className="hover:text-theme-purple whitespace-nowrap transition-colors">Process</a>
              <a href="#why-us" className="hover:text-theme-purple whitespace-nowrap transition-colors">Why TheTriFusion</a>
              {startingPrice && !service.hidePricingEstimates ? (
                <a href="#pricing" className="hover:text-theme-purple whitespace-nowrap transition-colors">Pricing & Timeline</a>
              ) : null}
              {service.industries?.length ? (
                <a href="#products" className="hover:text-theme-purple whitespace-nowrap transition-colors">Products</a>
              ) : null}
              <a href="#faq" className="hover:text-theme-purple whitespace-nowrap transition-colors">FAQs</a>
              {relatedGuides.length ? (
                <a href="#related-guides" className="hover:text-theme-purple whitespace-nowrap transition-colors">Related guides</a>
              ) : (
                <a href="#related" className="hover:text-theme-purple whitespace-nowrap transition-colors">Related</a>
              )}
            </>
          )}
          <a href={servicePrimaryHref(service)} className="ml-auto text-theme-purple font-black hover:underline whitespace-nowrap">
            {service.primaryCtaLabel || "Request a quote"} →
          </a>
        </div>
      </nav>

      {/* Scope & Capabilities Section */}
      <section id="deliverables" className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-light-theme-purple/50 via-white to-cyan-50/80" />
        <div className="container mx-auto px-5 relative">
          <SectionHeading kicker={service.scopeKicker || "Scope"}>
            {service.scopeHeading || "What we deliver"}
          </SectionHeading>
          <p className="text-gray-600 font-light leading-relaxed max-w-3xl mb-10 -mt-4 text-base sm:text-lg">
            <InlineText text={service.description} />
          </p>
          {service.detailSections?.length ? (
            <nav id="services-toc" aria-label={service.tocAriaLabel || "Service sections"} className="mb-4">
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.detailSections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-theme-blue hover:border-theme-purple hover:text-theme-purple"
                    >
                      <span className="text-theme-purple">{String(idx + 1).padStart(2, "0")}</span>
                      {section.tocLabel || section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : (
            <AccentCards items={service.services} />
          )}
          
          {service.technologiesList?.length > 0 && !service.techStackHeading && (
            <div className="mt-10 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                Core Technologies & Tools
              </p>
              <div className="flex flex-wrap gap-2">
                {service.technologiesList.map((tech, idx) => {
                  const accent = accentAt(idx);
                  return (
                    <span
                      key={tech}
                      className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${accent.chip}`}
                    >
                      {tech}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {bodySections.map((section) => (
        <DetailBlock key={section.id} section={section} />
      ))}

      {service.extraSections?.map((section) => (
        <DetailBlock key={section.id} section={section} />
      ))}

      {service.starterPack ? (
        <section id={service.starterPack.id} className="container mx-auto px-5 py-14 border-t border-gray-100 scroll-mt-28">
          <h2 className="text-3xl sm:text-4xl font-black text-theme-blue tracking-tight">
            {service.starterPack.heading}
          </h2>
          <div className="mt-3 mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r from-theme-purple via-theme-cyan to-theme-pink" />
          <p className="text-gray-600 font-light leading-relaxed max-w-3xl mb-8">
            <InlineText text={service.starterPack.intro} />
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
            {service.starterPack.items?.map((item) => (
              <li key={item.title} className="rounded-2xl border border-gray-100 bg-white p-5">
                <h3 className="text-base font-bold text-theme-blue mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 font-light leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
          {service.starterPack.note ? (
            <p className="mt-6 text-sm text-gray-600 font-light max-w-3xl">{service.starterPack.note}</p>
          ) : null}
          <Link
            href={canonicalInternalHref(service.starterPack.ctaHref || "/contact")}
            className="mt-6 inline-flex items-center px-6 py-3 bg-theme-purple text-white rounded-full font-bold text-sm"
          >
            {service.starterPack.ctaLabel || "Request the free infrastructure audit"}
          </Link>
        </section>
      ) : null}

      {service.techStackHeading && service.technologiesList?.length > 0 ? (
        <section id="tech-stack" className="container mx-auto px-5 py-14 border-t border-gray-100 scroll-mt-28">
          <h2 className="text-3xl sm:text-4xl font-black text-theme-blue tracking-tight">
            {service.techStackHeading}
          </h2>
          <div className="mt-3 mb-6 h-1.5 w-16 rounded-full bg-gradient-to-r from-theme-purple via-theme-cyan to-theme-pink" />
          <ul className="flex flex-wrap gap-2">
            {service.technologiesList.map((tech) => (
              <li key={tech} className="px-3 py-1.5 rounded-full border border-gray-200 bg-white text-sm font-semibold text-theme-blue">
                {tech}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Technologies Section */}
      {service.technologies?.length > 0 && (
        <section id="stack" className="container mx-auto px-5 py-16 border-t border-gray-100">
          <SectionHeading kicker="Tech Stack">Technologies & Frameworks We Use</SectionHeading>
          <AccentCards items={service.technologies} />
        </section>
      )}

      {/* Deliverables Checklist Box */}
      {!service.hideStandardDeliverables ? (
      <section className="container mx-auto px-5 py-8">
        <div className="rounded-2xl border border-theme-purple/20 bg-gradient-to-br from-light-theme-purple/30 via-white to-cyan-50/40 p-8 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-theme-purple mb-2 block">
                Standard Guarantee
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-theme-blue">
                What You Receive With Every {service.title} Project
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-theme-blue text-white rounded-full font-bold text-sm hover:bg-theme-purple transition-all shadow-md shrink-0"
            >
              Get a free scoped estimate
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {STANDARD_DELIVERABLES.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-xs">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  ✓
                </span>
                <span className="text-sm font-semibold text-theme-blue">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      ) : null}

      {/* Process Section */}
      {service.process?.length > 0 && (
        <section id="process" className="relative py-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-theme-purple/10 via-white to-theme-pink/10" />
          <div className="container mx-auto px-5 relative">
            <SectionHeading kicker="Process">
              {service.processHeading || "How We Build & Ship"}
            </SectionHeading>
            <ol className={service.processLayout === "howto" ? "max-w-3xl list-decimal space-y-6 pl-6" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"}>
              {service.process.map((step, idx) => {
                const accent = accentAt(idx);
                return (
                  <li
                    key={step.title}
                    className={service.processLayout === "howto" ? "pl-2" : `relative p-6 rounded-2xl border overflow-hidden ${accent.card}`}
                  >
                    {service.processLayout === "howto" ? null : (
                      <span className={`inline-flex items-center justify-center w-11 h-11 rounded-xl text-white text-sm font-black mb-4 ${accent.bar}`}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-theme-blue mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 font-light leading-relaxed">{step.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      {/* Why Choose TheTriFusion Section */}
      <section id="why-us" className="container mx-auto px-5 py-16 border-t border-gray-100">
        <SectionHeading kicker="Advantage">
          {service.whyHeading ||
            `Why teams pick TheTriFusion for ${service.schemaServiceName || service.serviceType || service.title}`}
        </SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {(service.whyPoints?.length ? service.whyPoints : WHY_CHOOSE_POINTS).map((point, idx) => {
            const accent = accentAt(idx);
            return (
              <div
                key={point.title}
                className={`p-6 rounded-2xl border ${accent.card} flex flex-col justify-between`}
              >
                <div>
                  <div className="text-3xl mb-4">{point.icon}</div>
                  <h3 className="text-lg font-bold text-theme-blue mb-2">{point.title}</h3>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">{point.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Industries Section */}
      {service.industries?.length > 0 && (
        <section id="products" className="relative py-16 overflow-hidden scroll-mt-28">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-light-theme-purple" />
          <div className="container mx-auto px-5 relative">
            <SectionHeading kicker={service.industriesKicker || "Industries"}>
              {service.industriesHeading || "Industries We Specialize In"}
            </SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.industries.map((industry, idx) => {
                const accent = accentAt(idx);
                return (
                  <div
                    key={industry.title}
                    className={`rounded-2xl border overflow-hidden ${accent.card}`}
                  >
                    <div className={`px-5 py-3.5 flex items-center gap-3 ${accent.bar}`}>
                      <span className="w-8 h-8 rounded-lg bg-white/20 text-white text-xs font-black flex items-center justify-center shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-white font-bold text-sm sm:text-base leading-snug">
                        {industry.title}
                      </h3>
                    </div>
                    <p className="p-5 text-sm text-gray-600 font-light leading-relaxed line-clamp-5">
                      {industry.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Pricing & Timeline Estimates Box */}
      {service.hidePricingEstimates ? null : (
      <section id="pricing" className="container mx-auto px-5 py-16 border-t border-gray-100">
        <SectionHeading kicker="Investment">
          {service.pricingHeading ||
            `${service.schemaServiceName || service.serviceType || service.title} cost and timeline`}
        </SectionHeading>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="p-7 rounded-2xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-2">
                Starter MVP Range
              </span>
              <div className="text-3xl sm:text-4xl font-black text-theme-blue mb-2">
                {startingPrice ? `₹${Number(startingPrice).toLocaleString("en-IN")}` : "Custom Scope"}
                <span className="text-sm font-normal text-gray-500 ml-1">starting</span>
              </div>
              <p className="text-sm text-gray-600 font-light mb-6">
                {service.startingFromNote || "Includes discovery, UI design, core MVP build, and initial launch deployment."}
              </p>
            </div>
            <Link
              href="/pricing"
              className="w-full text-center py-3 rounded-xl border border-theme-purple text-theme-purple font-bold text-sm hover:bg-light-theme-purple transition-all"
            >
              See All Pricing Tiers →
            </Link>
          </div>

          <div className="p-7 rounded-2xl border border-theme-purple/30 bg-light-theme-purple/20 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-theme-purple block mb-2">
                Typical Delivery Timeline
              </span>
              <div className="text-3xl sm:text-4xl font-black text-theme-blue mb-2">
                {service.timelineLabel || "6 – 12 Weeks"}
              </div>
              <p className="text-sm text-gray-600 font-light mb-6">
                {service.timelineNote ||
                  "Phased weekly sprints with continuous staging access. Focused MVPs launch in 6–8 weeks; complex workflows in 10–12 weeks."}
              </p>
            </div>
            <a
              href={servicePrimaryHref(service)}
              className="w-full text-center py-3 rounded-xl bg-theme-purple text-white font-bold text-sm hover:bg-dark-theme-purple transition-all shadow-md"
            >
              Request Scoped Timeline →
            </a>
          </div>

          <div className="p-7 rounded-2xl border border-theme-cyan/30 bg-cyan-50/50 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-theme-cyan block mb-2">
                No Obligation Review
              </span>
              <div className="text-2xl sm:text-3xl font-black text-theme-blue mb-2">
                Written Estimate
              </div>
              <p className="text-sm text-gray-600 font-light mb-6">
                Share your requirements, mockups, or workflow notes. We return a written scope of work within 24 hours.
              </p>
            </div>
            <a
              href={servicePrimaryHref(service)}
              className="w-full text-center py-3 rounded-xl bg-theme-blue text-white font-bold text-sm hover:bg-theme-purple transition-all shadow-md"
            >
              Request a quote →
            </a>
          </div>
        </div>
      </section>
      )}

      {service.hidePricingEstimates ? null : <ServiceMidCta service={service} />}

      {/* Case Study / Proof Section */}
      {service.caseStudy && (
        <section className="container mx-auto px-5 py-12">
          <SectionHeading kicker="Proof">
            {service.caseStudy.heading ||
              (service.caseStudy.title
                ? `Client project: ${service.caseStudy.title}`
                : "Client project")}
          </SectionHeading>
          <div className="rounded-2xl border border-theme-purple/20 bg-light-theme-purple/20 p-6 md:p-8 max-w-3xl">
            <h3 className="text-xl font-bold text-theme-blue mb-3">
              {service.caseStudy.title}
            </h3>
            <p className="text-gray-600 font-light leading-relaxed mb-5">
              {service.caseStudy.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              {service.caseStudy.href && (
                <Link
                  href={canonicalInternalHref(service.caseStudy.href)}
                  className="inline-flex items-center text-theme-purple font-bold hover:underline"
                >
                  {service.caseStudy.hrefLabel || "Read more"} →
                </Link>
              )}
              {service.caseStudy.liveUrl && (
                <a
                  href={service.caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-theme-blue font-bold hover:underline"
                >
                  {service.caseStudy.liveLabel || service.caseStudy.liveUrl} →
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {service.softwareGuides?.length ? (
        <section id="ev-charging-software-guides" className="container mx-auto px-5 pb-8">
          <h2 className="text-xl font-bold text-theme-blue mb-4">EV charging software guides</h2>
          <ul className="max-w-3xl divide-y divide-gray-100 rounded-2xl border border-gray-100">
            {service.softwareGuides.map((item) => (
              <li key={item.href}>
                <Link href={canonicalInternalHref(item.href)} className="block px-5 py-4 hover:bg-light-theme-purple/30">
                  <span className="block font-semibold text-theme-blue">{item.title}</span>
                  <span className="mt-1 block text-sm font-light text-gray-600">{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {relatedGuides.length > 0 ? (
        <RelatedGuides
          guides={relatedGuides}
          heading="Guides for this service"
          kicker="Blog"
        />
      ) : relatedBlog ? (
        <section className="container mx-auto px-5 pb-8">
          <SectionHeading kicker="Insights">Technical Guides & Insights</SectionHeading>
          <Link
            href={`/blog/${relatedBlog.slug}`}
            className="block max-w-3xl p-6 rounded-2xl border border-gray-100 hover:border-theme-purple/40 transition-all shadow-xs"
          >
            <h3 className="text-xl font-bold text-theme-blue mb-2">
              {relatedBlog.title}
            </h3>
            <p className="text-sm text-gray-500 line-clamp-2">{relatedBlog.excerpt}</p>
          </Link>
        </section>
      ) : null}

      {service.coverageSections?.length ? (
        <section id="coverage" className="container mx-auto px-5 py-16 border-t border-gray-100">
          <div className="max-w-3xl space-y-12">
            {service.coverageSections.map((section) => (
              <div key={section.id || section.heading} id={section.id}>
                <h2 className="text-2xl md:text-3xl font-bold text-theme-blue mb-4">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-gray-600 font-light leading-relaxed mb-4 last:mb-0"
                  >
                    <InlineText text={paragraph} />
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* FAQs Section (Targeting Google PAA) */}
      {service.faqs?.length > 0 && (
        <section id="faq" className="container mx-auto px-5 py-16 border-t border-gray-100">
          <SectionHeading kicker="FAQ">
            {service.serviceType
              ? `Frequently Asked Questions About ${service.serviceType}`
              : `Frequently Asked Questions About ${service.title}`}
          </SectionHeading>
          {service.faqsExpanded ? (
            <div className="max-w-3xl space-y-6">
              {service.faqs.map((faq) => (
                <article key={faq.question}>
                  <h3 className="text-lg font-bold text-theme-blue mb-2">{faq.question}</h3>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">
                    <InlineText text={faq.answer} />
                  </p>
                </article>
              ))}
            </div>
          ) : (
          <div className="max-w-3xl divide-y divide-gray-100 border-y border-gray-100">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="w-full cursor-pointer list-none py-5 flex justify-between items-start gap-4 font-semibold text-theme-blue [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-bold">{faq.question}</h3>
                  <span
                    aria-hidden="true"
                    className="text-theme-purple text-xl leading-none flex-shrink-0 group-open:rotate-45 transition-transform"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 -mt-1 text-sm text-gray-600 font-light leading-relaxed pr-8">
                  <InlineText text={faq.answer} />
                </p>
              </details>
            ))}
          </div>
          )}
        </section>
      )}

      {(() => {
        const seen = new Set();
        const mergedLinks = [];
        // Prefer relatedLinks order, then hub boosts. Cap high enough that
        // GSC "Discovered" service URLs still appear on indexed hubs.
        for (const item of [...(service.relatedLinks || []), ...hubReferringLinks]) {
          const path = canonicalInternalHref(item.href);
          if (!isUsableServiceLink(path) || seen.has(path)) continue;
          seen.add(path);
          mergedLinks.push({
            ...item,
            href: path,
            title: item.title,
            text: item.text,
          });
          if (mergedLinks.length >= 10) break;
        }
        if (!mergedLinks.length) return null;
        return (
          <section id="related" className="container mx-auto px-5 py-16 border-t border-gray-100">
            <SectionHeading kicker="Related">Related services and client work</SectionHeading>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
              {mergedLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block h-full rounded-2xl border border-gray-100 p-5 hover:border-theme-purple/40"
                  >
                    <h3 className="text-lg font-bold text-theme-blue mb-2">{item.title}</h3>
                    {item.text ? (
                      <p className="text-sm text-gray-600 font-light leading-relaxed">{item.text}</p>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })()}

      {/* High Converting Bottom CTA Banner */}
      <section className="container mx-auto px-5 pb-24 md:pb-20">
        <div className="bg-gradient-to-r from-theme-blue via-theme-purple to-theme-cyan rounded-[2rem] p-10 md:p-14 text-center text-white relative overflow-hidden shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            {service.ctaHeading || `Ready to start ${service.title.toLowerCase()}?`}
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto font-light text-base sm:text-lg">
            {service.ctaText ||
              "Share the problem, the users, and the deadline. We will come back with a scoped next step from Jaipur."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={servicePrimaryHref(service)}
              className="inline-flex items-center px-8 py-3.5 bg-white text-theme-purple rounded-full font-bold hover:bg-light-theme-purple transition-colors shadow-lg"
            >
              {service.primaryCtaLabel || "Request a quote"}
            </a>
            <WhatsAppButton
              directLink
              message={
                service.whatsappMessage ||
                `Hi TheTriFusion, I need help with ${service.title}.`
              }
              className="inline-flex items-center px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-bold transition-colors"
              label="WhatsApp us"
            >
              WhatsApp us
            </WhatsAppButton>
          </div>
        </div>
      </section>
      <ServiceStickyMobileBar service={service} />
      </main>

      <Footer />
    </div>
  );
}
