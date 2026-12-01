"use client";

import { Suspense, useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID } from "lib/gtagConsent";
import { GOOGLE_ADS_ID, GTM_ID, META_PIXEL_ID } from "lib/trackingConfig";

/**
 * GA4 + GTM load via next/script afterInteractive (after Consent Mode v2
 * defaults in <head>) so page_views are not delayed until window.load.
 *
 * SPA page_views are owned by this component: config uses send_page_view:false,
 * then we send one explicit page_view on mount and on every pathname/search
 * change. That avoids double-counting the initial load from gtag config.
 *
 * GA4 Enhanced Measurement "Page changes based on browser history events"
 * must stay OFF for G-NSKGY1KSP4 — if left ON, App Router pushState navigations
 * would also emit page_view and duplicate these events. send_page_view:false
 * does not disable Enhanced Measurement history tracking.
 *
 * Meta Pixel stays on first interaction or an 8s fallback.
 * AdSense loads from the standard head snippet in SiteDocument, after consent defaults.
 */
const META_DELAY_MS = 8000;

function appendScript(src, attrs = {}) {
  const existing = document.querySelector(`script[src="${src}"]`);
  if (existing && existing.type !== "text/plain") return;
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  Object.entries(attrs).forEach(([key, value]) => {
    script.setAttribute(key, value);
  });
  document.head.appendChild(script);
}

function ensureGtagStub() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }
}

function buildPagePath(pathname, searchParams) {
  const path = pathname || "/";
  const search = searchParams?.toString();
  return search ? `${path}?${search}` : path;
}

function sendPageView(pagePath) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  ensureGtagStub();
  window.gtag("event", "page_view", {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
    send_to: GA_MEASUREMENT_ID,
  });
}

/**
 * Sends one page_view per distinct App Router URL (path + query).
 * Wrapped in Suspense because useSearchParams() can suspend in the App Router.
 */
function AnalyticsRouteListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPagePath = useRef("");

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const pagePath = buildPagePath(pathname, searchParams);
    if (pagePath === lastPagePath.current) return;
    lastPagePath.current = pagePath;
    sendPageView(pagePath);
  }, [pathname, searchParams]);

  return null;
}

function loadMetaPixel() {
  if (!META_PIXEL_ID || window.fbq) return;
  const fbq = function () {
    if (fbq.callMethod) {
      fbq.callMethod.apply(fbq, arguments);
    } else {
      fbq.queue.push(arguments);
    }
  };
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  appendScript("https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
}

function useDeferredMetaPixel() {
  useEffect(() => {
    let metaStarted = false;
    let metaTimer = 0;
    const startMeta = () => {
      if (metaStarted) return;
      metaStarted = true;
      window.clearTimeout(metaTimer);
      window.removeEventListener("pointerdown", startMeta);
      window.removeEventListener("keydown", startMeta);
      window.removeEventListener("scroll", startMeta);
      loadMetaPixel();
    };
    metaTimer = window.setTimeout(startMeta, META_DELAY_MS);
    window.addEventListener("pointerdown", startMeta, { once: true, passive: true });
    window.addEventListener("keydown", startMeta, { once: true });
    window.addEventListener("scroll", startMeta, { once: true, passive: true });

    return () => {
      window.removeEventListener("pointerdown", startMeta);
      window.removeEventListener("keydown", startMeta);
      window.removeEventListener("scroll", startMeta);
      window.clearTimeout(metaTimer);
    };
  }, []);
}

const gtagBootstrapId = GA_MEASUREMENT_ID || GOOGLE_ADS_ID;

const gtagInitHtml = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${
  GA_MEASUREMENT_ID
    ? `gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });`
    : ""
}
${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}
`.trim();

const gtmInitHtml = GTM_ID
  ? `
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
`.trim()
  : "";

export default function GoogleAnalytics() {
  useDeferredMetaPixel();

  return (
    <>
      {GTM_ID ? (
        <>
          <Script id="gtm-init" strategy="afterInteractive">
            {gtmInitHtml}
          </Script>
          <Script
            id="gtm-js"
            src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
            strategy="afterInteractive"
          />
        </>
      ) : null}

      {gtagBootstrapId ? (
        <>
          <Script
            id="gtag-js"
            src={`https://www.googletagmanager.com/gtag/js?id=${gtagBootstrapId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {gtagInitHtml}
          </Script>
        </>
      ) : null}

      {GA_MEASUREMENT_ID ? (
        <Suspense fallback={null}>
          <AnalyticsRouteListener />
        </Suspense>
      ) : null}
    </>
  );
}
