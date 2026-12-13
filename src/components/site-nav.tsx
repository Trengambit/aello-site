"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { version } from "@/content/aello";

// The tmux status bar is the nav: pages are windows, the current one in orange.
const windows = [
  { href: "/", label: "0:features" },
  { href: "/commands/", label: "1:commands" },
  { href: "/roles/", label: "2:roles" },
  { href: "/inside/", label: "3:inside" },
];

const trim = (p: string) => p.replace(/\/+$/, "") || "/";

// The wordmark's flag: 8thFloorHQ's lemniscate, small, where tmux puts a window's flag.
function Lemniscate() {
  return (
    <svg viewBox="0 0 32 16" fill="none" aria-hidden="true" className="ml-[0.2em] inline-block h-[0.5em] w-[1em] text-secondary">
      <path
        d="M16 8C18.4 3.6 22 2 25 2C28.6 2 30.5 4.8 30.5 8C30.5 11.2 28.6 14 25 14C22 14 18.4 12.4 16 8C13.6 3.6 10 2 7 2C3.4 2 1.5 4.8 1.5 8C1.5 11.2 3.4 14 7 14C10 14 13.6 12.4 16 8Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteNav() {
  const current = trim(usePathname());
  return (
    <header className="sticky top-0 z-10 bg-primary font-mono text-[13px]/7 text-primary-foreground">
      <div className="mx-auto flex max-w-site flex-wrap items-center gap-x-5 px-4 md:px-8">
        <Link href="/" className="font-semibold focus-visible:outline-primary-foreground focus-visible:-outline-offset-2">
          aello
          <Lemniscate />
        </Link>
        <nav aria-label="Pages" className="flex flex-wrap gap-x-1 max-sm:order-3 max-sm:-mx-2 max-sm:w-full">
          {windows.map((w) => (
            <Link
              key={w.href}
              href={w.href}
              aria-current={trim(w.href) === current ? "page" : undefined}
              className="px-2 hover:underline focus-visible:outline-primary-foreground focus-visible:-outline-offset-2 aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground aria-[current=page]:focus-visible:outline-secondary-foreground"
            >
              {w.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex gap-4">
          <span className="max-sm:hidden">{version}</span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-site px-4 pt-5 pb-7 text-sm/[1.6] text-muted-foreground md:px-8">
        aello {version}. Content compiled from the
        binary&apos;s own help, hooks, skills and status line.
      </div>
    </footer>
  );
}
