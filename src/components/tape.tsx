"use client";

import { useState } from "react";
import { Pause, Play } from "./icons";
import { InfinityMark } from "./marks";

export function Tape({ phrases }: { phrases: string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`tape${paused ? " is-paused" : ""}`} aria-label="What every room has">
      <p className="sr-only">
        Every room has its own config, hooks, skills, memory, status line and commits. One shared login; a
        handoff of 400 words or fewer; the room, in git; the same room on another desk.
      </p>
      <div className="tape-window" aria-hidden="true">
        <div className="tape-track">
          {[0, 1].map((set) => (
            <div className="tape-set" key={set}>
              {phrases.map((phrase) => (
                <span className="tape-item" key={phrase}>
                  {phrase}
                  <InfinityMark className="tape-mark" strokeWidth={2.1} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="tape-pause"
        aria-pressed={paused}
        aria-label={paused ? "Play tape" : "Pause tape"}
        onClick={() => setPaused((v) => !v)}
      >
        {paused ? <Play /> : <Pause />}
        <span>{paused ? "Play tape" : "Pause tape"}</span>
      </button>
    </section>
  );
}
