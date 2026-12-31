# aello — site design

**One line.** One repo. Many rooms.

**The idea.** The site is a **working drawing of one repository**. aello's own noun is a
blueprint; its product is a room — `.claude-env-<name>/`. The page is arranged as the drawing set
for that room: a plan, a six-stop loop, schedules and inventories, a title block that states what
is true, and one orange handoff thread that runs from a note crossing a wall to the closing
infinity. It is a sibling of the 8thFloorHQ rebuild (8www, "No ceiling. / Only another floor.")
and 8image's landing, not a copy of either: the family shares the canvas, type, voice and
honesty; aello owns the plan, the door plate, the thread and the sheet codes.

**The six verbs.** Blueprint → Env → Handoff → Sync → Mirror → Next desk. Every section heading,
diagram and anchor maps to one of them. "The loop" both index and explains the product.

## Family rules

- `#0A0A0A` canvas, `#FF6A00` as the single accent; black is primary, orange is an event.
- Inter (voice, display) + IBM Plex Mono (labels, data, commands). Display type tight: −0.06em
  tracking, 0.84–0.94 leading.
- Huge type over small mono facts; every caveat a visitor needs is at least 13–16px body copy,
  not 9px fine print.
- Dark only by design. No light toggle, theme script or `prefers-color-scheme` branch.
- One loud orange field: the Handoff band, with black text only (6.9:1 on the orange). The hero
  orange line, the wordmark, active details, buttons and closing mark are the rest of the budget.
- Say only what is true. aello is an **early release (0.3)**, needs **Claude Code + a Claude
  plan, Python 3.9+ for the hooks, git for repos and sync, and Git Bash on Windows**, and
  **starts each new env with Claude Code permissions bypassed (an existing settings.json keeps
  what you set) — config isolation, not a sandbox**. The macOS binaries are built and not yet run
  by anyone. Licence is **MIT OR Apache-2.0**. No invented numbers, testimonials, roadmap or
  team.

## Visual system

Tokens are in `src/app/tokens.css`; reset and shared chrome in `globals.css`; the landing in
`home.css`; the three reference sheets in `docs.css`.

| Role | Value |
|---|---|
| Canvas / raised / inset | `#0A0A0A` / `#111213`→`#0D0E0F` / `#08090A` |
| Ink / body / muted | `#F7F8F8` / `#D0D6E0` / `#8A8F98` |
| Accent / hover / soft / pale | `#FF6A00` / `#FF8A3D` / `#FF9958` / `#FFEAC6` |
| Semantic status (status line only, always also named in words) | `#FFB020` amber / `#FF6B5E` red |
| Hairlines | `rgba(247,248,248,.12)` / `.20` / `.07`; accent line `.38` |
| Layout | 1360px max page, 48px gutter, 78/64px header; radii 18–24px sheets, 8–12px rooms/code, 999px pills |

Surfaces are three only: the canvas; a **sheet** (hairline, 18–24px radius, a faint
`#111213→#0C0D0E` gradient and a masked drafting grid on the hero); an **inset code plate**
(`#08090A`, 1px strong hairline); and the **orange Handoff field**. There are no shadows except
the faint one on the final infinity. No gradients with new hues, glass cards, grain, 3D, tilted
cards, stock photography or icon grids.

**Motifs.** The repo plan (two named rooms, a shared-login strip, a tracked-mirror spine; the
thread is a dashed orange line and a note label); the six-stop rail and its return chip; the
door plate (`.claude-env-<name>/` in mono, orange-soft on an orange-tinted hairline); the sheet
codes `A-00`–`A-03`; the cream handoff note; the closing orange infinity. Rooms are named —
`coder`, `reviewer`, `docs`, `scout` — not numbered; "Room 01 / 8th floor" belongs to the
8thFloorHQ family and appears only in the footer and title block.

**Imagery.** Type, working-drawing figures, and one real TUI capture. The TUI is the raw
orange-on-black ratatui screen from aello 0.3.42's demo config on flat `#0A0A0A`, in our own
hairline plate, with a caption stating demo config, sample data and seeded session titles. No
fake window chrome, traffic lights, glow, scanlines or recolouring. Everything inside the plan,
loop, inventory, note, ledger and role plates is real HTML/SVG text, not an image.

## Landing architecture

| # | id | Section | Job |
|---|---|---|---|
| 1 | — | Header | ∞ aello wordmark, The loop, Inside, Commands, Roles, GitHub, Install. A Menu disclosure below 800px; Escape/outside click closes. |
| 2 | `#top` | Hero + repo plan | "One repo. / Many rooms." → official tagline → lede → Install / The loop / Source. Full-width plan: repository `~/work/atlas`, shared login, two rooms with model/role/persona/effort, run command, sample status line, one note waiting, mirror spine → the next desk. Four-cell title block: Status / Needs / Runs / Licence. Fig. 01. |
| 3 | — | Refrain tape | Ten facts in mono between orange ∞ marks; pausable; static and wrapped under reduced motion. |
| 4 | `#loop` | One line. Six stops. | Six stations with command chips and a return chip: "↺ back to 01 — the next session". |
| 5 | `#blueprint` | Define the agent once. | A blueprint is a named agent. Four sample commands, a blueprint schedule (Name, Model, Effort, Role, Persona) and links to the commands sheet and guide. 5/7 split. |
| 6 | `#env` | A room of its own. | Full-width inventory (inside the env / at the repo root) with a selected-view note, three blocks (login, status line, notes), the "Isolated means config" callout and a link inside. |
| 7 | `#handoff` | One note. 400 words. | The orange field. `/handoff` sets the rules; a cream note shows the shape (Goal, Done this session, Next) and its three facts. Fig. 03. |
| 8 | `#sync` | Nine steps. One command. | The maintainer's nine steps as a ledger; sticky copy column ≥1020px; role variation and the private-repo rule stated. |
| 9 | `#mirror` | The room, in git. | Mirror drawer with `blueprint.toml`, memory, skills, commands, persona and handoff; union rule; `--mirror-dir`; "Mirrors are instructions" callout. |
| 10 | `#next-desk` | Another desk. Same room. | Three-node route: this desk → the repo → next desk, with `git clone` / `aello pull` / `aello run`; `restore` and routed notes in the body. |
| 11 | `#tui` | No arguments. The TUI. | The real capture in a plate, caption with version/date/demo config, pan frame under 700px, and the key legend as text. |
| 12 | `#more` | The rest of the room. | Six index cards: archive & search, personas, updates/docs/completions, four roles, 0.2 compatibility, every command. |
| 13 | `#good-to-know` | A room is not a vault. | The truth gate before install: early release, new-env permissions bypassed, repos become instructions, isolated means config. 5/7 raised band. |
| 14 | `#install` | Bring it into the repo. | Needs/Prebuilt/Status/Licence ledger beside sh, PowerShell and source install plates with 44px Copy buttons; next steps; guide/source/releases. |
| 15 | `#start` | Start with one room. | Closing CTA, source/issues/loop links, and the orange ∞ with "the loop closes". |
| 16 | — | Footer | Brand, tagline, family links, three link columns (The loop / The set / Elsewhere) and the honest bottom line. |

## Reference sheets

`/commands/` (A-01), `/inside/` (A-02) and `/roles/` (A-03) keep their URLs. Each opens with a
sheet code, a large H1, a lede and an aside (stats or the relevant truth caution). On ≥980px a
sticky "On this sheet" index sits beside the body; below that it becomes a wrapped row of links.
Commands has a real labelled filter (`/` focuses it outside fields, Esc clears, live count,
clear button, full list without JS, group jump chips) and the blueprint notes. Inside covers the
directory, grouped launch settings, seven hooks, four skills, the status-line plate (three
labelled states, semantic amber/red) and the three kept parts. Roles covers four role plates,
the full nine `/sync` steps and the fleet features. Each sheet ends with a Next sheet row.

## Motion and accessibility

Motion is scarce: hero entrance once (meta fade, h1 rise, plan fade — 80–360ms delays), the tape
46–52s loop with a visible Pause button, the ∞ trace and closing draw; 180ms hover/focus
transitions. No scroll-triggered opacity or motion, no scroll-jacking, no autoplay video.
`prefers-reduced-motion`: animations/transitions off, tape static and wrapped, pause hidden,
the closing mark static; all content visible. Nothing below the hero is hidden behind JS.

One `h1` per page; ordered headings; skip link first and focus moves to `main`; `aria-current`
on the active nav item; external links name the new tab; 44px targets for nav, buttons, menu,
copy, pause and filter; footer links 32px. Focus is a 2px orange-soft outline at 4px; on the
orange band it is 3px black. The plan, loop, note, inventory and role plates are real text in
DOM order; decorative marks/lines are hidden; the TUI has a full alt and caption. All text pairs
clear WCAG AA; body copy and display are AAA. Verified at 1440 / 1120 / 768 / 390 / 320:
`axe-core` WCAG 2.0/2.1 A/AA + best-practice zero violations, no horizontal overflow, no console
errors, all local images loaded, JS-off content visible, 200% zoom and reduced motion.

## Deliberate decisions

- **Dark only** — a light inversion is a separate design pass.
- **The plan is HTML, not a screenshot** — it teaches the one-repo/many-rooms mechanism and
  reflows at 320px. The real TUI capture is evidence in its own section, not a hero prop.
- **Working-drawing sheets, not 36px showroom cards** — sharper, flatter, hairline-led. It is
  one family with 8www/8image, but an artifact-led sibling.
- **Truth above the fold, in context, and again before install** — "isolated" is the easiest
  word to misread; the site never lets it stand alone.
- **No e-mail address** — aello's public pre-push hook blocks e-mail literals in tracked text;
  contact is GitHub Issues and private vulnerability reporting.
- **No new routes** — the loop lives on the landing; the three sheets are the reference depth.

## Assets

See the [README](README.md#assets). The site's own assets are `public/og.png`,
`public/icon.svg`, `public/favicon.ico`, `public/apple-icon.png` and
`public/media/tui-home.{webp,png}`. The README media lives in aello3's `assets/readme/`; the
social preview is `aello3/.github/social-preview.png`.
