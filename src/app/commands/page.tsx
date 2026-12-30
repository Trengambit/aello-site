import { CommandList } from "@/components/command-list";
import { DocIndex, DocSection, FeatureRows, NextSheet, SheetHero } from "@/components/docs";
import { commandGroups, commands, groups, version } from "@/content/aello";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commands",
  description:
    "Every aello subcommand on one sheet: blueprints, run, login and config, notes and mirrors, the session archive, and aello itself.",
  path: "/commands/",
  ogTitle: "aello — Commands",
});

const groupIds: Record<string, string> = {
  blueprints: "blueprints",
  run: "run",
  "login and config": "login-and-config",
  "across envs and desks": "envs-and-desks",
  "session archive": "session-archive",
  "aello itself": "aello-itself",
};

export default function CommandsPage() {
  return (
    <>
      <SheetHero
        sheet="A-01"
        name="Commands"
        title="Every command."
        lede={
          <>
            {commands.length} subcommands in {commandGroups.length} groups. <code>aello --help</code> lists the 21
            visible ones (plus clap&rsquo;s own <code>help</code>); <code>statusline</code> is hidden. With no arguments, <code>aello</code> opens the TUI; every
            command prints its own help with <code>--help</code>.
          </>
        }
        aside={
          <div className="docs-stat">
            <span className="micro">From aello {version}&rsquo;s own help</span>
            <p>
              <strong>{commands.length}</strong> subcommands
              <br />
              <strong>{commandGroups.length}</strong> groups
              <br />
              <strong>21</strong> shown in <code>aello --help</code> (plus <code>help</code>)
            </p>
          </div>
        }
      />

      <div className="shell docs-layout">
        <DocIndex
          items={[
            ...commandGroups.map((group) => ({
              id: groupIds[group.label],
              label: group.label,
            })),
            { id: "blueprint-notes", label: "Blueprint notes", n: "07" },
          ]}
        />

        <div className="docs-body">
          <CommandList />

          <DocSection
            id="blueprint-notes"
            n="07"
            title="The shape of a blueprint."
            note={
              <>
                The commands above are the surface. These are the five things a blueprint does once it
                exists. <code>aello --help</code> lists {commands.length - 1} commands;{" "}
                <code>statusline</code> is the hidden one; <code>aello --help</code> also lists clap&rsquo;s built-in <code>help</code>.
              </>
            }
          >
            <FeatureRows features={groups[0].features} />
          </DocSection>

          <NextSheet code="A-02" label="Inside" title="Inside a room" href="/inside/" />
        </div>
      </div>
    </>
  );
}
