import { notFound, permanentRedirect } from "next/navigation";
import Page from "views/SolutionLandingPage";
import JsonLd from "components/JsonLd";
import {
  getSeoLandingBySlug,
  seoLandingPages,
} from "data/seoLandingPages";
import { getRelatedGuidesForSolution } from "data/blogData";
import { buildMetadata } from "lib/seoConfig";
import { isNoindexCitySolutionSlug } from "data/cityLandingRobots";
import {
  REDIRECTED_SOLUTION_SLUGS,
  solutionRedirectDestination,
} from "lib/solutionRedirects";
import {
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
  serviceSchema,
} from "lib/schema";

const CITY_BY_SLUG_SUFFIX = {
  ajmer: { city: "Ajmer", region: "Rajasthan" },
  bhilwara: { city: "Bhilwara", region: "Rajasthan" },
  jaipur: { city: "Jaipur", region: "Rajasthan" },
  jodhpur: { city: "Jodhpur", region: "Rajasthan" },
  kota: { city: "Kota", region: "Rajasthan" },
  udaipur: { city: "Udaipur", region: "Rajasthan" },
  delhi: { city: "Delhi", region: "Delhi" },
  mumbai: { city: "Mumbai", region: "Maharashtra" },
  bangalore: { city: "Bengaluru", region: "Karnataka" },
};

function solutionCity(page) {
  if (page?.serviceAreaCity) {
    return {
      city: page.serviceAreaCity,
      region: page.serviceAreaRegion || "Rajasthan",
    };
  }
  const suffix = String(page?.slug || "").split("-").pop();
  return CITY_BY_SLUG_SUFFIX[suffix] || null;
}

export function generateStaticParams() {
  return seoLandingPages
    .filter(
      (page) =>
        page.slug !== "online-store-development" &&
        !REDIRECTED_SOLUTION_SLUGS.has(page.slug) &&
        !isNoindexCitySolutionSlug(page.slug)
    )
    .map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }) {
  const redirected = solutionRedirectDestination(params.slug);
  if (redirected) {
    return { robots: { index: false, follow: true } };
  }

  const page = getSeoLandingBySlug(params.slug);

  if (!page) {
    return {
      title: "Solution Not Found | TheTriFusion",
      robots: { index: false, follow: true },
    };
  }

  return buildMetadata({
    title: page.title,
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...(page.secondaryKeywords || [])].join(
      ", "
    ),
    path: `/solutions/${page.slug}`,
    image: `/solutions/${page.slug}/opengraph-image`,
    // Non-Jaipur templated city landings: live but noindex (doorway risk).
    noIndex: isNoindexCitySolutionSlug(page.slug),
  });
}

export default function RoutePage({ params }) {
  const redirected = solutionRedirectDestination(params.slug);
  if (redirected) {
    permanentRedirect(`https://thetrifusion.in${redirected}`);
  }

  const page = getSeoLandingBySlug(params.slug);

  if (!page) {
    notFound();
  }

  const city = solutionCity(page);
  const isJaipurHq = city?.city === "Jaipur";

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: page.h1,
          description: page.metaDescription,
          path: `/solutions/${page.slug}`,
          ...(page.schema || {}),
          serviceType: page.schema?.serviceType || page.h1,
          ...(city
            ? {
                areaServed: [
                  { "@type": "City", name: city.city },
                  { "@type": "AdministrativeArea", name: city.region },
                  { "@type": "Country", name: "India" },
                ],
              }
            : {}),
        })}
      />
      {/* Jaipur HQ landings: same LocalBusiness node as home/contact (no invented geo/ratings). */}
      {isJaipurHq ? <JsonLd data={localBusinessSchema()} /> : null}
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: page.h1, path: `/solutions/${page.slug}` },
        ])}
      />
      <Page relatedGuides={getRelatedGuidesForSolution(page.slug, 6)} />
    </>
  );
}
