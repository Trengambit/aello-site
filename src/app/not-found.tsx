import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "This room is empty",
  description: "The page you were looking for is not on the plan.",
  path: "/404/",
  ogTitle: "aello — This room is empty",
});

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="shell">
        <p className="eyebrow">
          <span className="eyebrow-index">404</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          <span>Off the plan</span>
        </p>
        <h1 className="not-found-title">
          This room
          <br />
          <span className="orange">is empty.</span>
        </h1>
        <p className="lede">
          The page you were looking for is not on the plan. It may have moved, or it may not have been a
          room at all.
        </p>
        <div className="not-found-actions">
          <Link className="btn btn--solid" href="/">
            Back to the loop <ArrowRight />
          </Link>
          <Link className="btn btn--ghost" href="/commands/">
            Commands
          </Link>
          <Link className="link-arrow" href="/inside/">
            Inside a room
          </Link>
        </div>
      </div>
    </section>
  );
}
