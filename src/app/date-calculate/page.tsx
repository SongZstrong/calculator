import DateCalculatorPage from "@/components/DateCalculatorPage";
import JsonLd from "@/components/JsonLd";
import {
  ORGANIZATION,
  SITE_LANGUAGE,
  SITE_TITLE,
  absoluteUrl,
  createBreadcrumbSchema,
  createPageMetadata,
} from "@/lib/site";

const DATE_CALCULATOR_DESCRIPTION =
  "Calculate the exact time between two dates with years, months, weeks, days, weekdays, weekends, hours, minutes, and seconds on calculatewell.com.";

const DATE_CALCULATOR_FAQS = [
  {
    question: "Can I include or exclude weekends?",
    answer: "The calculator shows both total days and a separate weekday versus weekend breakdown so you can interpret the result either way.",
  },
  {
    question: "How do I count down to a specific event?",
    answer: "Use today as the start date and the event date as the end date. The calculator will return the full time remaining.",
  },
  {
    question: "Does it handle leap years?",
    answer: "Yes. The calculation uses native date handling, so leap years are included automatically.",
  },
  {
    question: "Can I use it for business-day planning?",
    answer: "Yes. Review the weekday total when you need a business-day oriented estimate.",
  },
];

export const metadata = createPageMetadata({
  title: "Date Calculator",
  description: DATE_CALCULATOR_DESCRIPTION,
  path: "/date-calculate",
  keywords: [
    "date calculator",
    "days between dates",
    "date difference calculator",
    "time between dates",
    "countdown calculator",
  ],
});

export default function DateCalculatePage() {
  const pageUrl = absoluteUrl("/date-calculate");

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Date Calculator | ${SITE_TITLE}`,
    description: DATE_CALCULATOR_DESCRIPTION,
    url: pageUrl,
    inLanguage: SITE_LANGUAGE,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_TITLE,
      url: absoluteUrl("/"),
    },
  };

  const applicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "calculatewell.com Date Calculator",
    url: pageUrl,
    description: DATE_CALCULATOR_DESCRIPTION,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    inLanguage: SITE_LANGUAGE,
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION.name,
      url: ORGANIZATION.url,
    },
    featureList: [
      "Difference between two dates",
      "Weekday and weekend totals",
      "Years, months, weeks, and days breakdown",
      "Hours, minutes, and seconds totals",
      "Exact time span output",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DATE_CALCULATOR_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Date Calculator", path: "/date-calculate" },
  ]);

  return (
    <>
      <JsonLd data={webPageSchema} />
      <JsonLd data={applicationSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <DateCalculatorPage faqItems={DATE_CALCULATOR_FAQS} />
    </>
  );
}
