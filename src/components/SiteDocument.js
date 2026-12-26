import GoogleAnalytics from "components/GoogleAnalytics";
import JsonLd from "components/JsonLd";
import Providers from "components/Providers";
import { CONSENT_DEFAULT_INLINE } from "lib/gtagConsent";
import { siteGraphSchema } from "lib/schema";
import { GTM_ID } from "lib/trackingConfig";

/** Shared <head> extras for every root layout. html/body stay in the layout file. */
export function SiteHead() {
  return (
    <>
      <link
        rel="preload"
        href="/fonts/poppins-400.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/poppins-700.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      <link rel="dns-prefetch" href="https://connect.facebook.net" />
      {/* Consent Mode v2 defaults must run before Analytics / GTM scripts. */}
      <script
        id="gtag-consent-default"
        dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_INLINE }}
      />
    </>
  );
}

export function SiteBody({ children }) {
  return (
    <>
      {GTM_ID ? (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
      ) : null}
      <GoogleAnalytics />
      <JsonLd data={siteGraphSchema()} />
      <Providers>{children}</Providers>
    </>
  );
}
