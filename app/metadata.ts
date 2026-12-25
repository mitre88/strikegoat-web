import type { Metadata } from "next";

export const socialImages = [
  {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Strike GOAT — Soccer Technique Analyzer",
  },
];

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Strike GOAT",
      images: socialImages,
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: socialImages },
  };
}
