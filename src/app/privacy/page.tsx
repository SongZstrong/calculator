import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for calculatewell.com covering cookies, browser storage, and service usage data.",
  path: "/privacy",
  robots: {
    index: false,
    follow: true,
  },
});

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Privacy Policy
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Privacy Policy for calculatewell.com</h2>
            
            <p className="text-gray-700 mb-6">
              This Policy applies as between you, the User of this Web Site and calculatewell.com, the owner and provider of this Web Site. This Policy applies to our use of any and all Data collected by us in relation to your use of the Web Site and any Services or Systems therein.
            </p>

            <div className="bg-blue-50 p-4 rounded mb-6">
              <p className="text-blue-800 font-semibold">
                TLDR; We use cookies and other browser storage to deliver our service and anonymously analyze the usage of our website in order to improve our services. Data entered in some calculators may be collected in an anonymous fashion and processed for the purposes of debugging and improving our service.
              </p>
            </div>

            <div className="space-y-6">
              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">1. Definitions and Interpretation</h3>
                <p className="text-gray-700 mb-3">In this Policy the following terms shall have the following meanings:</p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li><strong>&quot;Content&quot;</strong> means any text, graphics, images, audio, video, software, data compilations and any other form of information capable of being stored in a computer that appears on or forms part of this Web Site;</li>
                  <li><strong>&quot;Cookie&quot;</strong> means a small text file placed on your computer by calculatewell.com when you visit certain parts of this Web Site. This allows us to identify recurring visitors and to analyse their browsing habits within the Web Site.</li>
                  <li><strong>&quot;Data&quot;</strong> means collectively all information that you submit to the Web Site. This includes, but is not limited to information submitted using any of our Services or Systems;</li>
                  <li><strong>&quot;calculatewell.com&quot;</strong> means calculatewell.com, the owner and operator of this website;</li>
                  <li><strong>&quot;Service&quot;</strong> means collectively any online facilities, tools, services or information that calculatewell.com makes available through the Web Site either now or in the future;</li>
                  <li><strong>&quot;System&quot;</strong> means any online communications infrastructure that calculatewell.com makes available through the Web Site either now or in the future;</li>
                  <li><strong>&quot;User&quot; / &quot;Users&quot;</strong> means any third party that accesses the Web Site and is not employed by calculatewell.com and acting in the course of their employment;</li>
                  <li><strong>&quot;Web Site&quot;</strong> means the website that you are currently using (calculatewell.com) and any sub-domains of this site unless expressly excluded by their own terms and conditions.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">2. Data Collected</h3>
                <p className="text-gray-700">
                  We may collect information about your usage of the Service, as well as information about you, from emails, phone calls or letters that you send to us or from information you post on our Website. We only use this information in accordance with this privacy policy.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">3. Our Use of Data</h3>
                <div className="space-y-3">
                  <p className="text-gray-700">3.1 Any personal Data you might submit through the use of our tools may be retained in an anonymized form by calculatewell.com for as long as you use the Services and Systems provided on the Web Site.</p>
                  <p className="text-gray-700">3.2 Unless we are obliged or permitted by law to do so, and subject to Clause 4, your Data will not be disclosed to third parties.</p>
                  <p className="text-gray-700">3.3 Any or all of the above Data may be required by us from time to time in order to provide you with the best possible service and experience when using our Web Site. Specifically, Data may be used by us for the following reasons:</p>
                  <ul className="list-disc pl-6 text-gray-700">
                    <li>internal record keeping;</li>
                    <li>improvement of our products / services;</li>
                  </ul>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">4. Third Party Web Sites and Services</h3>
                <p className="text-gray-700">
                  calculatewell.com may, from time to time, employ the services of other parties for dealing with matters that may include, but are not limited to System maintenance, advertising and marketing. The providers of such services have access to certain personal Data provided by Users of this Web Site. Any Data used by such parties is used only to the extent required by them to perform the services that calculatewell.com requests.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">5. Changes of Business Ownership and Control</h3>
                <p className="text-gray-700">
                  calculatewell.com may, from time to time, expand or reduce its business and this may involve the sale of certain divisions or the transfer of control of certain divisions to other parties. Data provided by Users will, where it is relevant to any division so transferred, be transferred along with that division and the new owner or newly controlling party will, under the terms of this Policy, be permitted to use the Data for the purposes for which it was supplied by you.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">6. Controlling Access to your Data</h3>
                <div className="space-y-3">
                  <p className="text-gray-700">6.1 Wherever you are required to submit Data, you will be given options to restrict our use of that Data. This may include the following:</p>
                  <ul className="list-disc pl-6 text-gray-700">
                    <li>use of Data for direct marketing purposes;</li>
                    <li>sharing Data with third parties.</li>
                  </ul>
                  <p className="text-gray-700">6.2 With regard to &quot;Personal Information&quot; as defined by the California Consumer Privacy Act (CCPA), you have the option to completely opt out of giving us the right to &quot;sell&quot; such data to third parties.</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">7. Your Right to Withhold Information</h3>
                <div className="space-y-3">
                  <p className="text-gray-700">7.1 You may access certain areas of the Web Site without providing any Data at all. However, to use all Services and Systems available on the Web Site you may be required to submit data relevant to the service at hand, e.g. a calculator cannot calculate anything without input.</p>
                  <p className="text-gray-700">7.2 You may restrict your internet browser&apos;s use of Cookies. For more information see Clause 10 below.</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">8. Accessing your own Data</h3>
                <p className="text-gray-700">
                  Since we do not retain any personally identifiable data we do not and cannot offer any type of access to anonymized data stored on our end.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">9. Security</h3>
                <p className="text-gray-700">
                  Data security is of great importance to calculatewell.com and to protect your Data we have put in place suitable physical, electronic and managerial procedures to safeguard and secure Data collected online.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">10. Cookies</h3>
                <div className="space-y-3">
                  <p className="text-gray-700">10.1 calculatewell.com may set and access first-party Cookies on your computer, or use other local storage mechanisms of your browser. These Cookies and other locally stored data are integral to the services provided by the Web Site to you.</p>
                  <p className="text-gray-700">10.2 You can choose to enable or disable Cookies and local storage in your web browser. By default, your browser will accept Cookies, however this can be altered.</p>
                  <p className="text-gray-700">10.3 You may delete Cookies and other locally stored data, however you may lose any information that enables you to use the Web Site more efficiently.</p>
                  <p className="text-gray-700">10.4 The Web Site uses third-party Cookies as well. These Cookies are not integral to the services provided by the Web Site to you and may be blocked at your choosing via your internet browser&apos;s privacy settings.</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">11. Changes to this Policy</h3>
                <p className="text-gray-700">
                  calculatewell.com reserves the right to change this Privacy Policy as we may deem necessary from time to time or as may be required by law. Any changes will be immediately posted on the Web Site and you are deemed to have accepted the terms of the Policy on your first use of the Web Site following the alterations.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
