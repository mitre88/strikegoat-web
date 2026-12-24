import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://strikegoat-web.vercel.app";

  return [
    {
      url: base,
      lastModified: new Date("2026-04-15"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/privacy`,
      lastModified: new Date("2026-04-15"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${base}/data-protection`,
      lastModified: new Date("2026-04-15"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${base}/support`,
      lastModified: new Date("2026-04-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
