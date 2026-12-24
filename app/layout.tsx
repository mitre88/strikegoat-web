import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Strike GOAT — Train like a champion. Analyzed by AI.",
  description:
    "Strike GOAT uses your iPhone's LiDAR sensor and ARKit to analyze your soccer technique in real time. Get instant AI-powered feedback on your form, balance, and timing.",
  keywords: [
    "soccer technique analyzer",
    "football training app",
    "LiDAR soccer",
    "ARKit sports",
    "AI coaching",
    "soccer training iOS",
    "Strike GOAT",
    "iPhone Pro soccer",
  ],
  openGraph: {
    title: "Strike GOAT — Train like a champion. Analyzed by AI.",
    description:
      "Real-time LiDAR soccer technique analysis on iPhone Pro. 5 technique modes, AI coaching, skill scoring 0–100.",
    url: "https://strikegoat-web.vercel.app",
    siteName: "Strike GOAT",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Strike GOAT — Soccer Technique Analyzer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strike GOAT — Train like a champion. Analyzed by AI.",
    description:
      "Real-time LiDAR soccer technique analysis on iPhone Pro. AI coaching. Skill scoring. Progress tracking.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://strikegoat-web.vercel.app",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Strike Like the GOAT!",
  alternateName: "Strike GOAT",
  description:
    "Strike GOAT uses your iPhone's LiDAR sensor and ARKit to analyze your soccer technique in real time. Get instant AI-powered feedback on your form, balance, and timing.",
  operatingSystem: "iOS 18.0",
  applicationCategory: "SportsApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Alex Mitre",
    email: "vamosmexico2018.ahm@gmail.com",
  },
  inLanguage: ["en", "es", "fr", "pt", "zh"],
  requirements: "iPhone Pro with LiDAR sensor, iOS 18.0 or later",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <meta name="theme-color" content="#0A0A0A" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
