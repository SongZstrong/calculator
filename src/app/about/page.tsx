import JsonLd from "@/components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Learn how calculatewell.com approaches privacy-first calculators, step-by-step explanations, and everyday math guidance.",
  path: "/about",
  keywords: ["about calculatewell.com", "calculator site", "privacy first math tools"],
});

export default function AboutPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">About calculatewell.com</h1>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              calculatewell.com exists to make everyday calculations easier to finish without adding signup friction,
              cluttered dashboards, or opaque formulas. The focus is practical math that people actually need while
              budgeting, tipping, shopping, checking percentages, converting fractions, or comparing dates.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h2 className="text-xl font-semibold text-blue-800 mb-3">What the site publishes</h2>
                <p className="text-blue-700">
                  Browser-based calculators, plain-language math guides, and a dedicated date calculator page for
                  detailed time-span questions.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h2 className="text-xl font-semibold text-green-800 mb-3">How it is designed</h2>
                <p className="text-green-700">
                  Fast-loading pages, mobile-friendly layouts, transparent calculation steps, and privacy-first
                  messaging for everyday use.
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Editorial principles</h2>
              <ul className="space-y-2 text-gray-700 list-disc pl-5">
                <li>Prioritize everyday math over enterprise-style feature bloat.</li>
                <li>Explain formulas in language that matches the calculator output.</li>
                <li>Keep the site usable without accounts, paywalls, or distracting flows.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
