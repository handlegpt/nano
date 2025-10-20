export const metadata = { 
  title: "About Us — Och AI",
  description: "Learn about Och AI - the leading AI image generation platform. Discover our mission, technology, and commitment to empowering creativity with artificial intelligence."
}

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About Och AI</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Empowering creativity through advanced AI image generation technology. 
          We make professional-quality image creation accessible to everyone.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-semibold mb-6">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            At Och AI, we believe that creativity should be limitless. Our mission is to democratize 
            professional image generation by making cutting-edge AI technology accessible, affordable, 
            and easy to use for creators, businesses, and individuals worldwide.
          </p>
          <p className="text-gray-700">
            We're building the future where anyone can bring their imagination to life, regardless of 
            their technical skills or artistic background.
          </p>
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold mb-6">Our Vision</h2>
          <p className="text-gray-700 mb-4">
            To become the world's leading AI-powered creative platform, where millions of users 
            can express their ideas through stunning visual content generated in seconds.
          </p>
          <p className="text-gray-700">
            We envision a world where the barrier between imagination and creation is eliminated, 
            enabling unprecedented levels of creative expression and innovation.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-semibold text-center mb-12">What We Offer</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">AI Image Generation</h3>
            <p className="text-gray-600">
              Create stunning images from text descriptions using state-of-the-art AI models. 
              From photorealistic portraits to abstract art, the possibilities are endless.
            </p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Image Editing</h3>
            <p className="text-gray-600">
              Transform and enhance existing images with AI-powered editing tools. 
              Remove objects, change backgrounds, adjust styles, and more with precision.
            </p>
          </div>

          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Fast & Reliable</h3>
            <p className="text-gray-600">
              Generate high-quality images in seconds with our optimized infrastructure. 
              Built for speed, reliability, and scale to serve millions of users.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Technology</h2>
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-lg">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Advanced AI Models</h3>
              <p className="text-gray-700 mb-4">
                We leverage cutting-edge AI models including Stable Diffusion, DALL-E, and other 
                state-of-the-art image generation technologies to deliver exceptional results.
              </p>
              <ul className="list-disc pl-6 text-gray-700">
                <li>Multiple AI model options for different use cases</li>
                <li>Continuous model updates and improvements</li>
                <li>Custom fine-tuning for specific applications</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Robust Infrastructure</h3>
              <p className="text-gray-700 mb-4">
                Built on cloud-native architecture with enterprise-grade security and reliability. 
                Our platform scales automatically to meet demand.
              </p>
              <ul className="list-disc pl-6 text-gray-700">
                <li>99.9% uptime guarantee</li>
                <li>Global CDN for fast image delivery</li>
                <li>Secure data handling and privacy protection</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-semibold text-center mb-12">Who We Serve</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Content Creators</h3>
            <p className="text-sm text-gray-600">Bloggers, YouTubers, and social media influencers</p>
          </div>

          <div className="text-center p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Businesses</h3>
            <p className="text-sm text-gray-600">Marketing teams, agencies, and e-commerce</p>
          </div>

          <div className="text-center p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Educators</h3>
            <p className="text-sm text-gray-600">Teachers, students, and educational institutions</p>
          </div>

          <div className="text-center p-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Artists</h3>
            <p className="text-sm text-gray-600">Digital artists, designers, and creative professionals</p>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Quality First</h3>
            <p className="text-gray-600">
              We never compromise on quality. Every feature, every update, and every interaction 
              is designed to exceed expectations.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">User-Centric</h3>
            <p className="text-gray-600">
              Our users are at the heart of everything we do. We listen, learn, and continuously 
              improve based on your feedback.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-3">Innovation</h3>
            <p className="text-gray-600">
              We're constantly pushing the boundaries of what's possible with AI, 
              bringing you the latest and greatest in image generation technology.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Ready to Get Started?</h2>
        <p className="text-gray-600 mb-6">
          Join thousands of creators who are already using Och AI to bring their ideas to life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/generator" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Start Creating
          </a>
          <a 
            href="/contact" 
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-500">
        <p>Questions? Reach out to us at <a href="mailto:hello@och.ai" className="text-blue-600 hover:underline">hello@och.ai</a></p>
      </div>
    </main>
  )
}