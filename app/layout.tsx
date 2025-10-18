import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import JsonLdRaw from "./components/JsonLdRaw";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Nano Banana – Advanced AI Image Editor | Gemini 2.5 Flash",
  description: "Nanobanana AI image editor powered by Gemini 2.5 Flash. Edit, replace, and restyle photos with simple prompts while preserving faces and scene.",
  keywords: [
    "nanobanana",
    "nano banana",
    "AI image editor",
    "Google Gemini 2.5 Flash image editor"
  ],
  metadataBase: new URL("https://www.och.ai"),
  alternates: { canonical: "https://www.och.ai" },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    viewportFit: "cover",
  },
  openGraph: {
    type: "website",
    url: "https://www.och.ai",
    title: "Nano Banana – Advanced AI Image Editor | Gemini 2.5 Flash",
    description: "Nanobanana AI image editor powered by Gemini 2.5 Flash. Edit, replace, and restyle photos with simple prompts while preserving faces and scene.",
    siteName: "Nano Banana",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "Nanobanana AI image editor · Google Gemini 2.5 Flash" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nano Banana – Advanced AI Image Editor | Gemini 2.5 Flash",
    description: "Nanobanana AI image editor powered by Gemini 2.5 Flash. Edit, replace, and restyle photos with simple prompts while preserving faces and scene.",
    images: ["/og/home.png"],
  },
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.och.ai/#org",
  "name": "Nano Banana",
  "url": "https://www.och.ai",
  "logo": { "@type": "ImageObject", "url": "https://www.och.ai/og/home.png" }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        <link rel="preconnect" href="https://nanobanana.ai" crossOrigin="anonymous" />
        <meta property="og:image:alt" content="Nanobanana AI image editor · Google Gemini 2.5 Flash" />
        <meta name="twitter:image:alt" content="Nanobanana AI image editor · Google Gemini 2.5 Flash" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://www.och.ai/#org",
                "name": "Nano Banana",
                "url": "https://www.och.ai",
                "logo": "https://www.och.ai/og/home.png"
              },
              {
                "@type": "WebSite",
                "@id": "https://www.och.ai/#website",
                "url": "https://www.och.ai",
                "name": "Nano Banana",
                "publisher": { "@id": "https://www.och.ai/#org" },
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": "https://www.och.ai/search?q={search_term_string}",
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@type": "WebApplication",
                "@id": "https://www.och.ai/#app",
                "name": "Nano Banana – AI Image Editor",
                "applicationCategory": "Multimedia",
                "operatingSystem": "Web",
                "url": "https://www.och.ai"
              }
            ]
          }) }}
        />
      </head>
      <body className={`${inter.className} antialiased h-full safe-area`}>
        {/* Entity JSON-LD provided via @graph in <head> */}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
