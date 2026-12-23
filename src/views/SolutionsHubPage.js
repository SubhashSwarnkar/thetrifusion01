"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Header from "parts/Header";
import Footer from "parts/Footer";
import Breadcrumbs from "components/Breadcrumbs";
import BrandTrustStrip from "components/BrandTrustStrip";
import { seoLandingPages, getSeoLandingBySlug } from "data/seoLandingPages";
import { REDIRECTED_SOLUTION_SLUGS } from "lib/solutionRedirects";

export default function SolutionsHubPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pages = seoLandingPages
    .filter(
      (raw) =>
        raw.slug !== "online-store-development" &&
        !REDIRECTED_SOLUTION_SLUGS.has(raw.slug)
    )
    .map((raw) => getSeoLandingBySlug(raw.slug))
    .filter(Boolean);

  return (
    <>
      <Header />
      <Breadcrumbs />
      <main className="bg-white overflow-hidden">
        <section className="!mb-0 relative pt-12 pb-16 md:pt-16 md:pb-20">
          <div className="absolute inset-0 bg-gradient-to-b from-light-theme-purple/40 via-white to-white -z-10" />
          <div className="container mx-auto px-5 max-w-4xl">
            <p className="text-theme-purple font-bold text-sm uppercase tracking-[0.2em] mb-4">
              Solutions
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-theme-blue tracking-tight leading-[1.1] mb-5">
              IT solutions from Jaipur for Rajasthan &amp; India
            </h1>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-2xl">
              Pick the path that matches your goal — website, ecommerce,
              fintech, digital marketing, MSP, or custom software — delivered
              from our Patrakar Colony studio in Jaipur.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/solutions/website-development-company-jaipur"
                className="inline-flex items-center px-7 py-3.5 bg-theme-purple text-white rounded-full font-bold shadow-lg shadow-theme-purple/20 hover:scale-[1.02] transition-transform"
              >
                Website development in Jaipur
              </Link>
              <Link
                href="/solutions/ecommerce-website-development"
                className="inline-flex items-center px-7 py-3.5 border-2 border-theme-blue/15 text-theme-blue rounded-full font-bold hover:border-theme-purple hover:text-theme-purple transition-colors"
              >
                Ecommerce from ₹25,000
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-7 py-3.5 border-2 border-theme-blue/15 text-theme-blue rounded-full font-bold hover:border-theme-purple hover:text-theme-purple transition-colors"
              >
                Get a free scoped estimate
              </Link>
              <Link
                href="/estimate"
                className="inline-flex items-center px-7 py-3.5 border-2 border-theme-blue/15 text-theme-blue rounded-full font-bold hover:border-theme-purple hover:text-theme-purple transition-colors"
              >
                Pricing calculator
              </Link>
            </div>
          </div>
        </section>

        <BrandTrustStrip />

        <section className="!mb-0 py-14 md:py-16 border-t border-gray-100">
          <div className="container mx-auto px-5 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-theme-blue mb-3">
              Jaipur HQ, Rajasthan service areas
            </h2>
            <p className="text-gray-600 font-light leading-relaxed mb-8 max-w-3xl">
              Trifusion Infotech Private Limited works from 5th Floor, Amoro
              Building, Patrakar Colony, Jaipur 302020. Bhilwara, Udaipur, Kota
              and Ajmer are service areas — remote delivery with weekly demos,
              not fake local storefronts. Start with the Jaipur or Rajasthan
              page that matches your brief.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  href: "/services",
                  label: "Software & app development services",
                },
                {
                  href: "/solutions/website-development-company-jaipur",
                  label: "Website development company in Jaipur",
                },
                {
                  href: "/solutions/ecommerce-website-development-jaipur",
                  label: "Ecommerce website development in Jaipur",
                },
                {
                  href: "/solutions/digital-marketing-company-jaipur",
                  label: "Digital marketing company in Jaipur",
                },
                {
                  href: "/solutions/fintech-app-development-jaipur",
                  label: "Fintech app development in Jaipur",
                },
                {
                  href: "/solutions/msp-managed-it-services",
                  label: "MSP managed IT services in Jaipur",
                },
                {
                  href: "/solutions/software-company-rajasthan",
                  label: "Software company in Rajasthan (incl. Bhilwara)",
                },
                {
                  href: "/services/erp-software-development",
                  label: "Custom ERP software development",
                },
                {
                  href: "/services/ev-charging-app-development",
                  label: "EV charging CMS & app development",
                },
                {
                  href: "/services/rpa",
                  label: "RPA services",
                },
                {
                  href: "/services/salesforce",
                  label: "Salesforce customisation from Jaipur",
                },
                {
                  href: "/solutions/ecommerce-website-development",
                  label: "Ecommerce website development in India",
                },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-xl border border-gray-100 px-5 py-4 text-theme-blue font-semibold hover:border-theme-purple hover:text-theme-purple transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="!mb-0 pb-20 md:pb-28">
          <div className="container mx-auto px-5 max-w-4xl">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-theme-blue">
                Browse all solutions
              </h2>
              <p className="text-sm text-gray-400 font-medium hidden sm:block">
                {pages.length} guides
              </p>
            </div>

            <ul className="divide-y divide-gray-100 border-y border-gray-100">
              {pages.map((page, index) => (
                <li key={page.slug}>
                  <Link
                    href={`/solutions/${page.slug}`}
                    className="group flex gap-5 sm:gap-8 py-6 sm:py-7 items-start hover:bg-gray-50/80 -mx-3 px-3 rounded-xl transition-colors"
                  >
                    <span className="text-sm font-bold text-theme-purple/70 tabular-nums pt-1 w-8 flex-shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-theme-blue group-hover:text-theme-purple transition-colors mb-1.5">
                        {page.h1}
                      </h3>
                      <p className="text-gray-500 font-light leading-relaxed line-clamp-2">
                        {page.outcomeLine || page.intro}
                      </p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {page.primaryKeyword}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1 text-theme-purple font-bold text-sm pt-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                      View
                      <svg
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="!mb-0 pb-24">
          <div className="container mx-auto px-5 max-w-4xl">
            <div className="rounded-[2rem] bg-theme-blue text-white px-8 py-12 md:px-12 md:py-14 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Not sure which solution fits?
              </h2>
              <p className="text-white/70 font-light mb-8 max-w-xl mx-auto">
                Share your goal and constraints — we&apos;ll recommend the right
                path and a realistic next step.
              </p>
              <Link
                href="/appointment"
                className="inline-flex items-center px-8 py-4 bg-theme-purple rounded-full font-bold hover:scale-[1.02] transition-transform"
              >
                Book a discovery call
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
