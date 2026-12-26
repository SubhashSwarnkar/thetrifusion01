import Page from "views/ServicesPage";
import JsonLd from "components/JsonLd";
import { services } from "data/servicesData";
import { fintechProductPages } from "data/fintechProductPages";
import { SERVICE_HUB_FAQS } from "data/serviceHub";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  localBusinessSchema,
} from "lib/schema";
import { pageMetadata } from "lib/seoConfig";
import { getLatestMarkdownGuides } from "lib/blogMarkdown";

export const metadata = pageMetadata("/services");

export default function RoutePage() {
  const serviceItems = services.map((service) => ({
    name: service.title,
    path: `/services/${service.slug}`,
  }));
  const fintechChildItems = fintechProductPages.map((page) => ({
    name: page.h1,
    path: page.path,
  }));

  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={itemListSchema({
          name: "IT and digital services",
          items: [...serviceItems, ...fintechChildItems],
        })}
      />
      <JsonLd data={faqSchema(SERVICE_HUB_FAQS)} />
      <Page relatedGuides={getLatestMarkdownGuides(4)} />
    </>
  );
}
