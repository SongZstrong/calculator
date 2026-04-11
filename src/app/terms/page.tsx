import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of service for calculatewell.com and the use of its calculators, guides, and site materials.",
  path: "/terms",
  robots: {
    index: false,
    follow: true,
  },
});

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Terms of Service
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Terms of Service for calculatewell.com</h2>
            
            <p className="text-gray-700 mb-4">
              Last updated: January 2025
            </p>

            <div className="space-y-6">
              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Acceptance of Terms</h3>
                <p className="text-gray-700">
                  By accessing and using calculatewell.com, you accept and agree to be bound by the terms and provision of this agreement.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Use License</h3>
                <p className="text-gray-700 mb-2">
                  Permission is granted to temporarily download one copy of the materials (information or software) on calculatewell.com for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc pl-6 text-gray-700">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to reverse engineer any software contained on calculatewell.com</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Disclaimer</h3>
                <p className="text-gray-700">
                  Our online calculators, converters, and content are provided &quot;as is&quot;, free of charge, and without any warranty or guarantee. Each tool is carefully developed and rigorously tested, and our content is well-sourced, but despite our best effort it is possible they contain errors. We are not to be held responsible for any resulting damages from proper or improper use of the service.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Limitations</h3>
                <p className="text-gray-700">
                  In no event shall calculatewell.com or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on calculatewell.com.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Accuracy of Materials</h3>
                <p className="text-gray-700">
                  The materials appearing on calculatewell.com could include technical, typographical, or photographic errors. calculatewell.com does not warrant that any of the materials on its website are accurate, complete, or current. calculatewell.com may make changes to the materials contained on its website at any time without notice.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Links</h3>
                <p className="text-gray-700">
                  calculatewell.com has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by calculatewell.com of the site.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Modifications</h3>
                <p className="text-gray-700">
                  calculatewell.com may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms of Service.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Governing Law</h3>
                <p className="text-gray-700">
                  These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Contact Information</h3>
                <p className="text-gray-700">
                  If you have any questions about these Terms of Service, please contact us through our website&apos;s contact form.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
