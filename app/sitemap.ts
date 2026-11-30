import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://smfworks.com",
      lastModified: "2026-11-30",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://smfworks.com/privacy",
      lastModified: "2026-11-29",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
