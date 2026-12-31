import Link from "next/link";
import { DocIndex, DocSection, FeatureRows, NextSheet, SheetHero } from "@/components/docs";
import { groups, roles, syncSteps } from "@/content/aello";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Roles & sync",
  description:
    "aello's four roles — maintainer, contributor, local, standalone — what each scaffolds, what /sync does step by step, and what travels in the mirror.",
  path: "/roles/",
  ogTitle: "aello — Four roles. One repo.",
});

const identities: Record<string, string> = {
  maintainer:
    "Owns the repo and its docs. The first /sync creates the GitHub repo, private, when there is no origin.",
  contributor:
    "Logs its own CHANGELOG entry. Pushes when there is an origin; without one it commits and reports local only.",
  local: "Keeps the docs and the commit. Never pushes.",
  standalone: "A room and nothing else: no /sync, no mirror, only the .gitignore lines.",
};

const attrOrder: { key: "pushes" | "sync" | "owns" | "scaffolds"; label: string }[] = [
  { key: "pushes", label: "Pushes" },
  { key: "sync", label: "What /sync does" },
  { key: "owns", label: "Owns" },
  { key: "scaffolds", label: "Scaffolds when absent" },
];

export default function RolesPage() {
  const fleet = groups[2].features.filter((f) => !["Four roles", "/sync"].includes(f.title));

  return (
    <>
      <SheetHero
        sheet="A-03"
        name="Roles & sync"
        title={
          <>
            Four roles.
            <br />
            <span className="orange">One repo.</span>
          </>
        }
        lede={
          <>
            A role decides what an env writes into a project, what <code>/sync</code> does, and whether
            anything leaves the machine.
          </>
        }
        aside={
          <div className="docs-caution">
            <span className="micro">A role is not a permission level</span>
            <p>
              aello starts each new env with Claude Code permissions bypassed; an existing{" "}
              <code>settings.json</code> keeps what you set. Read{" "}
              <Link className="text-link" href="/#good-to-know">what that means</Link> before you run it.
            </p>
          </div>
        }
      />

      <div className="shell docs-layout">
        <DocIndex
          items={[
            { id: "roles", label: "The four roles" },
            { id: "sync", label: "What /sync does, in order" },
            { id: "fleet", label: "Scaffold, mirror, notes, handoff" },
          ]}
        />

        <div className="docs-body">
          <DocSection
            id="roles"
            n="01"
            title="Choose who owns the room."
            note="A role is not a permission level. It decides what a run scaffolds and how far /sync goes. All four roles add the same three .gitignore lines: .claude-env-*, *.HANDOFF.md and *.NOTE.md."
          >
            <div className="role-helper">
              <p>
                <span className="micro">Which one?</span> Starting the repo?{" "}
                <strong>maintainer.</strong> Adding to one with an origin? <strong>contributor.</strong> One
                machine, no remote? <strong>local.</strong> Just a room? <strong>standalone.</strong>
              </p>
            </div>
            <div className="role-grid">
              {roles.map((role) => (
                <article className={`role-plate role-plate--${role.name}`} key={role.name} id={role.name}>
                  <h3 className="role-name">{role.name}</h3>
                  <p className="role-identity">{identities[role.name]}</p>
                  <dl>
                    {attrOrder.map((attr) => (
                      <div key={attr.key}>
                        <dt>{attr.label}</dt>
                        <dd>{role[attr.key]}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </DocSection>

          <DocSection
            id="sync"
            n="02"
            title="What /sync does, in order."
            note={
              <>
                These are the maintainer&rsquo;s nine steps. In the docs step, contributor checks only
                CHANGELOG and does not deploy; it still mirrors, checks and commits (pushing with an
                origin). Local does the maintainer&rsquo;s list without fetch, pull or push; standalone has no{" "}
                <code>/sync</code>. A public repo holding the mirror stops the sync — use{" "}
                <code>--mirror-dir</code>. The pre-commit and pre-push hooks are a backstop for common forms,
                not a secret scanner.
              </>
            }
          >
            <ol className="sync-steps">
              {syncSteps.map((step, i) => (
                <li key={step.title}>
                  <span className="sync-step-n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="doc-inline-link">
              <Link className="link-arrow" href="/#sync">
                The same nine on the loop <span aria-hidden="true">→</span>
              </Link>
            </p>
          </DocSection>

          <DocSection
            id="fleet"
            n="03"
            title="Scaffold, mirror, notes, handoff."
            note="Everything that lets several rooms — and several desks — share one repo without sharing a setup."
          >
            <FeatureRows features={fleet} />
            <p className="doc-inline-link">
              <Link className="link-arrow" href="/#mirror">
                Mirror, in the loop <span aria-hidden="true">→</span>
              </Link>{" "}
              <Link className="link-arrow" href="/#next-desk">
                Next desk <span aria-hidden="true">→</span>
              </Link>
            </p>
          </DocSection>

          <NextSheet
            code="A-00"
            label="The loop"
            title="Back to the loop"
            href="/#loop"
            backHref="/#start"
            backLabel="Start here"
          />
        </div>
      </div>
    </>
  );
}
