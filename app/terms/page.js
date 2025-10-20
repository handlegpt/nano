export const metadata = { 
  title: "Terms of Service — Och AI",
  description: "Read our comprehensive terms of service for Och AI. Learn about your rights, responsibilities, and our service policies."
}

export default function Terms() {
  return (
    <main className="max-w-4xl mx-auto p-6 prose prose-lg">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      
      <p className="text-lg text-gray-600 mb-8">
        <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      <p className="text-lg mb-8">
        Welcome to Och AI! These Terms of Service ("Terms") govern your use of our AI image generation service 
        and website (collectively, the "Service") operated by Och AI ("we," "us," or "our").
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
      <p className="mb-4">
        By accessing or using our Service, you agree to be bound by these Terms and our Privacy Policy. 
        If you disagree with any part of these terms, you may not access the Service.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">2. Description of Service</h2>
      <p className="mb-4">
        Och AI provides AI-powered image generation services that allow users to create, edit, and enhance images 
        using artificial intelligence technology. Our Service includes:
      </p>
      <ul className="list-disc pl-6 mb-4">
        <li>AI image generation from text prompts</li>
        <li>Image editing and enhancement tools</li>
        <li>User account management and credit system</li>
        <li>Subscription and payment processing</li>
        <li>Customer support services</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. User Accounts and Registration</h2>
      
      <h3 className="text-xl font-medium mt-6 mb-3">3.1 Account Creation</h3>
      <p className="mb-4">
        To use certain features of our Service, you must create an account. You agree to:
      </p>
      <ul className="list-disc pl-6 mb-4">
        <li>Provide accurate, current, and complete information</li>
        <li>Maintain and update your account information</li>
        <li>Keep your password secure and confidential</li>
        <li>Accept responsibility for all activities under your account</li>
        <li>Notify us immediately of any unauthorized use</li>
      </ul>

      <h3 className="text-xl font-medium mt-6 mb-3">3.2 Account Termination</h3>
      <p className="mb-4">
        We reserve the right to suspend or terminate your account at any time for violation of these Terms 
        or for any other reason at our sole discretion.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">4. Acceptable Use Policy</h2>
      
      <h3 className="text-xl font-medium mt-6 mb-3">4.1 Permitted Uses</h3>
      <p className="mb-4">You may use our Service for lawful purposes only, including:</p>
      <ul className="list-disc pl-6 mb-4">
        <li>Creating original artwork and designs</li>
        <li>Generating images for personal or commercial projects</li>
        <li>Educational and research purposes</li>
        <li>Content creation for social media and marketing</li>
      </ul>

      <h3 className="text-xl font-medium mt-6 mb-3">4.2 Prohibited Uses</h3>
      <p className="mb-4">You agree NOT to use our Service to:</p>
      <ul className="list-disc pl-6 mb-4">
        <li>Generate illegal, harmful, or offensive content</li>
        <li>Create content that violates intellectual property rights</li>
        <li>Generate explicit, pornographic, or adult content</li>
        <li>Create content that promotes violence, hate speech, or discrimination</li>
        <li>Generate content that impersonates real people without consent</li>
        <li>Use the Service for any unlawful purpose</li>
        <li>Attempt to reverse engineer or hack our systems</li>
        <li>Resell or redistribute our Service without permission</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Content and Intellectual Property</h2>
      
      <h3 className="text-xl font-medium mt-6 mb-3">5.1 Your Content</h3>
      <p className="mb-4">
        You retain ownership of the images and content you generate using our Service, subject to the terms 
        of the underlying AI models and providers. You are responsible for ensuring your content complies with 
        applicable laws and these Terms.
      </p>

      <h3 className="text-xl font-medium mt-6 mb-3">5.2 Our Rights</h3>
      <p className="mb-4">
        We retain all rights to our Service, including but not limited to our software, algorithms, 
        user interface, and proprietary technology.
      </p>

      <h3 className="text-xl font-medium mt-6 mb-3">5.3 Third-Party Content</h3>
      <p className="mb-4">
        Our Service may incorporate third-party AI models and technologies. Your use of generated content 
        is subject to the terms and conditions of those third-party providers.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Payment and Billing</h2>
      
      <h3 className="text-xl font-medium mt-6 mb-3">6.1 Subscription Plans</h3>
      <p className="mb-4">
        We offer various subscription plans with different features and credit allocations. 
        Pricing and features are subject to change with notice.
      </p>

      <h3 className="text-xl font-medium mt-6 mb-3">6.2 Payment Processing</h3>
      <p className="mb-4">
        Payments are processed securely through Stripe. You agree to provide accurate payment information 
        and authorize us to charge your payment method for the selected subscription.
      </p>

      <h3 className="text-xl font-medium mt-6 mb-3">6.3 Refunds</h3>
      <p className="mb-4">
        Refunds are available for unused subscription periods within 14 days of purchase. 
        Contact hello@och.ai for refund requests.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">7. Privacy and Data Protection</h2>
      <p className="mb-4">
        Your privacy is important to us. Please review our Privacy Policy, which explains how we collect, 
        use, and protect your information when you use our Service.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">8. Disclaimers and Limitations</h2>
      
      <h3 className="text-xl font-medium mt-6 mb-3">8.1 Service Availability</h3>
      <p className="mb-4">
        We strive to provide reliable service, but we do not guarantee uninterrupted access. 
        The Service may be temporarily unavailable due to maintenance, updates, or technical issues.
      </p>

      <h3 className="text-xl font-medium mt-6 mb-3">8.2 No Warranties</h3>
      <p className="mb-4">
        THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, 
        INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, 
        AND NON-INFRINGEMENT.
      </p>

      <h3 className="text-xl font-medium mt-6 mb-3">8.3 Limitation of Liability</h3>
      <p className="mb-4">
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, 
        SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, 
        DATA, OR USE, ARISING FROM YOUR USE OF THE SERVICE.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">9. Indemnification</h2>
      <p className="mb-4">
        You agree to indemnify and hold harmless Och AI and its officers, directors, employees, and agents 
        from any claims, damages, or expenses arising from your use of the Service or violation of these Terms.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">10. Modifications to Terms</h2>
      <p className="mb-4">
        We reserve the right to modify these Terms at any time. We will notify users of material changes 
        via email or through the Service. Your continued use of the Service constitutes acceptance of the updated Terms.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">11. Termination</h2>
      <p className="mb-4">
        Either party may terminate this agreement at any time. Upon termination, your right to use the Service 
        ceases immediately, and we may delete your account and data in accordance with our Privacy Policy.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">12. Governing Law</h2>
      <p className="mb-4">
        These Terms are governed by and construed in accordance with applicable laws. Any disputes arising from 
        these Terms or your use of the Service will be resolved through binding arbitration.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">13. Contact Information</h2>
      <p className="mb-4">
        If you have any questions about these Terms of Service, please contact us:
      </p>
      <ul className="list-disc pl-6 mb-8">
        <li><strong>Email:</strong> hello@och.ai</li>
        <li><strong>Website:</strong> https://och.ai</li>
      </ul>

      <div className="bg-blue-50 p-6 rounded-lg mt-8">
        <h3 className="text-lg font-semibold mb-3">Key Points Summary</h3>
        <ul className="list-disc pl-6 text-sm">
          <li>Use our Service responsibly and in accordance with these Terms</li>
          <li>You own the content you generate, subject to third-party model terms</li>
          <li>We provide the Service "as is" without warranties</li>
          <li>We may modify these Terms with notice</li>
          <li>Contact us at hello@och.ai with any questions</li>
        </ul>
      </div>
    </main>
  )
}
