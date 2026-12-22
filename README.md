<p align="center">
  <img src="public/brand/brokspace-horizontal-on-dark.svg" alt="Brokspace" height="56">
</p>

<p align="center"><b>brokspace.org</b>: the Brokspace landing page and documentation.</p>

Built with [React Router](https://reactrouter.com) (server rendering, pages
prerendered at build time), [Vite](https://vite.dev),
[Tailwind CSS](https://tailwindcss.com) and [Fumadocs](https://fumadocs.dev).

## Develop

Needs Node.js 24 (LTS, version in `.nvmrc`) and pnpm (`corepack enable`).

```sh
pnpm install
pnpm dev            # http://localhost:5173
pnpm lint           # Biome
pnpm types:check
pnpm build && pnpm start   # production build (build/client), http://localhost:4173
```

## Where things are

| Path                      | What                                                                                                  |
| ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `app/routes/home.tsx`     | The landing page                                                                                      |
| `app/components/landing/` | Use cases and their animated mockups (`use-cases.tsx`, `mockups.tsx`), CLI install tabs, copy buttons |
| `app/components/logo.tsx` | The mark and logo, adapting to light and dark                                                         |
| `app/app.css`             | Brand tokens and the Fumadocs theme (from [brokspace/brand](https://github.com/brokspace/brand))      |
| `app/lib/github.ts`       | GitHub stars: fetched when the page is rendered, refreshed in the browser                             |
| `app/routes/install.ts`   | `brokspace.org/install.sh` and `/install.ps1`, redirects to the scripts in brokspace/brok             |
| `app/routes/og.docs.tsx`  | Open Graph images for docs pages                                                                      |
| `content/docs/`           | The documentation (MDX and Markdown); order and sections in `meta.json`                               |
| `public/`                 | Favicons, social image and brand SVGs; recordings of the extension in `public/media/`                 |
| `app/lib/i18n.ts`         | Languages, URL helpers (`localize`, `switchLang`)                                                     |
| `app/lib/messages.ts`     | Every landing and site string in English and Portuguese, plus Fumadocs UI strings in Portuguese       |

## Documentation

Two kinds of pages live in `content/docs/`:

- **Site pages** (`index.mdx`, `vscode.mdx`, `hub.mdx`, and the quickstarts and
  cookbooks in `quickstarts/` and `cookbooks/`): edit them here.
- **CLI guides** (`getting-started.md`, `local-llm.md`, `skills.md`,
  `shards.md`, `integrations.md`, `memory.md`, `obsidian.md`, `configuration.md`,
  `architecture.md` and the rest listed in `scripts/sync-docs.mjs`):
  copied from [brokspace/brok `docs/`](https://github.com/brokspace/brok/tree/main/docs),
  which stays their source of truth. Edit them there, then refresh the
  copies:

  ```sh
  pnpm sync-docs                      # uses ../brok if present, else clones brokspace/brok
  pnpm sync-docs --from ~/code/brok   # or a checkout of your choice
  ```

  The script turns each `# Title` into frontmatter, rewrites links between
  guides to `/docs/...` and other repository links to GitHub. Mermaid diagrams
  listed in its `C4_DIAGRAMS` become interactive C4 diagrams (a ` ```c4 ` block
  naming a diagram of `app/components/c4/diagrams/`); the sync fails if one of
  those sections or diagrams disappears from brok. Commit the result. The "Edit on GitHub" link of these pages points to brokspace/brok.

Every page is also served as Markdown for LLMs: `/llms.txt`,
`/llms-full.txt`, and `/docs/<page>.md`.

## Languages

English lives at `/` and `/docs/...`; Brazilian Portuguese, Spanish and
Simplified Chinese under `/pt-br`, `/es` and `/zh-cn` (`/es/docs/...`). The
header and the docs sidebar switch between them on the same page. To add a
language, add it to `app/lib/i18n.ts` and `app/routes.ts`.

- **Landing and site chrome:** `app/lib/messages.ts` (English and Portuguese),
  `messages.es.ts` and `messages.zh-cn.ts`. Each translation has the type of the
  English object, so `pnpm types:check` fails when a string is missing.
- **Docs:** a translation sits next to its page with the language suffix
  (`vscode.pt-br.mdx`, `meta.es.json`, `hub.zh-cn.mdx`); link to other pages with
  `/<lang>/docs/...`. A page without a translation (the synced CLI guides today)
  shows the English page under the language prefix, with a note saying so.
  Product names, commands and code stay in English.
- **SEO:** home and docs pages carry `hreflang` alternates for every language,
  and `/sitemap.xml` lists every page in every language.
- **Search** returns results in the language of the page.

## Deploy to Hostinger

brokspace.org is a **Vite web app** on Hostinger: it builds the `main` branch
(the release branch) and serves `build/client` as static files from
`public_html`. No Node.js process runs: every page, the search index, the OG
images and the Markdown copies are prerendered, and `public/.htaccess` adds
the redirects, the 404 page and the headers.

### Settings (hPanel > Websites > brokspace.org > Node.js app > Settings)

| Setting               | Value                 |
| --------------------- | --------------------- |
| Branch                | `main`                |
| Application type      | **Vite**              |
| Node.js version       | 24.x                  |
| Root directory        | `/`                   |
| Package manager       | pnpm                  |
| Build script          | `build`               |
| Output directory      | `build/client`        |
| Entry file            | empty                 |
| Environment variables | none (optional below) |

- **Output directory `build/client`**, not `build`: `build` holds `client/`
  and `server/` but no `index.html`, and brokspace.org answers
  `403 Forbidden`.
- The build prerenders every page in process (`scripts/prerender.mjs`):
  React Router's own prerender fetches pages from a local server, which
  Hostinger's build refuses (`ECONNREFUSED 127.0.0.1`).
- pnpm is pinned to 10 (`packageManager`), which Hostinger's corepack can
  start (it cannot start pnpm 12).
- Optional: `GITHUB_TOKEN`, a fine-grained token with no permissions (public
  data only), raises the GitHub API limit for the stars count, read at build
  time.

After **Save and redeploy**, check https://brokspace.org, `/pt-br`, `/docs`, a
search (Ctrl+K) and `/install.sh` (it should download the script). The domain
and SSL are set in the same app (**Domains**); add `www.brokspace.org` too.

### Updates

Changes go to `staging` through pull requests. Merging the release PR
("release: promote staging to main") updates `main`, and Hostinger rebuilds
and redeploys the site (auto-deploy on). To publish new CLI docs:
`pnpm sync-docs`, commit, open a PR.

## License

Code: MIT, like the rest of Brokspace. The Brokspace name, logo
and brand assets are not covered by this license.
