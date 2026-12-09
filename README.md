# aello-site

The feature site for [aello](https://github.com/Trengambit/aello3), served at
https://aello.8thfloorhq.com/. Four pages: features, commands, roles and sync,
inside an env. All content lives in `src/content/aello.ts`; the pages render it.

Stack: Next.js 16 (app router, static export), Tailwind 4 via Turbopack,
shadcn/ui on Base UI, Motion for the scroll-in reveals. Node 20.9 or newer.

```sh
npm ci
npm run dev        # http://127.0.0.1:3041/; set HOST to bind another address, never 0.0.0.0
npm run build      # writes the static site to out/
npm run lint
```

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which builds `out/`
and publishes it to GitHub Pages. The repo's Pages source must be GitHub
Actions (Settings, Pages, Source) before the first push; if it was not, rerun
the workflow after setting it. The custom domain is set on the same screen
(Custom domain), and DNS carries a CNAME record from `aello.8thfloorhq.com` to
`trengambit.github.io`.

`version` in `src/content/aello.ts` is the released aello version: update the
content and the version together when aello changes.

The repo is public and the pre-push hook in `.githooks/` refuses a push whose
tree holds a private IP, an email address, a home path with a username, a
credential or a key. A fresh clone turns the hooks on once with
`git config core.hooksPath .githooks`.

The look is a terminal: IBM Plex Sans and Mono, square corners, a tmux status
bar as the nav, the commands page as a man page, and rows that print in with
opacity only. Colours are CSS variables in `src/app/globals.css`; no icons or
glyphs anywhere.
