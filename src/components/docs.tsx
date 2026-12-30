import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "./icons";

export type Feature = { title: string; body: string; since?: string };

export function SheetHero({
  sheet,
  name,
  title,
  lede,
  aside,
}: {
  sheet: string;
  name: string;
  title: ReactNode;
  lede: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="docs-hero">
      <div className="docs-kicker">
        <span>
          Sheet {sheet} <span aria-hidden="true">/</span> {name}
        </span>
        <span>aello — early release 0.3</span>
      </div>
      <h1 className="docs-title">{title}</h1>
      <div className="docs-hero-row">
        <p className="docs-lede">{lede}</p>
        {aside ? <div className="docs-aside">{aside}</div> : null}
      </div>
    </header>
  );
}

export function DocIndex({
  items,
  backHref = "/#loop",
  backLabel = "Back to the loop",
}: {
  items: { id: string; label: string; n?: string }[];
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <aside className="docs-index" aria-label="On this sheet">
      <p className="micro">On this sheet</p>
      <nav aria-label="In-page sections">
        <ol>
          {items.map((item, i) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>
                <span className="docs-index-n" aria-hidden="true">
                  {item.n ?? String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <a className="docs-back" href={backHref}>
        <span aria-hidden="true">←</span> {backLabel}
      </a>
    </aside>
  );
}

export function DocSection({
  id,
  n,
  title,
  note,
  children,
}: {
  id: string;
  n: string;
  title: ReactNode;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="doc-section" aria-labelledby={`${id}-title`}>
      <div className="doc-section-head">
        <span className="doc-num" aria-hidden="true">
          {n}
        </span>
        <h2 id={`${id}-title`} className="doc-title">
          {title}
        </h2>
      </div>
      {note ? <p className="doc-note">{note}</p> : null}
      {children}
    </section>
  );
}

export function FeatureRows({ features }: { features: Feature[] }) {
  return (
    <dl className="feature-rows">
      {features.map((feature) => (
        <div key={feature.title}>
          <dt>
            {feature.title}
            {feature.since ? <span className="feature-since">since {feature.since}</span> : null}
          </dt>
          <dd>{feature.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function NextSheet({
  code,
  label,
  title,
  href,
  backHref = "/#loop",
  backLabel = "Back to the loop",
}: {
  code: string;
  label: string;
  title: string;
  href: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="next-sheet">
      <span className="micro">
        Next sheet — {code} / {label}
      </span>
      <Link href={href} className="next-sheet-link">
        {title} <ArrowUpRight />
      </Link>
      <a className="link-arrow" href={backHref}>
        {backLabel} <span aria-hidden="true">↺</span>
      </a>
    </div>
  );
}
