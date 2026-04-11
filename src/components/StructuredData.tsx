import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/site";

export default function StructuredData() {
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": SITE_TITLE,
    "url": absoluteUrl("/"),
    "description": SITE_DESCRIPTION,
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "url": absoluteUrl("/")
    },
    "sameAs": [
      absoluteUrl("/")
    ]
  });

  const calculatorToolData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": `${SITE_TITLE} Calculator Suite`,
    "applicationCategory": "CalculatorApplication",
    "operatingSystem": "Web Browser",
    "url": absoluteUrl("/"),
    "description": SITE_DESCRIPTION,
    "isAccessibleForFree": true,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Basic arithmetic operations",
      "Percentage calculations",
      "Change rate calculations",
      "Real-time results",
      "Mobile responsive"
    ]
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: structuredData
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: calculatorToolData
        }}
      />
    </>
  );
}
