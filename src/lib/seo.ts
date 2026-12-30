import type { Metadata } from "next";

export const SITE_URL = "https://aello.8thfloorhq.com";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
};

export function pageMetadata({ title, description, path, ogTitle }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: "aello",
      title: ogTitle ?? title,
      description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "aello — One repo. Many rooms. A working drawing of a repository with two rooms, coder and reviewer.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
      images: ["/og.png"],
    },
  };
}
