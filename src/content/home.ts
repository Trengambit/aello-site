// Copy and sample data for the landing page. Facts live in ./aello.ts; sample
// values are the isolated demo config used for the screenshots, not a real repo.

export const heroRooms = [
  {
    name: "coder",
    plate: ".claude-env-coder/",
    command: "aello run coder",
    fields: [
      ["Model", "opus"],
      ["Role", "maintainer"],
      ["Persona", "coder"],
      ["Effort", "high"],
    ],
    status: ["Opus 5.5", "high", "ctx 16%", "5h 38% (4h12m)", "7d 41% (3d12h)"],
    note: null,
  },
  {
    name: "reviewer",
    plate: ".claude-env-reviewer/",
    command: "aello run reviewer",
    fields: [
      ["Model", "fable"],
      ["Role", "contributor"],
      ["Persona", "none"],
      ["Effort", "high"],
    ],
    status: ["Fable 5.1", "high", "ctx 74%", "5h 12%", "7d 62%"],
    note: "1 note waiting",
  },
];

export const tapePhrases = [
  "own config",
  "own hooks",
  "own skills",
  "own memory",
  "own status line",
  "own commits",
  "one shared login",
  "a handoff, 400 words or fewer",
  "the room, in git",
  "same room, another desk",
];

export const loopStations = [
  {
    n: "01",
    verb: "Blueprint",
    command: "aello add coder --model opus",
    line: "Name the agent; choose model, persona, role and effort. Defined once.",
    href: "#blueprint",
  },
  {
    n: "02",
    verb: "Env",
    command: "aello run coder",
    line: ".claude-env-coder/ appears in the repo. Claude Code launches inside it.",
    href: "#env",
  },
  {
    n: "03",
    verb: "Handoff",
    command: "/handoff",
    line: "A note of 400 words or fewer for whoever picks the room up next.",
    href: "#handoff",
  },
  {
    n: "04",
    verb: "Sync",
    command: "/sync",
    line: "Memory, docs, mirror, check, commit, push, deploy. The evening checkpoint.",
    href: "#sync",
  },
  {
    n: "05",
    verb: "Mirror",
    command: "claude-internal/coder/",
    line: "What the sync leaves behind: the room's state, tracked in the repo's git.",
    href: "#mirror",
  },
  {
    n: "06",
    verb: "Next desk",
    command: "aello pull",
    line: "Another clone gets the same room, with yesterday's handoff at boot.",
    href: "#next-desk",
  },
];

export const blueprintRows = [
  { name: "coder", model: "opus", effort: "high", role: "maintainer", persona: "coder" },
  { name: "reviewer", model: "fable", effort: "high", role: "contributor", persona: "none" },
  { name: "docs", model: "sonnet", effort: "medium", role: "local", persona: "coder" },
  { name: "scout", model: "haiku", effort: "low", role: "contributor", persona: "none" },
];

export const blueprintCommands = [
  "aello add coder    --model opus   --claude-md coder --role maintainer --effort high",
  "aello add reviewer --model fable  --claude-md none  --role contributor --effort high",
  "aello add docs     --model sonnet --claude-md coder --role local --effort medium",
  "aello add scout    --model haiku  --claude-md none  --role contributor --effort low",
];

export const envBlocks = [
  {
    label: "Login",
    title: "One login, every room.",
    body: "aello login runs claude setup-token once and stores the token — owner-only on Unix. Every env shares it; aello plan says which plan it is on. ANTHROPIC_API_KEY and shell auth variables are not passed on.",
  },
  {
    label: "Status line",
    title: "A line under the prompt.",
    body: "Model, effort, context and plan limits with reset times — amber at 70%, red at 90%; cache cold when the next prompt re-sends everything. It is set unless you already have your own status line.",
  },
  {
    label: "Notes",
    title: "Notes under the door.",
    body: "/note reviewer the auth change is ready for review writes reviewer.NOTE.md at the project root. A running session hears on its next prompt; a fresh one is told at boot. /note-read works the inbox; a tmux pane that waits rings the bell.",
  },
];

export const handoffNote = {
  file: "coder.HANDOFF.md",
  tag: "resume note",
  fields: [
    { label: "Goal", text: "What this session set out to do." },
    { label: "Done this session", text: "What changed, by commit subject." },
    { label: "Next", text: "What the next session should pick up." },
  ],
  facts: ["400 words or fewer", "no commit shas — subjects instead", "read at the next fresh boot → removed"],
};

export const syncSummary = [
  {
    title: "Preflight",
    body: "Confirm a git repo, the branch and a short status; with an origin, fetch and show ahead/behind. A maintainer without an origin checks gh auth now.",
  },
  {
    title: "Memory",
    body: "Add what the session taught, fix what is stale, delete what is wrong, keep the MEMORY.md index in sync.",
  },
  {
    title: "Docs",
    body: "Check CLAUDE.md, README, CHANGELOG and docs against the project itself — every command, file and key.",
  },
  {
    title: "Mirror",
    body: "Adopt what another desk changed, then copy skills, commands, memory, persona and the resume note into claude-internal/<name>/.",
  },
  {
    title: "Sensitive-content check",
    body: "Read everything about to be staged, mirror included; keys, tokens, logins and private links stop the sync. With an origin, confirm the repo is private before mirroring — a public repo that holds the mirror stops it.",
  },
  {
    title: "Stage by explicit path",
    body: "Never git add -A. Only this session's files, the docs, the mirror and aello's own scaffold — never inboxes, handoff notes, secrets or build output.",
  },
  {
    title: "Commit and push",
    body: "A plain message ending with an Env: <name> trailer; pull with rebase, then push. Never force, never --no-verify, never resolve a rebase conflict inside the sync.",
  },
  {
    title: "Live",
    body: "Run what ## Deploy in CLAUDE.md says. If nothing is live yet, report not live and finish.",
  },
  {
    title: "Report",
    body: "At most seven lines: branch, commit, push, live, docs touched, memory changes, and anything found but not fixed.",
  },
];

export const mirrorRows = [
  { path: "blueprint.toml", note: "Model, effort, role and persona kind. A launch writes it when missing; /sync keeps it current." },
  { path: "memory/", note: "The env's memory. Another desk's notes are never pruned." },
  { path: "skills/", note: "aello's skills as this desk writes them, plus your own." },
  { path: "commands/", note: "Merged; another desk's commands survive." },
  { path: "persona.CLAUDE.md", note: "The persona." },
  { path: "handoff.md", note: "The resume note, carried across." },
];

export const nextDeskSteps = [
  {
    kind: "this-desk",
    label: "This desk",
    title: "claude-internal/coder/",
    lines: ["/sync → aello mirror", "commit, then push"],
  },
  {
    kind: "repo",
    label: "The repo",
    title: "tracked in git",
    lines: ["the mirror travels with the branch"],
  },
  {
    kind: "next-desk",
    label: "Next desk",
    title: "aello pull → aello run coder",
    lines: [".claude-env-coder/ is placed from the mirror", "yesterday's handoff is at boot"],
  },
];

export const alsoItems = [
  {
    n: "A",
    title: "Archive & search.",
    body: "At session end, the SessionEnd hook archives the transcript to contextdb when Python 3.9+ runs it. aello search \"wireguard\" reads that archive, newest first, including strings nested in tool calls; aello prune 90 trims it by age; aello archive and unarchive retire and restore a whole env.",
  },
  {
    n: "B",
    title: "Personas.",
    body: "The bundled coder persona asks for minimal, correct changes and a reproduction before a fix. aello persona coder --from better.md replaces it — the blueprint becomes custom and run never overwrites it again.",
  },
  {
    n: "C",
    title: "Updates, docs, completions.",
    body: "aello update installs the newest release, checked against the release's SHA256SUMS — integrity, not a signature. aello docs prints the bundled guide; aello completions covers bash, zsh, fish, PowerShell and elvish.",
  },
  {
    n: "D",
    title: "Four roles.",
    body: "Maintainer, contributor, local, standalone: the role decides what an env writes, what /sync does, and whether anything leaves the machine.",
    href: "/roles/",
    cta: "Roles & sync",
  },
  {
    n: "E",
    title: "Compatible with 0.2.",
    body: "Same env dir name, .aello.toml, config keys, hook names, mirror layout and contextdb layout. A real 0.2 settings.json migrates in place; your edits, persona and user keys are kept; unedited seed notes are updated.",
  },
  {
    n: "F",
    title: "Every command.",
    body: "The whole surface on one sheet, grouped by what they do — from aello add to aello statusline. 22 subcommands, 21 listed in aello --help besides clap's own help; statusline is hidden.",
    href: "/commands/",
    cta: "Commands",
  },
];

export const truthItems = [
  {
    letter: "A",
    title: "Early release (0.3).",
    body: "Every push is tested on Linux and Windows. The macOS binaries are built and have not been run yet. Bugs and feedback go to GitHub Issues.",
  },
  {
    letter: "B",
    title: "Permissions are bypassed.",
    body: "A new env starts with Claude Code permissions bypassed: it edits, commits and pushes without asking (an existing settings.json keeps what you set). The guard stops accidents such as git add -A, force-push and --no-verify; it is not a security boundary.",
  },
  {
    letter: "C",
    title: "Repos become instructions.",
    body: "A repo's claude-internal/ mirror, inbox notes and resume notes become instructions to that agent. Pull and run only in repos you trust.",
  },
  {
    letter: "D",
    title: "Isolated means config.",
    body: "Own settings, hooks, skills, memory and status line; own commits. Not a sandbox, a separate user or a separate machine — every env shares one Claude login.",
  },
];

export const installNextSteps = [
  { cmd: "aello init", note: "login, plan, first blueprint" },
  { cmd: "aello add reviewer --model sonnet --role contributor", note: "or add another blueprint" },
  { cmd: "cd ~/my-project && aello run coder", note: "in a git repo; Claude launches in the room" },
];
