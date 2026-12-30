"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "./icons";

type State = "idle" | "copied" | "error";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    let next: State = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "error";
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), next === "error" ? 3200 : 1800);
  }

  const visible = state === "copied" ? "Copied" : state === "error" ? "Press Ctrl+C" : label;

  return (
    <button type="button" className="copy-button" onClick={copy} aria-label={`${label}: ${text.split("\n")[0]}`}>
      {state === "copied" ? <Check /> : <Copy />}
      <span>{visible}</span>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? "Copied to clipboard" : state === "error" ? "Could not copy automatically. Select the command and copy it." : ""}
      </span>
    </button>
  );
}
