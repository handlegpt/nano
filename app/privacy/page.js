export const metadata = { 
  title: "Privacy Policy — Och AI",
  description: "Learn how Och AI protects your privacy and handles your data. Our comprehensive privacy policy covers data collection, usage, and your rights."
}

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto p-6 prose prose-lg">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      
      <p className="text-lg text-gray-600 mb-8">
        <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      <p className="text-lg mb-8">
        At Och AI, we are committed to protecting your privacy and ensuring the security of your personal information. 
        This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI image generation service.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
      
      <h3 className="text-xl font-medium mt-6 mb-3">1.1 Information You Provide</h3>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Account Information:</strong> Email address, username, and profile information when you create an account</li>
        <li><strong>Payment Information:</strong> Billing details processed securely through Stripe (we do not store credit card information)</li>
        <li><strong>Generated Content:</strong> Images and prompts you create using our service</li>
        <li><strong>Communications:</strong> Messages you send to our support team</li>
      </ul>

      <h3 className="text-xl font-medium mt-6 mb-3">1.2 Information We Collect Automatically</h3>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Usage Data:</strong> How you interact with our service, features used, and time spent</li>
        <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers</li>
        <li><strong>Session Data:</strong> Anonymous session cookies to track your credits and maintain your session</li>
        <li><strong>Log Data:</strong> Server logs including access times, pages viewed, and error information</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
      <ul className="list-disc pl-6 mb-4">
        <li>Provide, maintain, and improve our AI image generation services</li>
        <li>Process payments and manage your subscription</li>
        <li>Send you service-related communications and updates</li>
        <li>Provide customer support and respond to your inquiries</li>
        <li>Ensure the security and integrity of our platform</li>
        <li>Comply with legal obligations and enforce our terms of service</li>
        <li>Analyze usage patterns to improve our service quality</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. Information Sharing and Disclosure</h2>
      
      <h3 className="text-xl font-medium mt-6 mb-3">3.1 We Do Not Sell Your Data</h3>
      <p className="mb-4">We do not sell, trade, or rent your personal information to third parties.</p>

      <h3 className="text-xl font-medium mt-6 mb-3">3.2 Limited Sharing</h3>
      <p className="mb-4">We may share your information only in the following circumstances:</p>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Service Providers:</strong> With trusted third-party services (Stripe for payments, Supabase for data storage)</li>
        <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
        <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
        <li><strong>Consent:</strong> When you explicitly consent to sharing</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">4. Data Security</h2>
      <p className="mb-4">We implement industry-standard security measures to protect your information:</p>
      <ul className="list-disc pl-6 mb-4">
        <li>Encryption of data in transit and at rest</li>
        <li>Regular security audits and updates</li>
        <li>Access controls and authentication measures</li>
        <li>Secure data centers with physical security</li>
        <li>Employee training on data protection practices</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Your Rights and Choices</h2>
      <p className="mb-4">You have the following rights regarding your personal information:</p>
      <ul className="list-disc pl-6 mb-4">
        <li><strong>Access:</strong> Request a copy of your personal data</li>
        <li><strong>Correction:</strong> Update or correct inaccurate information</li>
        <li><strong>Deletion:</strong> Request deletion of your personal data</li>
        <li><strong>Portability:</strong> Export your data in a machine-readable format</li>
        <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
        <li><strong>Restriction:</strong> Limit how we process your data</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Data Retention</h2>
      <p className="mb-4">
        We retain your personal information only as long as necessary to provide our services and comply with legal obligations. 
        Generated images and associated data are typically retained for 30 days unless you request earlier deletion.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">7. International Data Transfers</h2>
      <p className="mb-4">
        Your information may be transferred to and processed in countries other than your own. 
        We ensure appropriate safeguards are in place to protect your data in accordance with applicable privacy laws.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">8. Children's Privacy</h2>
      <p className="mb-4">
        Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">9. Changes to This Policy</h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page 
        and updating the "Last updated" date. Your continued use of our service constitutes acceptance of the updated policy.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">10. Contact Us</h2>
      <p className="mb-4">
        If you have any questions about this Privacy Policy or our data practices, please contact us:
      </p>
      <ul className="list-disc pl-6 mb-8">
        <li><strong>Email:</strong> hello@och.ai</li>
        <li><strong>Website:</strong> https://och.ai</li>
      </ul>

      <div className="bg-gray-50 p-6 rounded-lg mt-8">
        <h3 className="text-lg font-semibold mb-3">Quick Summary</h3>
        <ul className="list-disc pl-6 text-sm">
          <li>We collect minimal data necessary to provide our AI image generation service</li>
          <li>We do not sell your personal information</li>
          <li>Your data is encrypted and securely stored</li>
          <li>You have full control over your data and can request deletion at any time</li>
          <li>We comply with applicable privacy laws and regulations</li>
        </ul>
      </div>
    </main>
  )
}
