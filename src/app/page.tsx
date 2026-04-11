import CalculatorClient from "@/components/CalculatorClient";
import JsonLd from "@/components/JsonLd";
import {
  ORGANIZATION,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_TITLE,
  absoluteUrl,
  createBreadcrumbSchema,
  createPageMetadata,
} from "@/lib/site";

export const metadata = createPageMetadata({
  description:
    "Use privacy-first online calculators for tip splitting, sales tax, discounts, percentages, fractions, and date math with instant results and step-by-step logic.",
  keywords: SITE_KEYWORDS,
  path: "/",
});

export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_TITLE,
    url: absoluteUrl("/"),
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION.name,
      url: ORGANIZATION.url,
    },
    inLanguage: SITE_LANGUAGE,
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    description: ORGANIZATION.description,
  };

  const applicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_TITLE} Calculator Suite`,
    url: absoluteUrl("/"),
    description:
      "A browser-based calculator suite for tips, bill splitting, percentages, discounts, tax, fractions, and date calculations.",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Tip and split bill calculator",
      "Percentage calculator",
      "Sales tax and discount calculator",
      "Fraction to decimal calculator",
      "Date calculator",
      "Step-by-step calculation breakdowns",
      "Local calculation history",
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Calculator Features",
    itemListElement: [
      "Tip & Split Bill Calculator",
      "Basic Math + Percentage",
      "Sales Tax & Discount",
      "Fraction to Decimal",
      "Date Calculator",
    ].map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
    })),
  };

  const breadcrumbSchema = createBreadcrumbSchema([{ name: "Home", path: "/" }]);

  return (
    <>
      <JsonLd data={websiteSchema} />
      <JsonLd data={organizationSchema} />
      <JsonLd data={applicationSchema} />
      <JsonLd data={itemListSchema} />
      <JsonLd data={breadcrumbSchema} />
      <CalculatorClient />
    </>
  );
}
