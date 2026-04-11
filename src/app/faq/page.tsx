import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/site";

const FAQ_ITEMS = [
  {
    question: "Do I need an account to use calculatewell.com?",
    answer: "No. The calculators are designed to work directly in the browser without signup or account creation.",
  },
  {
    question: "What calculators are available right now?",
    answer: "The main site covers tip splitting, basic math, percentage calculations, sales tax, discounts, fraction-to-decimal conversion, and a dedicated date calculator.",
  },
  {
    question: "Is my calculation data stored on a server?",
    answer: "The site positions itself as privacy-first and keeps optional history in the browser so everyday calculations can stay lightweight.",
  },
  {
    question: "Where can I learn the formulas behind the tools?",
    answer: "Use the blog for plain-language explainers and worked examples that support the calculators and related math topics.",
  },
  {
    question: "Where should I start if I only need one answer fast?",
    answer: "Start on the home page for everyday calculator tools, or go directly to the date calculator page for date-difference questions.",
  },
];

export const metadata = createPageMetadata({
  title: "FAQ",
  description:
    "Read answers about calculatewell.com calculators, privacy-first behavior, supported tools, and where to find formula explainers.",
  path: "/faq",
  keywords: ["calculator FAQ", "calculatewell.com FAQ", "privacy first calculator", "date calculator help"],
});

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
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
    { name: "FAQ", path: "/faq" },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Frequently Asked Questions</h1>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <p className="text-gray-600 mb-8 text-lg">
              Quick answers about calculatewell.com, the available calculators, and how the site handles privacy-first
              everyday math workflows.
            </p>

            <div className="space-y-8">
              {FAQ_ITEMS.map((item, index) => (
                <div
                  key={item.question}
                  className={index === FAQ_ITEMS.length - 1 ? "pb-1" : "border-b border-gray-200 pb-6"}
                >
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">{item.question}</h2>
                  <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-lg bg-blue-50 p-5">
              <p className="text-blue-900 font-medium">
                Calculator entry points:
                {" "}
                <Link className="underline" href="/">Home</Link>
                {" · "}
                <Link className="underline" href="/date-calculate">Date Calculator</Link>
                {" · "}
                <Link className="underline" href="/blog">Blog</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
