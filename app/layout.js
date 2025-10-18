import "./globals.css";
import { Inter } from "next/font/google";
import Footer from "@/app/components/Footer";

export const metadata = {
  title: "Och AI – Advanced AI Image Editor | Gemini 2.5 Flash",
  description: "Och AI - Free AI image editor powered by Google Gemini 2.5 Flash. Edit, replace, and restyle photos with simple text prompts while preserving faces and scenes. Professional AI image editing made accessible.",
  keywords: [
    "och ai",
    "ochre ai", 
    "free ai",
    "AI image editor",
    "Google Gemini 2.5 Flash image editor",
    "free AI image editing",
    "AI photo editor",
    "text to image",
    "image to image"
  ],
  metadataBase: new URL("https://www.och.ai"),
  alternates: { canonical: "https://www.och.ai" },
  openGraph: {
    type: "website",
    url: "https://www.och.ai",
    title: "Och AI – Advanced AI Image Editor | Gemini 2.5 Flash",
    description: "Och AI - Free AI image editor powered by Google Gemini 2.5 Flash. Edit, replace, and restyle photos with simple text prompts while preserving faces and scenes. Professional AI image editing made accessible.",
    siteName: "Och AI",
    images: [
      { url: "/og/home.png", width: 1200, height: 630, alt: "Nanobanana AI image editor · Google Gemini 2.5 Flash" }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Och AI – Advanced AI Image Editor | Gemini 2.5 Flash",
    description: "Och AI - Free AI image editor powered by Google Gemini 2.5 Flash. Edit, replace, and restyle photos with simple text prompts while preserving faces and scenes. Professional AI image editing made accessible.",
    images: ["/og/home.png"],
  },
};

export default function RootLayout({ children }) {
  const inter = Inter({ subsets: ["latin"], display: "swap" });
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta property="og:image:alt" content="Nanobanana AI image editor · Google Gemini 2.5 Flash" />
        <meta name="twitter:image:alt" content="Nanobanana AI image editor · Google Gemini 2.5 Flash" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://www.och.ai/#website",
            "url": "https://www.och.ai",
            "name": "Och AI",
            "publisher": { "@id": "https://www.och.ai/#org" },
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://www.och.ai/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Och AI",
            "url": "https://www.och.ai/",
            "logo": "https://www.och.ai/og/home.png",
            "sameAs": [
              "https://x.com/", "https://github.com/"
            ]
          }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Och AI – Text-Based Photo Editor",
            "description": "Nanobanana AI image editor powered by Google Gemini 2.5 Flash image editor—edit with simple text prompts while preserving faces and scene.",
            "brand": { "@type": "Brand", "name": "Och AI" },
            "url": "https://www.och.ai/",
            "image": "https://www.och.ai/og/home.png",
            "offers": { "@type": "Offer", "price": "5", "priceCurrency": "USD", "availability": "https://schema.org/InStock" }
          }) }}
        />
      </head>
      <body className={`${inter.className} antialiased h-full`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
