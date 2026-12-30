"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { commandGroups, commands } from "@/content/aello";

const GROUP_IDS: Record<string, string> = {
  blueprints: "blueprints",
  run: "run",
  "login and config": "login-and-config",
  "across envs and desks": "envs-and-desks",
  "session archive": "session-archive",
  "aello itself": "aello-itself",
};

// A usage line: flags in orange, brackets and pipes muted, and a line break
// allowed only after a pipe or between words, never inside a flag.
function Usage({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((token, i) => {
        if (/^\s+$/.test(token)) return token;
        if (token === "aello") {
          return (
            <span key={i} className="usage-muted">
              {token}
            </span>
          );
        }
        return (
          <span key={i} className="usage-token">
            {token.split(/(--?[a-z][\w-]*|[[\]|])/).map((part, j) => {
              if (/^--?[a-z]/.test(part)) {
                return (
                  <span key={j} className="usage-flag">
                    {part}
                  </span>
                );
              }
              if (part === "|") {
                return (
                  <Fragment key={j}>
                    <span className="usage-muted">|</span>
                    <wbr />
                  </Fragment>
                );
              }
              if (part === "[" || part === "]") {
                return (
                  <span key={j} className="usage-muted">
                    {part}
                  </span>
                );
              }
              return part;
            })}
          </span>
        );
      })}
    </>
  );
}

const byName = new Map(commands.map((c) => [c.name, c]));
const haystack = (name: string) => {
  const c = byName.get(name)!;
  return `${c.name} ${c.summary} ${c.usage}`.toLowerCase();
};

export function CommandList() {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const v = q.trim().toLowerCase();
  const hit = (name: string) => !v || haystack(name).includes(v);
  const shown = commands.filter((c) => hit(c.name)).length;

  // `/` focuses the filter, unless a modifier is held or a field has focus.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (target?.isContentEditable) return;
      e.preventDefault();
      input.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="commands">
      <div className="command-filter">
        <label htmlFor="command-q" className="filter-label">
          Filter
        </label>
        <div className="filter-field">
          <input
            id="command-q"
            ref={input}
            type="search"
            placeholder="run, --role, mirror"
            autoComplete="off"
            spellCheck={false}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setQ("");
                e.currentTarget.blur();
              }
            }}
          />
          {q ? (
            <button type="button" className="filter-clear" onClick={() => setQ("")}>
              Clear
            </button>
          ) : null}
        </div>
        <p className="filter-count" role="status" aria-live="polite">
          {v ? `${shown} of ${commands.length} commands` : `${commands.length} commands`}
        </p>
        <span className="filter-hint" aria-hidden="true">
          Press / to filter
        </span>
      </div>

      <nav className="group-jumps" aria-label="Command groups">
        {commandGroups.map((group) => (
          <a key={group.label} href={`#${GROUP_IDS[group.label]}`}>
            {group.label} <span>{group.commands.length}</span>
          </a>
        ))}
      </nav>

      {commandGroups.map((group) => {
        const visible = group.commands.some(hit);
        return (
          <section
            key={group.label}
            id={GROUP_IDS[group.label]}
            className="command-group"
            hidden={!visible}
            aria-labelledby={`group-${GROUP_IDS[group.label]}`}
          >
            <div className="command-group-head">
              <h2 id={`group-${GROUP_IDS[group.label]}`}>{group.label}</h2>
              <span className="command-group-count">
                {group.commands.length} {group.commands.length === 1 ? "command" : "commands"}
              </span>
            </div>
            <div className="command-rows">
              {group.commands.map((name) => {
                const c = byName.get(name)!;
                return (
                  <div key={name} id={name} className="command-row" hidden={!hit(name)}>
                    <a className="command-name" href={`#${name}`}>
                      <span className="command-aello">aello</span> {name}
                    </a>
                    <div className="command-detail">
                      <p className="command-summary">{c.summary}</p>
                      <p className="command-usage">
                        <Usage text={c.usage} />
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <div hidden={shown > 0} className="command-empty">
        <p>No command matches “{q.trim()}”.</p>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setQ("")}>
          Clear the filter
        </button>
      </div>
    </div>
  );
}
