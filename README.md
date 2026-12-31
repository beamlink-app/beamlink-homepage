# getbeamlink.com

The website of [BeamLink](https://getbeamlink.com), in Korean and English, and
the Cloudflare Workers behind it. Built with Vite, TypeScript and Bun.

The apps live in [beamlink](https://github.com/beamlink-app/beamlink) (Mac) and
[beamlink-android](https://github.com/beamlink-app/beamlink-android).

## Run

```bash
bun install
bun run dev       # http://127.0.0.1:4177
```

`bun run build && bun run preview` serves the built site at
`http://127.0.0.1:4187`.

## Check

```bash
bun run check     # lint, tests, type check, build
```

## Repository layout

| Path | What it holds |
|---|---|
| `src/content.ts`, `src/content-en.ts` | Home page text, Korean and English |
| `src/render.ts`, `src/layout.ts` | Home page markup; top menu and footer of every page |
| `src/styles.css` | Home page layout |
| `public/*.html` | Download, changelog, troubleshooting, terms and privacy pages |
| `public/assets/site.css` | Styles shared by every page |
| `public/assets/i18n-static.js` | Text of the separate pages, Korean and English |
| `workers/site/` | Site Worker |
| `workers/push/` | Push relay for agent alerts on the phone |
| `scripts/download-worker.ts` | Worker that serves the DMG from R2 |

After changing the menu or the footer, copy it into the separate pages:

```bash
bun run sync-pages
```

Never write a version number into a page. The build fills in the download page
from `public/version.json` and the recent updates on the home page from the
changelog, so they are right without JavaScript too.

## Design rules

- One neutral background. Blue is only for text links and focus.
- Headings are at most 52px and weight 600. No gradients, shadows or glow.
- Pictures and films show the real app. They may be cropped or scaled, but never
  drawn or edited. Names, home paths and addresses must not be visible.
- Every picture comes in light (`name.webp`) and dark (`name-dark.webp`) versions
  of the same scene. Wide pictures are 2240px, phone pictures 720x1600.
- Pictures and films are dark by default. The light versions show only after the
  visitor picks the light theme.
- Films stay in `public/assets/film/`. Safari needs range requests, and the site
  Worker answers them only for that folder.

## Font

Wanted Sans is split in two files: `WantedSans-Site` has the characters the site
uses now, `WantedSans-Rest` the remaining Hangul. `tests/font.test.ts` fails when
a character is in neither. To build them again from the original font:

```bash
uv run --with fonttools --with brotli python scripts/subset-font.py <WantedSansVariable.ttf>
```

## Deployment (maintainers)

| Worker | Path | Deployed by |
|---|---|---|
| Site (`wrangler.toml`) | everything else | `bun run build && npx wrangler deploy` |
| Download | `/download/*` | `scripts/deploy.sh` |
| Push relay | `/push/*` | `npx wrangler deploy -c workers/push/wrangler.jsonc` |

`scripts/deploy.sh` builds and deploys the site, uploads the DMG to R2, deploys
the download Worker and notifies search engines. It expects the Mac app
repository next to this one as `../MacApp`, with a DMG made by `make dmg`.

The secrets of the push relay are set with `wrangler secret` and are never in
this repository.

## License

Apache-2.0, see [`LICENSE`](LICENSE). The Wanted Sans font is under the SIL Open
Font License 1.1 ([`public/fonts/OFL-WantedSans.txt`](public/fonts/OFL-WantedSans.txt)).
