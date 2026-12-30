// Everything the reference pages show, in one place. Compiled from aello's
// help, hooks, skills and status line, and checked against the 0.3 source.
// `version` is the released version: update it together with a release.

export const version = "0.3.44";

export const site = {
  name: "aello",
  tagline: "Isolated Claude Code environments, like venvs for AI agents.",
  short:
    "aello gives each Claude Code agent its own config dir in your repo — its own settings, hooks, skills, memory and status line. Define a blueprint once and run it: several agents can work in one project without sharing a setup.",
  summary:
    "aello is a Rust CLI for Claude Code. You define blueprints once — a name, a model, a persona, a role. aello run <name> places one in the current project as .claude-env-<name>/, a Claude Code config dir of its own, and launches Claude in it. Several agents can work in one repo without sharing config, and each one's commits are authored as the blueprint.",
  requires:
    "Needs Claude Code and a Claude plan, plus Python 3.9+ for the hooks (python3; python on Windows). git is needed for aello pull and the roles that sync, and to run inside a git repo, where aello asks it whether the env dir is committed. On Windows, Git for Windows (Git Bash) is required too: Claude Code runs the hooks and status line through it; without it every hook fails silently. Without Python, aello run warns and launches with no hooks or guard. Prebuilt for Linux x86_64, Windows x86_64, and macOS arm64/x86_64 — the macOS binaries are built and not yet run by anyone. Elsewhere, build from source.",
  installSh:
    "curl -fsSL https://raw.githubusercontent.com/Trengambit/aello3/main/install.sh | sh",
  installPs:
    "curl.exe -fsSL --create-dirs -o $env:USERPROFILE\\.local\\bin\\aello.exe https://github.com/Trengambit/aello3/releases/latest/download/aello-x86_64-windows.exe\n[Environment]::SetEnvironmentVariable('Path', [Environment]::GetEnvironmentVariable('Path', 'User') + \";$env:USERPROFILE\\.local\\bin\", 'User')",
  installCargo: "cargo install --git https://github.com/Trengambit/aello3",
  repo: "https://github.com/Trengambit/aello3",
  issues: "https://github.com/Trengambit/aello3/issues",
  releases: "https://github.com/Trengambit/aello3/releases",
  guide: "https://github.com/Trengambit/aello3/blob/main/docs/guide.md",
  reference: "https://github.com/Trengambit/aello3/blob/main/docs/reference.md",
  skillsDoc: "https://github.com/Trengambit/aello3/blob/main/docs/skills.md",
  troubleshooting: "https://github.com/Trengambit/aello3/blob/main/docs/troubleshooting.md",
  homepage: "https://8thfloorhq.com",
  sibling: "https://image.8thfloorhq.com",
  license: "MIT OR Apache-2.0",
};

export type Feature = { title: string; body: string; since?: string };
export type FeatureGroup = {
  slug: string;
  title: string;
  lead: string;
  features: Feature[];
};

export const groups: FeatureGroup[] = [
  {
    slug: "blueprints",
    title: "Blueprints, envs and launching",
    lead: "Define an agent once, place it in any project, launch it from the CLI or the TUI.",
    features: [
      {
        title: "Blueprints",
        body: "A name, a model (opus, sonnet, haiku, fable, default, or a claude-* id), a persona (coder, none, custom, or a CLAUDE.md path), a role and an effort from low to max. add, list, edit and remove manage them; edit can rename a blueprint along with its env dir and mirror, or send the mirror to a separate git checkout — usually a private repo — which then serves that blueprint in one project.",
      },
      {
        title: "aello run",
        body: "Places the blueprint as .claude-env-<name>/ in the current directory and launches Claude in it, passing the blueprint's effort as --effort. Resume the latest session or one by id, run a single headless prompt with -p or --prompt, or pass flags through to claude. With one blueprint the name is optional. aello run --resume <name> resumes that blueprint's latest session. Only a standalone blueprint may run in your home folder; a non-standalone one is refused there unless its env is already placed. In a git repo, a run needs git to check that the env dir is not committed; without git it refuses rather than guesses.",
      },
      {
        title: "TUI",
        body: "aello with no arguments opens the TUI in a terminal: enter runs, r resumes from a session picker with the last messages under each session, a adds, e edits, d deletes the blueprint (env dirs stay) and A archives; d and A ask for y. A archives this project's placement when the blueprint is here; a blueprint placed only elsewhere needs aello archive --project on the CLI. The add form prefills opus, coder, maintainer and high (unlike aello add). F toggles all blueprints or the ones placed here, p pulls, L logs in, u updates and restarts into the new version, ? shows the docs; q, esc or ctrl+c quits (esc goes back on other screens). A failed action waits for enter so its reason can be read. The header says when a newer release is out.",
      },
      {
        title: "Shared login",
        body: "aello init asks for a login when no token is saved, then the plan, then a first blueprint if there are none; with blueprints already present it exits before any login, and a cancelled login saves nothing. aello login runs claude setup-token and stores the token — owner-only on Unix; a pasted line that is not a token is refused. aello plan tells Claude Code which plan the token is on (pro, max, ultra, team or enterprise; unknown passes none). aello config shows config.toml with the token hidden and sets a key, so no session has to open the file.",
      },
      {
        title: "Compatible with 0.2",
        body: "Same env dir name, .aello.toml, config keys, hook names, mirror layout and contextdb layout. A real 0.2 settings.json migrates in place. Your edits, persona and user keys are kept; unedited seed notes are brought up to date, and retired 0.2 hooks are removed.",
      },
    ],
  },
  {
    slug: "env",
    title: "What every env gets",
    lead: "Reconciled on every run, so a change reaches every env on its next launch.",
    features: [
      {
        title: "Its own settings.json",
        body: "The blueprint's model and effort — written as effortLevel and passed to Claude as --effort, since current Claude Code ignores effortLevel for its current models in user settings. A 5-day cleanup default when unset or left at an old aello value, the co-author trailer off when absent, the aello status line unless you set your own, and the seven hook groups. Only aello's own hook groups are replaced; yours are kept. A new file is created with permissions bypassed.",
      },
      {
        title: "Trust boundary",
        body: "A new env starts with permissions bypassed (an existing settings.json keeps what you set), and a repo's claude-internal/ mirror, inbox notes and resume notes become instructions to that agent: pull and run only in repos you trust. aello refuses an env dir the repo has committed, refuses symlinks at the places it writes — mirror dirs and files, root notes, inboxes, scaffold and hooks — and never reads through a symlink in the mirror (a link nested inside memory/, skills/ or commands/ is skipped). A guard against accidents, not a security boundary.",
      },
      {
        title: "Persona",
        body: "Written once and never overwritten. The bundled coder persona asks for minimal correct changes, a reproduction before a fix and no skipped checks. aello persona <name> shows which generation an env has; --from replaces it and marks the blueprint custom.",
      },
      {
        title: "Seeded memory",
        body: "A working-style note and a review-style note, only when the env has no memory yet. A working-style or review-style note the env never edited is brought up to date when the seed changes; your edits stay.",
      },
      {
        title: "A moved project",
        body: "Claude Code files memory and sessions under the project's path. After a project folder is moved, the next aello run there renames that folder to the new path, so the env keeps its memory and its sessions to resume.",
        since: "0.3.38",
      },
      {
        title: "Seven hooks",
        body: "Seven hook scripts over six events: session start, per-prompt response rules, plan mode denied, a guard on dangerous git commands and hand edits, a handoff checker, a tmux bell when a pane waits for you, and a session-end archive to contextdb.",
      },
      {
        title: "Skills",
        body: "Four skills: /sync, /handoff, /note and /note-read; a standalone env gets the last three. An .aello-keep file protects your own version of a skill; .aello-nomirror keeps one out of the mirror. A skill of your own, in its own folder, is mirrored and reaches your other desks like a memory note. sync, handoff and note-read run on Opus at high effort and the session model returns on the next prompt.",
      },
      {
        title: "Launch environment",
        body: "CLAUDE_CONFIG_DIR, the shared OAuth token when set, subscription type and rate-limit tier from the plan, --effort from the blueprint, idle compaction from 100k tokens, and AELLO_CONTEXTDB for the archive. Your shell's ANTHROPIC_API_KEY and login variables are not passed on. GIT_AUTHOR and GIT_COMMITTER become the blueprint name and <name>@aello.local.",
      },
      {
        title: "Status line",
        body: "Model, effort, context percent, and the plan limits with reset times — 7d, and 5h where the plan reports one — amber at 70 and red at 90 percent. A window whose reset has passed is left out, and a cache-cold warning appears when the next prompt would re-send everything at full price. Your own statusLine is kept.",
      },
    ],
  },
  {
    slug: "fleet",
    title: "Roles, sync, mirror and the fleet",
    lead: "How several envs, and several desks, work on the same repo without stepping on each other.",
    features: [
      {
        title: "Four roles",
        body: "Maintainer owns the docs and GitHub. Contributor logs its change and commits, pushing when the project has an origin. Local keeps docs and commits without a remote. Standalone has no sync and no mirror, and scaffolds only the .gitignore lines. The role decides what a run scaffolds and what /sync may do.",
        since: "0.3.15",
      },
      {
        title: "Scaffold, by role",
        body: "Only .github/ and the git hooks are root-only (git and GitHub read them there); the rest is written wherever aello runs, and only as far as the role allows. Missing files are created; .gitignore lines are appended, the .gitattributes hook line ensured, and aello's own pre-commit/pre-push hooks upgraded in place when an older aello wrote them. A maintainer gets README, CLAUDE.md, docs/, CHANGELOG, VERSION, workflows and renovate.json; a contributor gets CHANGELOG, plus .gitattributes and the git hooks when there is a .git, and VERSION, workflows and renovate only with an origin; a local gets README, CLAUDE.md, docs/ and CHANGELOG, plus .gitattributes and hooks with a .git; standalone gets only the .gitignore lines. The pre-commit hook refuses key material; pre-push refuses a public push carrying private IPs, email addresses, home paths or credentials. Renovate does nothing until its GitHub App is installed. core.hooksPath is set only when that turns no other hooks off.",
      },
      {
        title: "/sync",
        body: "The maintainer's nine steps: preflight, memory, docs, aello mirror, a sensitive-content read (and a repo-visibility check where there is an origin), explicit-path staging, commit with an Env: trailer, rebase, push, deploy per ## Deploy, and a seven-line report. A maintainer's first sync creates a private GitHub repo when there is no origin and finishes in one run. A contributor checks only CHANGELOG in the docs step, and does not deploy; it still mirrors, checks and commits (pushing with an origin). Local does the maintainer's list without fetch, pull or push; standalone has no /sync. A public repo that holds the mirror stops the sync — use --mirror-dir.",
        since: "0.3.17",
      },
      {
        title: "Mirror",
        body: "claude-internal/<name>/ holds skills, memory, commands, persona.CLAUDE.md, handoff.md and blueprint.toml. Memory, commands and your own skills are unions: a note another desk added survives, a first launch with no sync record takes the mirror's own skill rather than pruning it, and a deletion takes deleting on each desk. A launch and /sync both take what another desk changed before they write. A launch writes blueprint.toml only when missing; /sync keeps it current. aello pull creates the blueprints the mirrors describe and places them; aello restore adopts a pulled mirror into an existing env, takes the mirror's name casing, and keeps a differing persona while printing how to take the mirror's. Changing --mirror-dir or renaming moves the mirror, naming it if the destination already has one.",
      },
      {
        title: "Notes between envs",
        body: "aello note <Env> appends to each target's inbox at that env's project root, resolving names case-insensitively through the placement registry or a home search, never overwriting. Inside a session, a target placed in the session's own project (the env dir's parent, even from a subdirectory) gets the note there; otherwise an env placed in several projects needs --project, and the error lists them. A failure names what was already delivered. aello note <Env>@<machine> sends it along the route config.toml names for that machine (set with aello config machine <name> first); the route gets the note on stdin and exits 0 when it accepts it — accepted is not the same as read. --take moves the inbox aside for /note-read. Local inbox deliveries are logged in <config dir>/notes.jsonl; routed notes are not.",
        since: "0.3.19",
      },
      {
        title: "Handoff",
        body: "/handoff writes <name>.HANDOFF.md; the skill asks for at most 400 words and a hook flags overruns. The next fresh interactive session gets it at boot and the file is removed; a resumed or compacted session keeps it, and a headless -p/--prompt run — or claude's own -p/--print after -- — leaves it for the next interactive start.",
      },
      {
        title: "Session archive",
        body: "When the SessionEnd hook runs (Python 3.9+), it archives the transcript and any subagent transcripts to contextdb. aello search <text> reads those archived transcripts, newest first, with who said it — nested tool-call strings included — and the transcript's path; subagents are archived but not searched. aello prune <days> deletes archived sessions older than that, after showing how much it is. Claude Code's own live transcripts stay.",
        since: "0.3.30",
      },
      {
        title: "Self-maintenance",
        body: "aello update installs the newest release, verified against the release's SHA256SUMS (integrity, not a signature), and without --force never an older one than it runs. It needs GitHub and a writable install dir. Interactive run and the TUI header say when a newer one is out, asking at most once a day; a headless run (including claude's own -p/--print after --) does not, nor does it ask the plan question. aello docs prints the bundled guide, reference, skills and troubleshooting pages, and aello completions covers five shells. Every push to main that passes the tests bumps the patch and publishes a new release.",
      },
    ],
  },
];

export type Command = { name: string; summary: string; usage: string };

export const commands: Command[] = [
  {
    name: "add",
    summary: "Add a blueprint.",
    usage:
      "aello add <name> --model M [--claude-md coder|none|custom|PATH] [--role maintainer|contributor|local|standalone] [--effort low|medium|high|xhigh|max]",
  },
  { name: "list", summary: "List blueprints.", usage: "aello list [--json]" },
  {
    name: "edit",
    summary: "Edit a blueprint. Changes reach an env on its next run.",
    usage:
      "aello edit <name> [--rename N] [--model M] [--claude-md P] [--role R] [--effort E] [--mirror-dir PATH|-]",
  },
  {
    name: "remove",
    summary: "Remove a blueprint. --purge also deletes its env dir and mirror here.",
    usage: "aello remove <name> [--yes] [--purge]",
  },
  {
    name: "archive",
    summary: "Retire a blueprint: its env, notes and transcripts move to ~/archive/aello-envs/<name>/ with a copy of the mirror. No name lists the archive.",
    usage: "aello archive [name] [--project DIR] [--yes]",
  },
  {
    name: "unarchive",
    summary: "Bring an archived env back: the blueprint, env dir, notes and transcripts.",
    usage: "aello unarchive <name> [--project DIR]",
  },
  {
    name: "run",
    summary: "Place a blueprint in the current directory and launch Claude. Only a standalone blueprint may run in your home folder; in a git repo, a run needs git to check the env dir is not committed.",
    usage: "aello run [name] [--resume [id|name]] [-p|--prompt PROMPT] [-- <claude args>]",
  },
  {
    name: "init",
    summary: "First-run setup: login when no token is saved, the plan, then a first blueprint.",
    usage: "aello init",
  },
  {
    name: "login",
    summary: "Store the shared Claude login (runs claude setup-token), then ask the plan.",
    usage: "aello login",
  },
  {
    name: "plan",
    summary: "Show or set the plan behind the login.",
    usage: "aello plan [pro|max|ultra|team|enterprise|unknown]",
  },
  {
    name: "config",
    summary: "Show config.toml with the token hidden, or get, set or unset one dotted key such as machine or machines.<m>.note. The token changes only through aello login.",
    usage: "aello config [KEY [VALUE] | --unset KEY]",
  },
  {
    name: "note",
    summary: "Leave a note from stdin in other envs' inboxes, on this machine or another, or take this env's inbox.",
    usage: "aello note <Env>[@machine]... [--from NAME] [--project DIR]   |   aello note --take [--project DIR]",
  },
  {
    name: "mirror",
    summary: "Snapshot this env into its tracked mirror. Used by /sync; a standalone env, which keeps no mirror, is refused.",
    usage: "aello mirror",
  },
  {
    name: "pull",
    summary: "git pull, then create the blueprints this project's mirrors describe and place their envs.",
    usage: "aello pull [--project DIR]",
  },
  {
    name: "restore",
    summary: "Adopt the tracked mirror into an existing env after pulling another machine's work.",
    usage: "aello restore <name> [--project DIR]",
  },
  {
    name: "persona",
    summary: "Show a placed env's persona generation, or replace the persona with --from; the blueprint becomes custom.",
    usage: "aello persona <name> [--from FILE] [--project DIR]",
  },
  {
    name: "search",
    summary: "Search the archived session transcripts in contextdb for a text, newest session first.",
    usage: "aello search <text>",
  },
  {
    name: "prune",
    summary: "Delete archived sessions older than DAYS days from contextdb. Claude Code's own transcripts stay.",
    usage: "aello prune <days> [--yes]",
  },
  {
    name: "docs",
    summary: "Print bundled docs; no name lists them.",
    usage: "aello docs [guide|reference|skills|troubleshooting]",
  },
  {
    name: "update",
    summary: "Self-update from GitHub releases, verified against SHA256SUMS. Needs no login; never installs an older release unless --force.",
    usage: "aello update [--force]",
  },
  {
    name: "completions",
    summary: "Print a shell completion script.",
    usage: "aello completions bash|elvish|fish|powershell|zsh",
  },
  {
    name: "statusline",
    summary: "The in-session status line, run by Claude Code. Hidden from aello --help.",
    usage: "aello statusline",
  },
];

export type Role = {
  name: string;
  owns: string;
  scaffolds: string;
  sync: string;
  pushes: string;
};

export const roles: Role[] = [
  {
    name: "maintainer",
    owns: "CLAUDE.md, README, CHANGELOG, docs/ and the GitHub repo",
    scaffolds:
      "CHANGELOG.md, CLAUDE.md, README.md, docs/, VERSION, .gitattributes, the version and CI workflows, .github/renovate.json, .githooks/pre-commit and pre-push",
    sync: "memory, all docs against a checklist, mirror, sensitive-content check, commit, push, deploy per ## Deploy",
    pushes: "yes; the first sync creates the repo private when there is no origin",
  },
  {
    name: "contributor",
    owns: "its own CHANGELOG entry",
    scaffolds:
      "CHANGELOG.md; .gitattributes and .githooks/pre-commit and pre-push when there is a .git; the GitHub files (VERSION, the workflows, .github/renovate.json) only when the project has an origin",
    sync: "memory, CHANGELOG, mirror, sensitive-content check, commit, push; no deploy",
    pushes: "with an origin; without one it commits and reports local only",
  },
  {
    name: "local",
    owns: "CLAUDE.md, README, CHANGELOG, docs/; no remote",
    scaffolds:
      "CHANGELOG.md, CLAUDE.md, README.md, docs/, and .gitattributes and aello's git hooks when there is a .git",
    sync: "the maintainer's list without fetch, pull or push; the commit is skipped without a .git",
    pushes: "never",
  },
  {
    name: "standalone",
    owns: "nothing in the repo",
    scaffolds: "only the .gitignore lines every role gets",
    sync: "none, and no mirror",
    pushes: "never",
  },
];

export type Step = { title: string; body: string };

// The maintainer's nine steps. Contributor, local and standalone differ; the
// intro on the Roles page says how.
export const syncSteps: Step[] = [
  {
    title: "Preflight",
    body: "Confirm a git repo, report the branch and a short git status. With an origin: fetch and show ahead/behind. A maintainer without one checks gh auth status now and names the command to run if gh is missing or logged out.",
  },
  {
    title: "Memory",
    body: "Find this project's memory dir under the env, add what the session taught, fix what is stale, delete what is wrong, keep the MEMORY.md index in sync.",
  },
  {
    title: "Docs",
    body: "Build the ground truth from the project itself: every subcommand's help, the files it ships and writes, the keys a UI binds, the tools it shells out to. Then check both ways against CLAUDE.md, README, CHANGELOG, docs/ and any other doc CLAUDE.md names as the maintainer's, such as this site.",
  },
  {
    title: "Mirror",
    body: "aello mirror adopts what another desk changed, then copies skills, commands, memory, persona and the resume note into claude-internal/<name>/ or the private mirror repo.",
  },
  {
    title: "Sensitive-content check",
    body: "Read everything about to be staged, mirror included. Keys, tokens, passwords, logins, account names, email addresses and links to private resources stop the sync. With an origin, gh repo view confirms the repo is private before the mirror is staged; a public repo that holds the mirror stops the sync (use --mirror-dir for a public project).",
  },
  {
    title: "Stage by explicit path",
    body: "Never git add -A or git add . Files changed this session, the docs, the mirror and aello's own scaffold. On a repo's first commit, the project's existing files too. Never inboxes, handoff notes, .env files, build output or caches.",
  },
  {
    title: "Commit and push",
    body: "A plain message ending with an Env: <name> trailer. With an origin: pull with rebase, then push. A maintainer without one creates the repo private with gh repo create and pushes with an upstream. Never --no-verify, never force-push, never resolve a rebase conflict inside the sync.",
  },
  {
    title: "Live",
    body: "Read ## Deploy in CLAUDE.md and run exactly what it says. If it says nothing is live yet, report not live and finish. If there is no such section, find how the project goes live, or ask once and write the answer down for the next sync.",
  },
  {
    title: "Report",
    body: "At most seven lines: branch, commit, push result, live result, docs touched, memory changes, and anything found but not fixed.",
  },
];

export type Hook = { event: string; matcher: string; script: string; does: string };

export const hooks: Hook[] = [
  {
    event: "SessionStart",
    matcher: "",
    script: "session-start.py",
    does: "Tells the session it runs under aello, delivers a handoff note on a fresh interactive start and consumes the file, and, when notes wait in the inbox, has the session read and finish them in its first reply. A resumed or compacted session keeps the note; a headless run leaves it for the next interactive start.",
  },
  {
    event: "UserPromptSubmit",
    matcher: "",
    script: "user-prompt-submit.py",
    does: "Injects the response rules on every prompt: lead with the answer, no plans, no go-aheads (bypassed permissions are the authorization: fixes, pushes, releases, deploys and notes are done and reported, never offered as a yes/no step), a TL;DR block with numbered steps. A note that arrived since the last prompt is read and handled in the same reply.",
  },
  {
    event: "PreToolUse",
    matcher: "EnterPlanMode|ExitPlanMode",
    script: "pre-tool-use.py",
    does: "Plan mode is denied in every aello env.",
  },
  {
    event: "PreToolUse",
    matcher: "Bash|PowerShell|Write|Edit|Read|Grep",
    script: "guard.py",
    does: "Refuses git add -A, -u or ., commit -a, --no-verify and its short form -n, setting or unsetting core.hooksPath (pointing it at .githooks aside, including via git -c), force-push, rebase --continue and checkout --ours or --theirs, rm -r of an env dir, git clean -x, hand edits of an inbox or the env dir (memory, your slash commands and your own skills excepted), and opening aello's config.toml or its directory — resolved from AELLO_CONFIG_DIR or the platform default — which holds the token, with a reason the model can act on. It reads past git -C and -c, and covers the PowerShell tool as well as Bash. The text of a note sent with aello note is not checked: it is never run. Its rules are text heuristics: read-only commands that merely mention a guarded phrase are denied too. A guard against accidents, not a security boundary.",
  },
  {
    event: "PostToolUse",
    matcher: "Write|Edit",
    script: "handoff-check.py",
    does: "Checks a just-written HANDOFF.md for the 400-word cap, the required sections and commit-sha-like strings, and tells the model what to fix before it replies.",
  },
  {
    event: "Notification",
    matcher: "idle_prompt|permission_prompt",
    script: "attention.py",
    does: "Rings the bell in the pane's tty so tmux flags the window that waits for you. Does nothing outside tmux.",
  },
  {
    event: "SessionEnd",
    matcher: "",
    script: "session-end.py",
    does: "Archives the transcript and any subagent transcripts to contextdb, sha256-verified, with one end record per session. It asks Claude Code for up to 60 seconds, so a long session is archived before exit.",
  },
];

export type Skill = { name: string; who: string; model: string; does: string };

export const skills: Skill[] = [
  {
    name: "/sync",
    who: "you",
    model: "Opus, high effort",
    does: "Checkpoint the project: memory, docs, mirror, sensitive-content check, commit, push and deploy, then a seven-line report. Only for maintainer, contributor and local roles.",
  },
  {
    name: "/handoff",
    who: "you",
    model: "Opus, high effort",
    does: "Writes <name>.HANDOFF.md, a resume note asking for at most 400 words. The next fresh interactive session gets it at boot.",
  },
  {
    name: "/note <Env> [brief]",
    who: "you, or Claude when another env needs to know",
    model: "the session model",
    does: "Writes a note and delivers it with aello note. Names are matched case-insensitively; an unknown name is refused with suggestions.",
  },
  {
    name: "/note-read",
    who: "you, or Claude when you ask it to read its notes",
    model: "Opus, high effort",
    does: "Moves the inbox aside, acts on each note oldest first, and deletes the copy once every note is handled.",
  },
];

export const statusLine = {
  sample: [
    "Opus 5.5 · high · ctx 16% · 5h 38% (4h12m) · 7d 41% (3d12h)",
  ],
  legend: [
    "Model, effort, context used, and the plan limits with time to reset: 7d, and 5h where the plan reports one. Amber at 70 percent, red at 90. A window whose reset time has passed is left out.",
    "cache cold means the next prompt re-sends the whole context at full price.",
  ],
};

export const envSettings: string[] = [
  "permissions.defaultMode = bypassPermissions and skipDangerousModePermissionPrompt = true when the file is new",
  "model and effortLevel from the blueprint, plus --effort at launch (current Claude Code ignores effortLevel in user settings for its current models)",
  "cleanupPeriodDays = 5 when unset or at an old aello default; your value is kept",
  "includeCoAuthoredBy = false when absent",
  "statusLine runs aello statusline unless you set your own; its other keys are kept",
  "only aello's own hook groups are replaced; yours are kept",
  "CLAUDE_CONFIG_DIR points at the env dir",
  "CLAUDE_CODE_OAUTH_TOKEN from the shared login",
  "ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN and login or plan variables from your shell are not passed on",
  "GIT_AUTHOR and GIT_COMMITTER name and email = <name> and <name>@aello.local",
  "CLAUDE_CODE_SUBSCRIPTION_TYPE and RATE_LIMIT_TIER from the plan, with a shared login",
  "claude runs with --effort <effort> and --thinking-display summarized; .claude.json is marked onboarded when a shared token exists",
  "AELLO_HEADLESS = 1 on a headless run (including claude's -p/--print after --), so the resume note and mirror report wait for the next interactive start",
  "CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS = 100000",
  "AELLO_CONTEXTDB for the session archive",
  "yours to set: AELLO_CONFIG_DIR (where config.toml lives), AELLO_ARCHIVE_DIR (where aello archive puts an env), AELLO_BIN_DIR (where install.sh puts the binary) and the contextdb key in config.toml",
];

// The same launch settings, grouped the way a reader looks for them.
export const envSettingGroups: { label: string; items: string[] }[] = [
  {
    label: "Permissions",
    items: [
      "permissions.defaultMode = bypassPermissions and skipDangerousModePermissionPrompt = true when the file is new. An existing settings.json keeps whatever you set.",
      "Plan mode is denied by a hook; the guard's refusals are listed in the hooks table below.",
    ],
  },
  {
    label: "Model and effort",
    items: [
      "model and effortLevel from the blueprint; aello run also passes --effort <effort>, which is what current Claude Code models apply (effortLevel remains for older versions).",
      "includeCoAuthoredBy = false when absent.",
      "your other keys and your own hook groups are kept; only aello's own hook groups are replaced.",
    ],
  },
  {
    label: "Login",
    items: [
      "CLAUDE_CONFIG_DIR points at the env dir.",
      "CLAUDE_CODE_OAUTH_TOKEN from the shared login, when one is saved.",
      "CLAUDE_CODE_SUBSCRIPTION_TYPE and CLAUDE_CODE_RATE_LIMIT_TIER from the plan.",
      "ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN and login or plan variables from your shell are not passed on.",
    ],
  },
  {
    label: "Git identity",
    items: [
      "GIT_AUTHOR and GIT_COMMITTER name and email = <name> and <name>@aello.local, so each commit is authored as the blueprint.",
    ],
  },
  {
    label: "Session",
    items: [
      "cleanupPeriodDays = 5 when unset or left at an old aello default; your value is kept.",
      "CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS = 100000.",
      "claude runs with --thinking-display summarized.",
      ".claude.json is marked onboarded only when a shared token exists.",
      "AELLO_HEADLESS = 1 on a headless run (including claude's -p/--print after --), so the resume note and mirror report wait for the next interactive start.",
      "statusLine runs aello statusline unless you set your own; its other keys are kept.",
    ],
  },
  {
    label: "Archive",
    items: ["AELLO_CONTEXTDB points the SessionEnd hook at the session archive."],
  },
  {
    label: "Yours to set",
    items: [
      "AELLO_CONFIG_DIR — where config.toml lives.",
      "AELLO_ARCHIVE_DIR — where aello archive puts an env.",
      "AELLO_BIN_DIR — where install.sh puts the binary.",
      "contextdb in config.toml — another archive location.",
    ],
  },
];

// A selected view: the files a reader meets first. It is not the whole env.
export const envDir: { path: string; note?: string }[] = [
  { path: ".claude-env-coder/" },
  { path: "  settings.json", note: "reconciled; your keys are kept" },
  { path: "  .aello.toml", note: "this env's project record" },
  { path: "  CLAUDE.md", note: "the persona, written once" },
  { path: "  persona.gen", note: "which persona generation it holds" },
  { path: "  .claude.json", note: "Claude Code's state for this env" },
  { path: "  hooks/", note: `${hooks.length} hook scripts` },
  { path: "  skills/", note: skills.map((s) => s.name.split(" ")[0].slice(1)).join("  ") },
  { path: "  commands/", note: "your own slash commands, mirrored; appears once used" },
  { path: "  projects/<project>/memory/", note: "seeded once, then the env's own" },
  { path: "  inbox/", note: "notes moved aside by /note-read; appears on the first take" },
  { path: "  .aello-mirrored.json", note: "last mirror hashes; mirror-keeping roles" },
  { path: "  .aello-adopted", note: "what the last launch took, until the session reads it" },
  { path: "  .notes-seen", note: "when the inbox was last announced" },
];

export const projectRoot: { path: string; note?: string }[] = [
  { path: ".gitignore", note: ".claude-env-*  *.HANDOFF.md  *.NOTE.md" },
  { path: "coder.HANDOFF.md", note: "the resume note, until the next fresh run" },
  { path: "coder.NOTE.md", note: "notes waiting for coder" },
  { path: "claude-internal/coder/", note: "the tracked mirror /sync writes" },
  { path: "  blueprint.toml", note: "model, effort, role, persona kind" },
  { path: "  persona.CLAUDE.md" },
  { path: "  handoff.md" },
  { path: "  memory/  commands/  skills/" },
];

// config.toml, the file behind every room.
export const configKeys: { key: string; note: string }[] = [
  { key: "contextdb", note: "where transcripts are archived; ~ allowed. Default: the platform data dir" },
  { key: "oauth_token", note: "the shared login from aello login; set only through login, hidden by aello config" },
  { key: "plan", note: "pro, max, ultra, team, enterprise or unknown" },
  { key: "machine", note: "this desk's name, used to sign routed notes" },
  { key: "[machines.<name>].note", note: "the command that routes a note to <name>; {env} and {from} are filled in" },
  { key: "[[blueprints]]", note: "name, model, agent, claude_md, role, effort and optional mirror_root" },
];

// The commands page prints `commands` in source order under these group labels.
export const commandGroups: { label: string; commands: string[] }[] = [
  { label: "blueprints", commands: ["add", "list", "edit", "remove", "archive", "unarchive"] },
  { label: "run", commands: ["run"] },
  { label: "login and config", commands: ["init", "login", "plan", "config"] },
  { label: "across envs and desks", commands: ["note", "mirror", "pull", "restore", "persona"] },
  { label: "session archive", commands: ["search", "prune"] },
  { label: "aello itself", commands: ["docs", "update", "completions", "statusline"] },
];

export const groupCount = {
  blueprints: commandGroups.find((g) => g.label === "blueprints")?.commands.length ?? 0,
};
