import React from "react";
import Link from "next/link";
import { canonicalInternalHref } from "lib/internalLinks";

/**
 * Early, prominent portfolio + guide links for high-intent service pages.
 * Only render verified, already-published hrefs passed from service data.
 */
export default function ServiceConversionProof({ proof }) {
  if (!proof?.items?.length) return null;

  return (
    <section
      id="verified-proof"
      aria-labelledby="verified-proof-heading"
      className="container mx-auto px-5 pb-10 scroll-mt-28"
    >
      <div className="max-w-5xl rounded-2xl border border-theme-purple/20 bg-gradient-to-br from-light-theme-purple/30 via-white to-cyan-50/60 p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-theme-purple mb-2">
          {proof.kicker || "Verified work"}
        </p>
        <h2
          id="verified-proof-heading"
          className="text-2xl sm:text-3xl font-black text-theme-blue tracking-tight mb-2"
        >
          {proof.heading || "Live proof and technical guides"}
        </h2>
        {proof.intro ? (
          <p className="text-gray-600 font-light leading-relaxed mb-5 max-w-3xl">
            {proof.intro}
          </p>
        ) : null}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none m-0 p-0">
          {proof.items.map((item) => {
            const href = canonicalInternalHref(item.href);
            const external = /^https?:\/\//i.test(item.href || "");
            const kindLabel =
              item.kind === "portfolio"
                ? "Case study"
                : item.kind === "module"
                  ? "Product"
                  : "Guide";
            const className =
              "block h-full rounded-xl border border-white bg-white p-4 hover:border-theme-purple/40 transition-colors shadow-sm";
            const body = (
              <>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-theme-purple mb-1.5">
                  {kindLabel}
                </span>
                <span className="block font-bold text-theme-blue mb-1">
                  {item.title}
                </span>
                {item.text ? (
                  <span className="block text-sm text-gray-600 font-light leading-relaxed">
                    {item.text}
                  </span>
                ) : null}
              </>
            );
            return (
              <li key={href}>
                {external ? (
                  <a
                    href={href}
                    className={className}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {body}
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {body}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
