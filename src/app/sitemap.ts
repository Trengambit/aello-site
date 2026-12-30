import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://aello.8thfloorhq.com/",
      lastModified: new Date("2026-12-30T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://aello.8thfloorhq.com/commands/",
      lastModified: new Date("2026-12-30T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://aello.8thfloorhq.com/inside/",
      lastModified: new Date("2026-12-30T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://aello.8thfloorhq.com/roles/",
      lastModified: new Date("2026-12-30T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
