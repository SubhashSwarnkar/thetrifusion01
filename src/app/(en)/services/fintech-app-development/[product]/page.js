import { notFound } from "next/navigation";
import FintechProductPage from "views/FintechProductPage";
import JsonLd from "components/JsonLd";
import {
  FINTECH_PRODUCT_SLUGS,
  getFintechProductBySlug,
} from "data/fintechProductPages";
import {
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
  serviceSchema,
  webPageSchema,
} from "lib/schema";
import { buildMetadata } from "lib/seoConfig";
import { getMarkdownGuidesForService } from "lib/blogMarkdown";
import { absoluteSiteUrl } from "config/site";

export function generateStaticParams() {
  return FINTECH_PRODUCT_SLUGS.map((product) => ({ product }));
}

export const dynamicParams = false;

export function generateMetadata({ params }) {
  const page = getFintechProductBySlug(params.product);
  if (!page) {
    return { title: "Not found", robots: { index: false, follow: true } };
  }
  return buildMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    path: page.path,
  });
}

export default function RoutePage({ params }) {
  const page = getFintechProductBySlug(params.product);
  if (!page) notFound();

  const pageUrl = absoluteSiteUrl(page.path);

  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd
        data={serviceSchema({
          name: page.h1,
          serviceType: page.serviceType,
          description: page.metaDescription,
          path: page.path,
          price: 99999,
          areaServed: [
            { "@type": "Country", name: "India" },
            { "@type": "City", name: "Jaipur" },
            { "@type": "AdministrativeArea", name: "Rajasthan" },
          ],
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Fintech", path: "/services/fintech-app-development" },
          { name: page.breadcrumbName, path: page.path },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: page.path,
          name: page.metaTitle,
          dateModified: page.contentUpdatedAt,
          aboutId: `${pageUrl}#service`,
        })}
      />
      <JsonLd data={faqSchema(page.faqs)} />
      <FintechProductPage
        slug={params.product}
        relatedGuides={getMarkdownGuidesForService(
          `fintech-app-development/${params.product}`,
          4
        )}
      />
    </>
  );
}
