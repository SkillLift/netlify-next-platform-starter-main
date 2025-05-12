export const metadata = {
    title: 'Terms & Conditions | Huge Bargains UK',
    description: 'Review the terms and conditions for using Huge Bargains UK website and participating in our promotions.',
  };
  
  export default function TermsAndConditionsPage() {
    return (
      <main className="max-w-4xl mx-auto px-4 py-12 text-gray-800">
        <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>
        <p className="text-sm text-gray-500 mb-8">Last Updated: 13/10/2023</p>
  
        <div className="space-y-6">
          <section>
            <h2 className="font-semibold text-lg mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing or using Huge Bargains UK ("the Site"), you agree to be bound by these Terms. 
              If you disagree with any part, you must discontinue use immediately.
            </p>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">2. Intellectual Property</h2>
            <ul className="list-disc list-inside">
              <li>All content (text, images, logos) is owned by us or our licensors</li>
              <li>Unauthorized reproduction, distribution, or modification is prohibited</li>
              <li>Giveaway assets are property of their respective brands</li>
            </ul>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">3. User Responsibilities</h2>
            <ul className="list-disc list-inside">
              <li>Do not engage in illegal activities or misuse the Site</li>
              <li>Prohibited: Spamming, hacking, or unauthorized data collection</li>
              <li>You must be 18+ to participate in giveaways</li>
            </ul>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">4. Disclaimers</h2>
            <ul className="list-disc list-inside">
              <li>Content provided "as is" without warranties</li>
              <li>We are not liable for third-party offers or services</li>
              <li>Giveaway winners are selected at sponsor's discretion</li>
            </ul>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">5. Limitation of Liability</h2>
            <p>
              We exclude liability for indirect or consequential damages. Our total liability is limited 
              to the maximum permitted under UK law.
            </p>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">6. Third-Party Links</h2>
            <p>
              We are not responsible for external sites. Review their terms separately. See our{' '}
              <a href="/privacy-policy" className="text-blue-600 hover:underline">
                Privacy Policy
              </a>{' '}
              for data handling details.
            </p>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">7. Giveaway Rules</h2>
            <ul className="list-disc list-inside">
              <li>UK residents only unless specified</li>
              <li>No purchase necessary for entry</li>
              <li>Winners notified via email within 7 days</li>
            </ul>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">8. Modifications</h2>
            <p>
              We may update these Terms at any time. Continued use after changes constitutes acceptance.
            </p>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">9. Governing Law</h2>
            <p>
              These Terms are governed by English law. Disputes will be resolved in UK courts.
            </p>
          </section>
  
          <section>
            <h2 className="font-semibold text-lg mb-2">10. Contact</h2>
            <p>
              For questions about these Terms, email{' '}
              <a
                href="mailto:support@hugebargainsuk.com"
                className="text-blue-600 hover:underline"
              >
                support@hugebargainsuk.com
              </a>
            </p>
          </section>
        </div>
      </main>
    );
  }