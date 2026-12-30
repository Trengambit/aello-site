import Link from "next/link";
import { DocIndex, DocSection, FeatureRows, NextSheet, SheetHero } from "@/components/docs";
import { StatusLine } from "@/components/status-line";
import {
  configKeys,
  envDir,
  envSettingGroups,
  groups,
  hooks,
  projectRoot,
  skills,
  statusLine,
} from "@/content/aello";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Inside a room",
  description:
    "What is in an aello env: the directory, what every launch sets, the seven hooks, the four skills and the status line.",
  path: "/inside/",
  ogTitle: "aello — Inside a room",
});

const states = [
  { label: "under 70%", tone: "plain", line: ["Opus 5.5", "high", "ctx 16%", "5h 38% (4h12m)", "7d 41% (3d12h)"] },
  { label: "from 70% — amber", tone: "warn", line: ["Opus 5.5", "high", "ctx 74%", "5h 38% (4h12m)", "7d 86% (2d04h)"] },
  { label: "from 90% — red", tone: "hot", line: ["Opus 5.5", "high", "ctx 91%", "5h 38% (4h12m)", "7d 86% (2d04h)", "cache cold"] },
];

export default function InsidePage() {
  const trust = groups[1].features.find((f) => f.title === "Trust boundary")!;
  const kept = groups[1].features.filter((f) =>
    ["Persona", "Seeded memory", "A moved project"].includes(f.title),
  );

  return (
    <>
      <SheetHero
        sheet="A-02"
        name="Inside an env"
        title="Inside a room."
        lede={
          <>
            An env is a directory aello rewrites on every run, so a change reaches it on the next launch.
            This is what is in <code>.claude-env-coder/</code> — and what every launch sets.
          </>
        }
        aside={
          <div className="docs-caution">
            <span className="micro">Read this before you run</span>
            <p>
              A new env starts with Claude Code permissions bypassed (an existing settings.json keeps what
              you set). That is config isolation, not a sandbox. <Link className="text-link" href="/#good-to-know">The full truth →</Link>
            </p>
          </div>
        }
      />

      <div className="shell docs-layout">
        <DocIndex
          items={[
            { id: "directory", label: "The room directory" },
            { id: "settings", label: "What every launch sets" },
            { id: "hooks", label: "Seven hooks" },
            { id: "skills", label: "Four skills" },
            { id: "status", label: "The status line" },
            { id: "config", label: "The keys behind it" },
            { id: "kept", label: "Kept, not rewritten" },
          ]}
        />

        <div className="docs-body">
          <DocSection
            id="directory"
            n="01"
            title="The room directory."
            note={
              <>
                A selected view of the files a reader meets first. The env also holds{" "}
                <code>.aello-mirrored.json</code> (mirror-keeping roles), <code>.aello-adopted</code> and{" "}
                <code>.notes-seen</code>, and <code>inbox/</code> and <code>commands/</code> appear only once used.
                <code>claude-internal/</code> is a sibling at the repo root, not inside the env.
              </>
            }
          >
            <div className="sheet inventory-sheet docs-inventory">
              <div className="sheet-head inventory-head">
                <span className="micro">Inside a room</span>
                <code className="inventory-path">~/work/atlas/.claude-env-coder/</code>
                <span className="sheet-tag">Demo config · selected view</span>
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
                Rewritten on every run, so a change reaches every env on its next launch. Your own keys,
                persona and edits are kept; a seeded memory note is updated only while you have not edited
                it.
              </p>
            </div>

            <aside className="callout" aria-labelledby="trust-title">
              <span className="callout-label">Good to know</span>
              <div>
                <h3 id="trust-title">A guard against accidents.</h3>
                <p>{trust.body}</p>
              </div>
            </aside>
          </DocSection>

          <DocSection
            id="settings"
            n="02"
            title="What every launch sets."
            note={
              <>
                <code>settings.json</code> is reconciled on every run. Only aello&rsquo;s own hook groups
                are replaced; your keys and your own groups are kept. An unparseable file is left alone.
              </>
            }
          >
            <div className="settings-grid">
              {envSettingGroups.map((group) => (
                <article className="settings-block" key={group.label}>
                  <h3>{group.label}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </DocSection>

          <DocSection
            id="hooks"
            n="03"
            title={
              <>
                {hooks.length} hooks, in the order
                <br />a session meets them.
              </>
            }
            note="Seven hook scripts over six events. They run under Python 3.9+ (python3; python on Windows). Without Python, aello run warns and launches with no hooks or guard."
          >
            <ol className="hook-rail">
              {hooks.map((hook, i) => (
                <li key={`${hook.event}-${hook.script}`} className="hook-item">
                  <span className="hook-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="hook-main">
                    <div className="hook-meta">
                      <span className="hook-event">{hook.event}</span>
                      <code className="hook-script">{hook.script}</code>
                      {hook.matcher ? <span className="hook-matcher">{hook.matcher.replaceAll("|", " | ")}</span> : null}
                    </div>
                    <p>{hook.does}</p>
                  </div>
                </li>
              ))}
            </ol>
          </DocSection>

          <DocSection
            id="skills"
            n="04"
            title="Four skills."
            note={
              <>
                A standalone env gets the last three. An <code>.aello-keep</code> file beside a{" "}
                <code>SKILL.md</code> keeps your version; <code>.aello-nomirror</code> keeps one out of the
                mirror. A skill of your own, in its own folder, is mirrored and adopted by other desks.
              </>
            }
          >
            <div className="skill-list">
              {skills.map((skill) => (
                <article className="skill-item" key={skill.name}>
                  <div className="skill-head">
                    <h3>{skill.name}</h3>
                    <span className="skill-model">{skill.model}</span>
                  </div>
                  <p className="skill-who">Run by {skill.who}.</p>
                  <p>{skill.does}</p>
                </article>
              ))}
            </div>
          </DocSection>

          <DocSection
            id="status"
            n="05"
            title="One line under the prompt."
            note="Rendered by aello statusline from Claude Code's JSON. Values shown are samples."
          >
            <div className="status-plate">
              <div className="status-plate-head">
                <span className="micro">Status line</span>
                <span className="micro">Sample value</span>
              </div>
              <StatusLine segments={statusLine.sample[0].split(" · ")} />
            </div>
            <div className="status-states">
              {states.map((state) => (
                <div className="status-state" key={state.label}>
                  <span className="status-state-label">{state.label}</span>
                  <StatusLine segments={state.line} />
                </div>
              ))}
            </div>
            <ul className="doc-list status-legend">
              {statusLine.legend.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                The 5-hour window appears only where the plan reports one. A window whose reset has passed
                is left out.
              </li>
            </ul>
            <p className="doc-inline-link">
              <a className="link-arrow" href="/commands/#statusline">
                statusline command <span aria-hidden="true">→</span>
              </a>
            </p>
          </DocSection>

          <DocSection
            id="config"
            n="06"
            title="The keys behind it."
            note="All of aello's own settings live in config.toml. aello config reads it with the token hidden, or sets one dotted key."
          >
            <ul className="doc-list">
              {configKeys.map((entry) => (
                <li key={entry.key}>
                  <code>{entry.key}</code> — {entry.note}
                </li>
              ))}
            </ul>
            <p className="doc-inline-link">
              <a className="link-arrow" href="/commands/#config">
                config command <span aria-hidden="true">→</span>
              </a>
            </p>
          </DocSection>

          <DocSection
            id="kept"
            n="07"
            title="Kept, not rewritten."
            note="Three parts of a room belong to the env — aello reads them, but never clobbers your edits."
          >
            <FeatureRows features={kept} />
          </DocSection>

          <NextSheet code="A-03" label="Roles & sync" title="Four roles. One repo." href="/roles/" />
        </div>
      </div>
    </>
  );
}
