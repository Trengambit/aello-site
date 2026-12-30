import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://aello.8thfloorhq.com/sitemap.xml",
    host: "https://aello.8thfloorhq.com",
  };
}
