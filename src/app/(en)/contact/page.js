import Page from "views/ContactPage";
import JsonLd from "components/JsonLd";
import {
  breadcrumbSchema,
  contactPageSchema,
  localBusinessSchema,
} from "lib/schema";
import { pageMetadata } from "lib/seoConfig";

export const metadata = pageMetadata("/contact");

export default function RoutePage() {
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <JsonLd data={localBusinessSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Page />
    </>
  );
}
