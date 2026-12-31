import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { InfinityMark } from "@/components/marks";
import { StatusLine } from "@/components/status-line";
import { Tape } from "@/components/tape";
import {
  envDir,
  groupCount,
  projectRoot,
  site,
  version,
} from "@/content/aello";
import {
  alsoItems,
  blueprintCommands,
  blueprintRows,
  envBlocks,
  handoffNote,
  heroRooms,
  installNextSteps,
  loopStations,
  mirrorRows,
  nextDeskSteps,
  syncSummary,
  tapePhrases,
  truthItems,
} from "@/content/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "aello — One repo. Many rooms.",
  description:
    "aello is a Rust CLI for Claude Code: define a blueprint once and give every agent its own settings, hooks, memory, status line and room in the same repo. Early release (0.3). Open source, MIT OR Apache-2.0.",
  path: "/",
  ogTitle: "aello — One repo. Many rooms.",
});

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "aello",
  description:
    "A Rust CLI for Claude Code that gives each agent its own isolated config dir, hooks, skills, memory and status line in one repository.",
  url: "https://aello.8thfloorhq.com",
  codeRepository: site.repo,
  sameAs: [site.repo, site.homepage],
  license: [
    "https://github.com/Trengambit/aello3/blob/main/LICENSE-MIT",
    "https://github.com/Trengambit/aello3/blob/main/LICENSE-APACHE",
  ],
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Linux, macOS, Windows",
  softwareVersion: version,
  author: { "@type": "Organization", name: "8thFloorHQ", url: site.homepage },
  isAccessibleForFree: true,
};

function RepoPlan() {
  return (
    <figure className="repo-figure" aria-labelledby="repo-caption">
      <div className="repo-sheet">
        <div className="plan-head">
          <span className="plan-code">A-00 / Plan 01</span>
          <span className="plan-meta">One repository · two rooms shown</span>
        </div>

        <div className="repo-boundary">
          <div className="repo-head">
            <div className="repo-label">
              <span className="micro">Repository</span>
              <span className="repo-path">~/work/atlas</span>
            </div>
            <p className="login-strip">
              <span className="login-key" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none">
                  <circle cx="5" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M7.6 8H14M11.5 8v2M13.3 8v1.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </span>
              <span>
                <strong>One shared login</strong>
                <span className="login-arrow" aria-hidden="true">
                  →
                </span>
                every room
              </span>
            </p>
          </div>

          <div className="plan-rooms">
            <Room room={heroRooms[0]} />
            <div className="plan-thread" aria-hidden="true">
              <span className="thread-line" />
              <span className="thread-arrow">←</span>
              <span className="thread-label">aello note coder</span>
            </div>
            <Room room={heroRooms[1]} />
          </div>

          <div className="plan-mirror">
            <span className="micro">Tracked mirror</span>
            <code className="mirror-path">claude-internal/</code>
            <span className="mirror-cell">coder/</span>
            <span className="mirror-cell">reviewer/</span>
            <span className="mirror-git">tracked in git</span>
            <span className="mirror-next">
              the next desk <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>

        <figcaption id="repo-caption" className="repo-caption">
          Fig. 01 — one repo, two rooms, one shared login, one mirror. A plan, not a screenshot; values are
          samples.
        </figcaption>
      </div>

      <dl className="title-block">
        <div>
          <dt>Status</dt>
          <dd>Early release (0.3)</dd>
        </div>
        <div>
          <dt>Needs</dt>
          <dd>Claude Code + a Claude plan</dd>
        </div>
        <div>
          <dt>Runs</dt>
          <dd>
            <a className="title-link" href="#good-to-know">
              Bypassed for new envs
            </a>
          </dd>
        </div>
        <div>
          <dt>Licence</dt>
          <dd>MIT OR Apache-2.0</dd>
        </div>
      </dl>
    </figure>
  );
}

function Room({ room }: { room: (typeof heroRooms)[number] }) {
  return (
    <article className={`plan-room${room.name === "coder" ? " plan-room--coder" : ""}`}>
      <div className="room-head">
        <span className="door-plate">{room.plate}</span>
        <span className="room-flag">room</span>
      </div>
      <div className="room-title">
        <span className="room-dot" aria-hidden="true" />
        <p className="room-name">{room.name}</p>
      </div>
      <dl className="room-fields">
        {room.fields.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="room-run">
        <span className="micro">run</span>
        <code>$ {room.command}</code>
      </div>
      <div className="room-status">
        <span className="micro">status line</span>
        <StatusLine segments={room.status} />
      </div>
      {room.note ? (
        <p className="room-note">
          <span className="note-dot" aria-hidden="true" />1 note waiting
        </p>
      ) : null}
    </article>
  );
}

function SectionEyebrow({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      {index ? <span className="eyebrow-index">{index}</span> : null}
      <span className="eyebrow-rule" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function LoopMap() {
  return (
    <section id="loop" className="loop-section section" aria-labelledby="loop-title">
      <div className="shell">
        <header className="section-head section-head--split">
          <div>
            <SectionEyebrow>The loop</SectionEyebrow>
            <h2 id="loop-title" className="section-title">
              One line.
              <br />
              <span className="orange">Six stops.</span>
            </h2>
          </div>
          <p className="section-lede">
            Every room starts as a blueprint and ends as a handoff. This is the whole way aello moves work
            through a repo: six stops, each a real command or skill. Then the next session starts it again.
          </p>
        </header>

        <ol className="loop-map">
          {loopStations.map((station) => (
            <li key={station.n}>
              <a className="station" href={station.href}>
                <span className="station-node">{station.n}</span>
                <span className="station-verb">{station.verb}</span>
                <code className="station-cmd">{station.command}</code>
                <span className="station-line">{station.line}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="loop-return">
          <span aria-hidden="true">↺</span> back to 01 — the next session
        </p>
      </div>
    </section>
  );
}

function BlueprintSection() {
  return (
    <section id="blueprint" className="stop stop--blueprint" aria-labelledby="blueprint-title">
      <div className="shell stop-grid stop-grid--blueprint">
        <div className="stop-copy">
          <SectionEyebrow index="01">Blueprint</SectionEyebrow>
          <h2 id="blueprint-title" className="section-title">
            Define the agent <span className="orange">once.</span>
          </h2>
          <p className="lede">
            A blueprint is a named agent in aello&rsquo;s <code>config.toml</code>: a model, a persona, a
            role and an effort. Add it once; place it in any project.
          </p>
          <p className="body-copy">
            Models take <code>opus</code>, <code>sonnet</code>, <code>haiku</code>, <code>fable</code>,{" "}
            <code>default</code> or a <code>claude-*</code> id; effort runs from <code>low</code> to{" "}
            <code>max</code>. <code>aello edit</code> changes a blueprint and lands at the env&rsquo;s next
            run; <code>--rename</code> moves its env dir, mirror and notes with it. <code>aello archive</code>{" "}
            retires one with its env, notes and transcripts; <code>aello unarchive</code> brings it back.
          </p>
          <div className="stop-links">
            <Link className="link-arrow" href="/commands/#blueprints">
              All {groupCount.blueprints} blueprint commands <ArrowUpRight />
            </Link>
            <a className="link-arrow" href={site.guide}>
              Read the guide <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="blueprint-side">
          <div className="code-plate command-plate">
            <div className="code-head">
              <span className="micro">Four blueprints, one config</span>
              <span className="code-tag">shell</span>
            </div>
            <pre>
              {blueprintCommands.map((line) => (
                <span className="command-line" key={line}>
                  <span className="prompt" aria-hidden="true">
                    $
                  </span>{" "}
                  {line}
                </span>
              ))}
            </pre>
          </div>

          <div className="sheet schedule-sheet">
            <div className="sheet-head">
              <span className="micro">Blueprint schedule</span>
              <span className="sheet-tag">Demo config · sample values</span>
            </div>
            <table className="schedule-table">
              <caption className="sr-only">Blueprint schedule from the demo configuration</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Model</th>
                  <th scope="col">Effort</th>
                  <th scope="col">Role</th>
                  <th scope="col">Persona</th>
                </tr>
              </thead>
              <tbody>
                {blueprintRows.map((row) => (
                  <tr key={row.name}>
                    <th scope="row">{row.name}</th>
                    <td data-label="Model">{row.model}</td>
                    <td data-label="Effort">{row.effort}</td>
                    <td data-label="Role">{row.role}</td>
                    <td data-label="Persona">{row.persona}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="sheet-foot">
              Blueprints live in <code>~/.config/aello/config.toml</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function EnvSection() {
  return (
    <section id="env" className="stop stop--env" aria-labelledby="env-title">
      <div className="shell">
        <header className="section-head section-head--split">
          <div>
            <SectionEyebrow index="02">Env</SectionEyebrow>
            <h2 id="env-title" className="section-title">
              A room of <span className="orange">its own.</span>
            </h2>
          </div>
          <p className="section-lede">
            <code>aello run coder</code> creates <code>.claude-env-coder/</code> in the repo and launches
            Claude Code with that directory as its config. Every env gets its own settings, hooks, skills,
            memory and status line — isolated from other envs and from your personal Claude Code setup.
          </p>
        </header>

        <div className="sheet inventory-sheet">
          <div className="sheet-head inventory-head">
            <span className="micro">Inside a room</span>
            <code className="inventory-path">~/work/atlas/.claude-env-coder/</code>
            <span className="sheet-tag">Selected view</span>
          </div>
          <div className="inventory-columns">
            <div>
              <p className="inventory-label">Inside the env</p>
              <ul className="file-list">
                {envDir.map((entry) => (
                  <li key={entry.path}>
                    <code>{entry.path.trim()}</code>
                    {entry.note ? <span>{entry.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="inventory-label">At the repo root</p>
              <ul className="file-list">
                {projectRoot.map((entry) => (
                  <li key={entry.path}>
                    <code>{entry.path.trim()}</code>
                    {entry.note ? <span>{entry.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="inventory-foot">
            Rewritten on every run, so a change reaches every env on its next launch. Your own keys, persona
            and edits are kept; a seeded memory note is updated only while you have not edited it.
          </p>
        </div>

        <div className="env-blocks">
          {envBlocks.map((block, i) => (
            <article className="env-block" key={block.label}>
              <span className="env-block-label">{block.label}</span>
              <h3>{block.title}</h3>
              <p>{block.body}</p>
              {i === 1 ? (
                <div className="status-sample">
                  <span className="micro">Sample value</span>
                  <StatusLine segments={["Opus 5.5", "high", "ctx 16%", "5h 38% (4h12m)", "7d 41% (3d12h)"]} />
                </div>
              ) : null}
            </article>
          ))}
        </div>

        <aside className="callout" aria-labelledby="env-truth-title">
          <span className="callout-label">Good to know</span>
          <div>
            <h3 id="env-truth-title">Isolated means config.</h3>
            <p>
              Own settings, hooks, skills, memory and status line; own commits authored as{" "}
              <code>coder &lt;coder@aello.local&gt;</code>. A new env starts with Claude Code
              permissions bypassed (an existing settings.json keeps what you set) — the guard is against accidents, not a security boundary. Use aello in
              repos you trust.
            </p>
          </div>
          <a className="callout-link" href="#good-to-know">
            Read this first <span aria-hidden="true">→</span>
          </a>
        </aside>

        <p className="section-cta">
          <Link className="link-arrow" href="/inside/">
            Inside a room <ArrowUpRight />
          </Link>
        </p>
      </div>
    </section>
  );
}

function HandoffSection() {
  return (
    <section id="handoff" className="stop stop--handoff" aria-labelledby="handoff-title">
      <div className="shell">
        <div className="handoff-panel">
          <div className="handoff-copy">
            <p className="eyebrow eyebrow--ink">
              <span className="eyebrow-index">03</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>Handoff</span>
            </p>
            <h2 id="handoff-title" className="handoff-title">
              One note.
              <br />
              400 words.
            </h2>
            <p className="handoff-lede">
              <code>/handoff</code> writes <code>&lt;name&gt;.HANDOFF.md</code> at the project root: the goal,
              what was done by commit subject, what comes next. The skill asks for 400 words or fewer; a hook
              checks the cap and the required sections as it is written. The next fresh{" "}
              <code>aello run &lt;name&gt;</code> boots with the note and removes the file.
            </p>
            <ul className="handoff-notes">
              <li>A headless <code>-p</code> run, a resume or a compact keeps the note for the next fresh interactive start.</li>
              <li>The TUI marks the row <code>handoff</code> until it is read.</li>
            </ul>
            <Link className="text-link text-link--ink" href="/inside/#skills">
              All four skills <span aria-hidden="true">→</span>
            </Link>
          </div>

          <figure className="note-figure">
            <div className="handoff-note">
              <div className="note-head">
                <code>{handoffNote.file}</code>
                <span className="note-tag">{handoffNote.tag}</span>
              </div>
              <dl className="note-fields">
                {handoffNote.fields.map((field) => (
                  <div key={field.label}>
                    <dt>{field.label}</dt>
                    <dd>{field.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="note-foot">
                {handoffNote.facts.map((fact) => (
                  <span key={fact}>{fact}</span>
                ))}
              </div>
            </div>
            <figcaption>Fig. 03 — the shape of the note, not a real session.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function SyncSection() {
  return (
    <section id="sync" className="stop stop--sync" aria-labelledby="sync-title">
      <div className="shell stop-grid stop-grid--sync">
        <div className="stop-copy stop-copy--sticky">
          <SectionEyebrow index="04">Sync</SectionEyebrow>
          <h2 id="sync-title" className="section-title">
            Nine steps.
            <br />
            <span className="orange">One command.</span>
          </h2>
          <p className="lede">
            <code>/sync</code> is the checkpoint at the end of a session: memory, docs, the mirror, a
            sensitive-content check, a commit, a push, and the deploy your <code>CLAUDE.md</code> names. It
            ends with a report of at most seven lines.
          </p>
          <p className="body-copy">
            These are the maintainer&rsquo;s nine steps. The blueprint&rsquo;s role decides how far the same
            command goes: contributor checks only CHANGELOG in the docs step and does not deploy; local never pushes; standalone has no{" "}
            <code>/sync</code>. The private-repo check applies where there is an origin; a maintainer&rsquo;s
            first sync creates one, private, when there is none.
          </p>
          <div className="stop-links">
            <Link className="link-arrow" href="/roles/">
              Four roles decide how far it goes <ArrowUpRight />
            </Link>
            <Link className="link-arrow" href="/roles/#sync">
              The full nine steps <ArrowUpRight />
            </Link>
          </div>
        </div>

        <ol className="sync-ledger">
          {syncSummary.map((step, i) => (
            <li key={step.title}>
              <span className="ledger-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function MirrorSection() {
  return (
    <section id="mirror" className="stop stop--mirror" aria-labelledby="mirror-title">
      <div className="shell stop-grid stop-grid--mirror">
        <div className="mirror-visual">
          <div className="sheet mirror-sheet">
            <div className="sheet-head mirror-head">
              <span className="micro">Tracked mirror</span>
              <code>claude-internal/coder/</code>
              <span className="sheet-tag mirror-tag">tracked in git</span>
            </div>
            <ul className="mirror-list">
              {mirrorRows.map((row) => (
                <li key={row.path}>
                  <code>{row.path}</code>
                  <p>{row.note}</p>
                </li>
              ))}
            </ul>
            <p className="mirror-union">
              <span className="micro">Union</span> a note only in the mirror is never deleted.
            </p>
          </div>
        </div>

        <div className="stop-copy">
          <SectionEyebrow index="05">Mirror</SectionEyebrow>
          <h2 id="mirror-title" className="section-title">
            The room,
            <br />
            <span className="orange">in git.</span>
          </h2>
          <p className="lede">
            <code>claude-internal/&lt;name&gt;/</code> is the env&rsquo;s tracked mirror. <code>/sync</code>{" "}
            writes it with <code>aello mirror</code>: skills, commands, memory, persona, the handoff and{" "}
            <code>blueprint.toml</code>. It is committed with the repo like any other file.
          </p>
          <p className="body-copy">
            Memory, commands and your own skills are unions: another desk&rsquo;s notes survive, and a
            deletion takes deleting on each desk. A fresh clone seeds the env from the mirror. On a public
            repo that holds the mirror, <code>/sync</code> stops before staging the mirror; send it to a separate git checkout —
            usually a private repo — with <code>aello edit coder --mirror-dir ~/private-notes</code>.
          </p>
          <aside className="callout callout--compact" aria-labelledby="mirror-truth-title">
            <span className="callout-label">Good to know</span>
            <div>
              <h3 id="mirror-truth-title">Mirrors are instructions.</h3>
              <p>
                A repo&rsquo;s <code>claude-internal/</code> mirror, inbox notes and resume notes become
                instructions to an agent running with permissions bypassed. Pull and run only in repos you
                trust.
              </p>
            </div>
          </aside>
          <a className="link-arrow" href={site.guide}>
            Read the mirror section in the guide <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function NextDeskSection() {
  return (
    <section id="next-desk" className="stop stop--next-desk" aria-labelledby="next-desk-title">
      <div className="shell">
        <header className="section-head section-head--split">
          <div>
            <SectionEyebrow index="06">Next desk</SectionEyebrow>
            <h2 id="next-desk-title" className="section-title">
              Another desk.
              <br />
              <span className="orange">Same room.</span>
            </h2>
          </div>
          <div className="section-lede">
            <p>
              A desk is a machine that runs aello. <code>git clone</code> the repo there, then{" "}
              <code>aello pull</code>: for every <code>claude-internal/&lt;name&gt;/</code> with a{" "}
              <code>blueprint.toml</code>, aello creates the blueprint and places the env from the mirror.{" "}
              <code>aello run coder</code> boots with yesterday&rsquo;s handoff.
            </p>
          </div>
        </header>

        <ol className="route">
          {nextDeskSteps.map((step) => (
            <li key={step.kind} className={`route-step route-step--${step.kind}`}>
              <span className="route-label">{step.label}</span>
              <code className="route-title">{step.title}</code>
              <ul>
                {step.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="next-copy">
          <p className="body-copy">
            Already have the env? <code>aello restore coder</code> adopts the pulled mirror into the existing
            room after pulling another desk&rsquo;s work, and keeps a differing persona while telling you how
            to take the mirror&rsquo;s. Notes cross machines too: name this machine with{" "}
            <code>aello config machine &lt;name&gt;</code>, then <code>aello note reviewer@vps</code> sends
            through the route in <code>config.toml</code> — any command that takes the note on stdin.
          </p>
          <div className="next-links">
            <a className="btn btn--ghost" href={site.guide}>
              Read the full day in the guide <ArrowUpRight />
            </a>
            <a className="link-arrow" href="#loop">
              Back to the loop <span aria-hidden="true">↺</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TuiSection() {
  return (
    <section id="tui" className="stop stop--tui" aria-labelledby="tui-title">
      <div className="shell">
        <header className="section-head section-head--split">
          <div>
            <SectionEyebrow>The front door</SectionEyebrow>
            <h2 id="tui-title" className="section-title">
              No arguments.
              <br />
              <span className="orange">The TUI.</span>
            </h2>
          </div>
          <p className="section-lede">
            <code>aello</code> with no arguments opens the TUI: your blueprints, where each is placed, the
            notes waiting. Run or resume a session, add or edit a blueprint, archive, pull, log in, update
            and read the docs — without typing a subcommand. It needs a terminal.
          </p>
        </header>

        <figure className="tui-figure">
          <div
            className="tui-frame"
            tabIndex={0}
            role="group"
            aria-label="aello TUI capture; on a narrow screen, scroll sideways to see the rest"
          >
            <picture>
              <source srcSet="/media/tui-home.webp" type="image/webp" />
              <img
                src="/media/tui-home.png"
                alt="The aello TUI for ~/work/atlas, showing all blueprints: ALL ENVS on the left (coder, reviewer and docs placed here; scout in handbook), ALL BLUEPRINTS on the right with coder selected, and coder's detail pane with its persona, mirror, sessions and a note."
                width={2304}
                height={1628}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <p className="tui-pan-hint" aria-hidden="true">
            Swipe sideways to see the rest →
          </p>
          <figcaption>
            Actual TUI — captured on aello 0.3.42, demo config. Sample data; session titles seeded. 140×34.
          </figcaption>
        </figure>

        <div className="tui-keys">
          <span className="micro">Keys</span>
          <ul className="tui-key-list">
            {[
              ["enter", "run"],
              ["r", "resume"],
              ["a", "add"],
              ["e", "edit"],
              ["d", "delete blueprint"],
              ["A", "archive"],
              ["F", "all / placed"],
              ["p", "pull"],
              ["L", "log in"],
              ["u", "update"],
              ["?", "docs"],
              ["q", "quit"],
              ["esc", "back / quit"],
              ["ctrl+c", "quit anywhere"],
            ].map(([key, label]) => (
              <li key={key}>
                <kbd>{key}</kbd>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AlsoSection() {
  return (
    <section id="more" className="stop stop--more" aria-labelledby="more-title">
      <div className="shell">
        <header className="section-head">
          <SectionEyebrow>Also in the room</SectionEyebrow>
          <h2 id="more-title" className="section-title">
            The rest of <span className="orange">the room.</span>
          </h2>
          <p className="section-lede">The loop is the spine, not the whole tool.</p>
        </header>
        <ul className="also-grid">
          {alsoItems.map((item) => (
            <li key={item.n} className="also-item">
              <span className="also-n" aria-hidden="true">
                {item.n}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.href ? (
                <Link className="link-arrow" href={item.href}>
                  {item.cta} <ArrowUpRight />
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function GoodToKnow() {
  return (
    <section id="good-to-know" className="truth" aria-labelledby="truth-title">
      <div className="shell truth-grid">
        <div className="truth-head">
          <SectionEyebrow>Good to know</SectionEyebrow>
          <h2 id="truth-title" className="section-title">
            A room is not
            <br />
            <span className="orange">a vault.</span>
          </h2>
          <p className="lede">
            aello calls envs isolated. That means isolated config, not contained code. Four things to know
            before you install.
          </p>
          <div className="truth-links">
            <a className="link-arrow" href={site.repo}>
              Source and issues on GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
        <ol className="truth-ledger">
          {truthItems.map((item) => (
            <li key={item.letter}>
              <span className="truth-letter" aria-hidden="true">
                {item.letter}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function InstallSection() {
  return (
    <section id="install" className="stop stop--install" aria-labelledby="install-title">
      <div className="shell">
        <header className="section-head section-head--split">
          <div>
            <SectionEyebrow>Install</SectionEyebrow>
            <h2 id="install-title" className="section-title">
              Bring it into
              <br />
              <span className="orange">the repo.</span>
            </h2>
          </div>
          <p className="section-lede">
            One line for <code>sh</code> — Linux, macOS or Git Bash. On Windows, use PowerShell; elsewhere,
            build from source. Then <code>aello init</code> (with no blueprints yet) logs in when no token is saved, asks which plan
            you are on, and makes the first blueprint.
          </p>
        </header>

        <div className="install-grid">
          <dl className="requirements">
            <div>
              <dt>Needs</dt>
              <dd>
                Claude Code, logged in with a Claude plan (Pro, Max, Ultra, Team or Enterprise); Python 3.9+
                for the hooks; git for <code>aello pull</code>, the roles that sync, and any run inside a git
                repo (aello asks it whether the env dir is committed); <code>gh</code> for <code>/sync</code>{" "}
                and the seeded pre-push hook&rsquo;s public-repo check. On Windows, Git for Windows (Git Bash)
                is also required: Claude Code runs the hooks and status line through it.
              </dd>
            </div>
            <div>
              <dt>Prebuilt</dt>
              <dd>
                Linux x86_64, Windows x86_64, and macOS arm64 and x86_64. Elsewhere, build from source.
              </dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                Early release (0.3). Tests run on Linux and Windows; the macOS binaries are built and not yet
                run by anyone.
              </dd>
            </div>
            <div>
              <dt>Licence</dt>
              <dd>MIT OR Apache-2.0.</dd>
            </div>
          </dl>

          <div className="install-panel">
            <div className="install-method">
              <div className="install-method-head">
                <h3>sh</h3>
                <span className="micro">Linux · macOS · Git Bash</span>
              </div>
              <div className="command-row">
                <pre>
                  <code>{site.installSh}</code>
                </pre>
                <CopyButton text={site.installSh} label="Copy install command" />
              </div>
            </div>
            <div className="install-method">
              <div className="install-method-head">
                <h3>PowerShell</h3>
                <span className="micro">Windows</span>
              </div>
              <div className="command-row">
                <pre>
                  <code>{site.installPs}</code>
                </pre>
                <CopyButton text={site.installPs} label="Copy PowerShell commands" />
              </div>
            </div>
            <div className="install-method">
              <div className="install-method-head">
                <h3>From source</h3>
                <span className="micro">Rust toolchain</span>
              </div>
              <div className="command-row">
                <pre>
                  <code>{site.installCargo}</code>
                </pre>
                <CopyButton text={site.installCargo} label="Copy cargo command" />
              </div>
            </div>
            <p className="install-foot">
              Already installed? <code>aello update</code> replaces the binary where it is. The sh installer
              (where a checksum tool is available) and <code>aello update</code> check the release&rsquo;s{" "}
              <code>SHA256SUMS</code> — integrity, not a signature.
            </p>
          </div>
        </div>

        <div className="next-steps">
          <p className="micro">Then, in a git repo</p>
          <ol>
            {installNextSteps.map((step) => (
              <li key={step.cmd}>
                <code>{step.cmd}</code>
                <span>{step.note}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="install-actions">
          <a className="btn btn--ghost" href={site.guide}>
            Read the guide <ArrowUpRight />
          </a>
          <a className="link-arrow" href={site.repo}>
            Source on GitHub <ArrowUpRight />
          </a>
          <a className="link-arrow" href={site.releases}>
            Releases <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

function StartHere() {
  return (
    <section id="start" className="start" aria-labelledby="start-title">
      <div className="shell start-grid">
        <div className="start-copy">
          <SectionEyebrow>Start here</SectionEyebrow>
          <h2 id="start-title" className="section-title start-title">
            Start with
            <br />
            <span className="orange">one room.</span>
          </h2>
          <p className="lede">
            Install aello, add a blueprint, run it in a repo you trust. When the session ends,{" "}
            <code>/handoff</code> and <code>/sync</code> write it down. Tomorrow the room opens on whichever
            desk pulls it.
          </p>
          <div className="start-actions">
            <a className="btn btn--solid" href="#install">
              Install aello <ArrowDown />
            </a>
            <a className="btn btn--ghost" href={site.guide}>
              Read the guide <ArrowUpRight />
            </a>
          </div>
          <p className="start-links">
            <a className="text-link" href={site.repo}>
              Source on GitHub <span aria-hidden="true">↗</span>
            </a>
            <span className="start-sep" aria-hidden="true">
              ·
            </span>
            <a className="text-link" href={site.issues}>
              Bugs and feedback <span aria-hidden="true">↗</span>
            </a>
            <span className="start-sep" aria-hidden="true">
              ·
            </span>
            <a className="text-link" href="#loop">
              Back to the loop <span aria-hidden="true">↺</span>
            </a>
          </p>
        </div>

        <div className="closing-mark">
          <div className="closing-mark-art">
            <InfinityMark className="closing-infinity" strokeWidth={0.85} trace title="aello infinity mark" />
          </div>
          <p className="closing-label">
            <span aria-hidden="true">↺</span> the loop closes
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell">
          <div className="hero-meta">
            <p className="hero-meta-left">
              <span className="meta-dot" aria-hidden="true" />
              Early release — 0.3
            </p>
            <p className="hero-meta-right">A Rust CLI for Claude Code</p>
          </div>

          <h1 id="hero-title" className="hero-title">
            <span className="sr-only">aello — </span>
            <span className="hero-title-line">One repo.</span>
            <span className="hero-title-line hero-title-line--accent">Many rooms.</span>
          </h1>

          <div className="hero-intro">
            <p className="hero-tagline">Isolated Claude Code environments, like venvs for AI agents.</p>
            <p className="hero-lede">
              aello is a local Rust CLI for Claude Code. Define a blueprint once — a name, a model, a persona,
              a role and an effort — then <code>aello run coder</code> places it in your repo as{" "}
              <code>.claude-env-coder/</code>, with its own config, hooks, skills, memory and status line, and
              launches Claude Code inside it. A second agent gets its own room in the same repo.
            </p>
          </div>

          <div className="hero-actions">
            <a className="btn btn--solid" href="#install">
              Install aello <ArrowDown />
            </a>
            <a className="btn btn--ghost" href="#loop">
              The loop <ArrowDown />
            </a>
            <a className="link-arrow" href={site.repo}>
              Source on GitHub <ArrowUpRight />
            </a>
          </div>

          <RepoPlan />
        </div>
      </section>

      <Tape phrases={tapePhrases} />
      <LoopMap />
      <BlueprintSection />
      <EnvSection />
      <HandoffSection />
      <SyncSection />
      <MirrorSection />
      <NextDeskSection />
      <TuiSection />
      <AlsoSection />
      <GoodToKnow />
      <InstallSection />
      <StartHere />
    </>
  );
}
