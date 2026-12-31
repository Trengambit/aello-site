# aello-site

The public feature site for [aello](https://github.com/Trengambit/aello3), served at
**[aello.8thfloorhq.com](https://aello.8thfloorhq.com)**.

The design is a working drawing of one repository: **One repo. Many rooms.** A repo plan,
a six-stop loop, the env inventory, the four roles, an orange handoff band and a title block
that states the truth. It is a sibling of the 8thFloorHQ rebuild at
[8thfloorhq.com](https://8thfloorhq.com) and the 8image landing at
[image.8thfloorhq.com](https://image.8thfloorhq.com), and shares the family's black canvas,
single orange accent, Inter + IBM Plex Mono and "say only what is true" rule.

Four routes, one sheet each:

| Sheet | Route | What it is |
|---|---|---|
| A-00 | `/` | The loop: hero and repo plan, six-stop map, Blueprint → Env → Handoff → Sync → Mirror → Next desk, the real TUI capture, the rest of the room, `Good to know`, install and the closing mark. |
| A-01 | `/commands/` | Every subcommand, grouped and filterable, plus the five blueprint notes. |
| A-02 | `/inside/` | Inside `.claude-env-<name>/`: the directory, what a launch sets, the seven hooks, four skills and the status line. |
| A-03 | `/roles/` | Four roles, the maintainer's nine `/sync` steps, and scaffold, mirror, notes and handoff. |

A styled `404` and static `robots.txt`, `sitemap.xml`, `og.png`, icons and `media/tui-home.*`
complete the set.

## Stack

- **Next.js 16.5** App Router with `output: "export"` — plain HTML, JS and CSS to `out/`.
- React 19; **hand-authored CSS** for everything (`tokens.css`, `globals.css`, `home.css`,
  `docs.css`). No Tailwind, shadcn, animation library or third-party runtime script.
- **Inter** and **IBM Plex Mono** through `next/font/google`, self-hosted at build.
- Four small client islands: header scroll/menu, the pause control on the tape, copy buttons,
  and the command filter. Everything else is server-rendered.
- No backend, analytics, cookies, form posts or external requests at runtime. Images are local.

## Develop

Node 20.9+ (tested on Node 24); npm.

```sh
npm ci
npm run dev      # http://127.0.0.1:3041/
npm run lint
npm run build    # next build → out/, then scripts/fix-static-rsc.mjs
```

Preview the export locally with any static server, for example
`python -m http.server 3050 --bind 127.0.0.1 --directory out`. `BASE_PATH=/aello npm run build`
previews the site under a sub-path.

### `scripts/fix-static-rsc.mjs`

Next 16's static export writes a route's App Router prefetch payload to
`commands/__next.commands/__PAGE__.txt`, while `<Link>` asks a plain static host for
`commands/__next.commands.__PAGE__.txt`. The script copies the nested file beside itself after
the build, so prefetch and client-side navigation make no 404s. It changes no app behaviour; keep
it until Next's static export writes the flat name itself.

## Where the content lives

- `src/content/aello.ts` — the reference data: commands, roles, hooks, skills, settings, paths,
  the official tagline, links, the licence, and `version`. `version` must equal aello's released
  `VERSION`; update it with the site after each release.
- `src/content/home.ts` — the landing copy and its sample data: the two-room plan, the six
  stops, the demo blueprint schedule, the nine sync summaries, the loop, the truth ledger.
- `src/app/page.tsx` — the landing sections; `commands/`, `inside/`, `roles/`, `not-found.tsx`
  — the reference sheets.

The site is a doc for [aello](https://github.com/Trengambit/aello3). When a user-visible command,
role, hook, skill, setting or status-line field changes, update the content here with it; see
aello's `CLAUDE.md`. The demo config in the copy and imagery is `coder` (opus, high, maintainer,
coder), `reviewer` (fable, high, contributor, none), `docs` (sonnet, medium, local, coder) and
`scout` (haiku, low, contributor, none), placed in `~/work/atlas` and `~/work/handbook`.
Session titles, notes and the TUI captures are demo data; the TUI plate is a real capture from
**aello 0.3.42** and says so.

## The truth rules

Only state what has been verified. The site says **early release (0.3)**, **config isolation,
not a sandbox**, **a new env starts with permissions bypassed (an existing settings.json keeps
what you set)**, **the guard is against accidents, not a security boundary**, **macOS binaries
are built and not yet run by anyone**, and **MIT OR Apache-2.0**. It also names the requirements:
Claude Code and a Claude plan, Python 3.9+ for the hooks, git for repos and sync, and Git Bash
on Windows. It does not claim a count of users, stars, benchmarks or adoption, a roadmap, a
team, a hosted service, or "free" in the sense of including Claude Code. aello is a Rust CLI for
Claude Code only; it is not an agent framework or a sandbox. The homepage carries the caveats
above the fold, in context and again in `Good to know` before the install block.

The [8thFloorHQ design system](https://8thfloorhq.com) is the family reference. Read
[`DESIGN.md`](DESIGN.md) for the visual system and section architecture.

## Assets

| Asset | How it is made | Rule |
|---|---|---|
| `public/og.png` (1200×630) | `og` artwork in the working-drawing system: "One repo. Many rooms.", the two-room plan, `aello.8thfloorhq.com`, early release 0.3, MIT OR Apache-2.0. | Regenerate if the hero or plan changes. The alt text in `src/lib/seo.ts` names the rooms. |
| `public/icon.svg`, `favicon.ico`, `apple-icon.png` | The orange lemniscate on a black tile; 64px/180px renders. | Keep the mark's horizontal geometry. |
| `public/media/tui-home.webp` + `.png` | The real TUI home from aello 0.3.42, `F` (all blueprints), coder selected, demo config, 140×34 at 2× (2304×1628), flat `#0A0A0A`, no chrome or regrade. | Do not recolour or crop the TUI; update the capture when the TUI changes. The raw states and renderer live in aello's README media provenance. |
| `aello3/assets/readme/*` | The README's `hero.gif`, TUI/CLI/tree stills, website screenshot and six-stop loop diagram. | The site supplies the live page; keep the README screenshot current after a redesign. |

The site uses no stock photos, no AI imagery, no icon font or CDN. The only raster proof is the
real TUI capture and the README screenshot; everything else is type, CSS or inline SVG.

## Deploy

Every push to `main` (and a manual dispatch) runs `.github/workflows/pages.yml`: `npm ci`,
`npm run lint`, `npm run build`, upload `out/`, deploy to GitHub Pages. Pull requests build and
lint but do not deploy. The custom domain is `aello.8thfloorhq.com`; DNS has a CNAME to
`trengambit.github.io`; HTTPS is enforced. Pages source is **GitHub Actions**.

After aello releases:

1. Wait for its `release: vX.Y.Z [skip ci]` commit and pull it (the site's version follows
   aello's `VERSION`).
2. Update `version` in `src/content/aello.ts` (and any content changed by the release), then
   `npm run build` and `npm run lint`.
3. Commit by explicit path and push; check the Pages run and the live page/OG.

Bugs in aello go to [aello's issues](https://github.com/Trengambit/aello3/issues); security
reports follow [aello's security policy](https://github.com/Trengambit/aello3/blob/main/SECURITY.md).
This repo is the public source of the feature site only; the 8thFloorHQ brand site is separate.

## Verification

Checked at 1440, 1120, 768, 390 and 320 px: no horizontal overflow, all local assets load, no
console errors, one `h1` per page, skip link, visible focus, mobile menu (Escape/outside click),
tape pause, filter with `/` and no-JS fallback, copy buttons, keyboard and pointer states, and
`prefers-reduced-motion`. `axe-core` (WCAG 2.0/2.1 A/AA + best-practice) reports zero violations
on all four routes and the 404 inside a proper static-server fallback. The site is a static
export; the reference sheet layouts are tested with JavaScript disabled as well as enabled.

## Licence

aello itself is **MIT OR Apache-2.0**. This repository's own source is public; no separate
licence is declared here.
