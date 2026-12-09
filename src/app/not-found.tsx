import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/term";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <PageHead eyebrow="404" title="Not found">
      <p className="max-w-[68ch]">
        No page here.{" "}
        <Link href="/" className="underline">
          Back to the features
        </Link>
        .
      </p>
    </PageHead>
  );
}
