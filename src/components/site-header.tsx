"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/aello";
import { ArrowDown, ArrowUpRight, Close, Menu } from "./icons";
import { Wordmark } from "./marks";

const NAV = [
  { href: "/#loop", label: "The loop", key: "loop" },
  { href: "/inside/", label: "Inside", key: "inside" },
  { href: "/commands/", label: "Commands", key: "commands" },
  { href: "/roles/", label: "Roles", key: "roles" },
];

const trim = (p: string) => p.replace(/\/+$/, "") || "/";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const current = trim(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }

    function onPointerDown(e: PointerEvent) {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    }

    function onResize() {
      if (window.innerWidth > 800) setOpen(false);
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const active = (key: string) => {
    if (key === "loop") return current === "/";
    return current === `/${key}`;
  };

  return (
    <header ref={headerRef} className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " menu-open" : ""}`}>
      <div className="shell site-header-inner">
        <Link className="site-logo" href="/" aria-label="aello — home">
          <Wordmark />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.key}
              className={item.key === "loop" ? "nav-loop" : undefined}
              href={item.href}
              aria-current={active(item.key) ? (item.key === "loop" ? "location" : "page") : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            className="site-nav-github"
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="aello on GitHub (opens in a new tab)"
          >
            GitHub
            <ArrowUpRight />
          </a>
        </nav>

        <div className="site-header-actions">
          <Link className="btn btn--solid btn--sm" href="/#install">
            Install
            <ArrowDown />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close /> : <Menu />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      <div id="site-menu" className="mobile-menu" hidden={!open}>
        <nav className="shell mobile-menu-inner" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active(item.key) ? (item.key === "loop" ? "location" : "page") : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowUpRight />
            </Link>
          ))}
          <a href={site.repo} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span>
              Source on GitHub <span className="sr-only">(opens in a new tab)</span>
            </span>
            <ArrowUpRight />
          </a>
          <a href={site.issues} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span>
              Issues &amp; feedback <span className="sr-only">(opens in a new tab)</span>
            </span>
            <ArrowUpRight />
          </a>
        </nav>
      </div>
    </header>
  );
}
