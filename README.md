# KL Craftech — klcraftech.com

Marketing website for **KL Craftech**, a kraft paper bag manufacturer based in Andheri (East), Mumbai.
Built to rank for paper-bag buying intent and to convert visitors into quotation requests.

**Positioning:** _"Fastest Growing Kraft Paper Bag Manufacturer in India"_
**Tagline:** _"You Imagine It. We Build It."_

## Stack

| Layer      | Choice                                                       |
| ---------- | ------------------------------------------------------------ |
| Framework  | [TanStack Start](https://tanstack.com/start) v1 (SSR + RPC)  |
| Router     | TanStack Router, file-based routing                          |
| UI         | React 19, Tailwind CSS v4, shadcn/ui (Radix primitives)      |
| Icons      | lucide-react                                                 |
| Motion     | `motion` (respects `prefers-reduced-motion`)                 |
| Forms      | react-hook-form + zod v4 + `@hookform/resolvers`             |
| Build tool | Vite 8, TypeScript, ESLint + Prettier                        |
| Runtime    | Node 22.22.3, pnpm 11.5.0 — pinned with Volta                |
| Server     | Nitro (`nitro/vite`) — node-server for Docker, Vercel preset |

## Getting started

```bash
volta install node@22.22.3 pnpm@11.5.0   # one-time, if you use Volta
pnpm install
pnpm dev                                 # http://localhost:3000
```

Other scripts:

```bash
pnpm build     # Nitro build → .output (node-server) or .vercel/output on Vercel
pnpm start     # run the built server: node .output/server/index.mjs
pnpm preview   # Vite preview of the production build
pnpm lint      # eslint
pnpm format    # prettier --write + eslint --fix
pnpm check     # prettier --check
```

## Routes

| Route             | Purpose                                                     |
| ----------------- | ----------------------------------------------------------- |
| `/`               | Home: hero, stats, product range, capabilities, FAQ, CTA    |
| `/products`       | Full range, size chart, GSM guide, customisation matrix     |
| `/products/$slug` | Product detail (5 formats) with specs, sizes, related items |
| `/capabilities`   | Machinery, printing, finishing and QC                       |
| `/sustainability` | Quality and sustainability commitments, certifications      |
| `/about`          | Company story, how we work, leadership                      |
| `/contact`        | Quotation form, direct contact details, FAQ                 |

## Content lives in one place

All copy, specs and product data are typed and centralised — edit these files, no component changes needed:

- `src/data/site.ts` — company details, stats, size chart, GSM guide, value props, capabilities,
  machinery, sectors, process steps, quality commitments, certifications, FAQs, customisation matrix.
- `src/data/products.ts` — the five bag formats (name, description, features, MOQ, lead time, images,
  per-page SEO title/description). Adding a product automatically adds its card, detail page and route.

Product imagery lives in `public/images/` (optimised from the 2025 catalogue).

The supplied logo artwork is kept as web-ready exports:

- `public/images/brand/kl-craftech-mark.png` — transparent mark for the cream UI (header).
- `public/images/brand/kl-craftech-mark-plate.png` — the same mark on a cream plate, used on the
  dark footer where the black strokes would otherwise disappear.
- `public/favicon-64.png` and `public/apple-touch-icon.png` — the plate at icon sizes.
- `public/images/og-kl-craftech.png` — 1200×630 social card built from the full lockup
  (mark + wordmark + tagline); it is the default `og:image` in `src/lib/seo.ts` and the
  home page card.

## SEO

- Server-rendered HTML (TanStack Start) — crawlers get full content and metadata.
- Per-route `head()` with title, description, canonical URL, Open Graph and Twitter cards
  (`src/lib/seo.ts` → `buildSeo`).
- JSON-LD schema: `LocalBusiness`, `WebSite`, `BreadcrumbList`, `Product` (per product page),
  `ItemList` (range page) and `FAQPage` (home + contact).
- `public/sitemap.xml` and `public/robots.txt`.
- Semantic landmarks, one `h1` per page, descriptive `alt` text, skip-to-content link.
- Fonts loaded via Google Fonts with `preconnect` + `display=swap`.

When routes are added or renamed, update `public/sitemap.xml`. When the domain changes, update
`company.url` in `src/data/site.ts` — canonical URLs, schema and sitemap references derive from it.

## Quotation form

The form (`src/components/site/enquiry-form.tsx`) validates client-side with zod and posts to a
TanStack Start server function (`src/lib/enquiry.ts`), which re-validates the payload and stamps it
with a reference number (`KLC-XXXXXXXX`) in the server log.

**No configuration required** — there are no API keys, webhooks or environment variables to set. On
success the form reports the reference and hands the fully written enquiry to the visitor's
**WhatsApp** (one tap) or **email client**, so the lead lands straight in the inbox the team already
watches:

- WhatsApp → `company.whatsappHref` (`+91 90045 12052`)
- Email → `company.email` (`leemanullah@klcraftech.com`)

Both come from `src/data/site.ts`; change the number or address there and every form, footer and
contact block updates.

## Deployment

Two environments, one codebase. `vite build` runs through **Nitro**, which picks the right output for
the platform:

| Target               | Preset        | Output                              | Start command                   |
| -------------------- | ------------- | ----------------------------------- | ------------------------------- |
| **Coolify** (dev/QA) | `node-server` | `.output/` (self-contained)         | `node .output/server/index.mjs` |
| **Vercel** (prod)    | `vercel`      | `.vercel/output` (Build Output API) | managed by Vercel               |

Nitro selects the `vercel` preset automatically because Vercel sets `VERCEL=1` during its build, so no
config file or dashboard override is needed.

### Coolify (dev environment) — Dockerfile

The repo ships a multi-stage `Dockerfile`: Node 22 Alpine, pnpm install with a BuildKit cache mount,
`pnpm build`, then a runtime image containing only `.output` (no node_modules, no package manager).

1. **New Resource → Application → Dockerfile** and point it at the repository / branch.
2. Base directory `/`, Dockerfile location `/Dockerfile`.
3. **Port:** `3000` (the image sets `PORT=3000` and `EXPOSE`s it, server binds `HOST=0.0.0.0`;
   Coolify reads the exposed port automatically — if you override it, use `3000`).
4. **Environment variables:** none. Nothing to configure.
5. Health check path: `/` (the image also ships a `HEALTHCHECK` hitting `/`).

Local check of the exact production image contents:

```bash
docker build -t kl-craftech .
docker run --rm -p 3000:3000 kl-craftech   # http://localhost:3000
```

### Vercel (production)

1. Import the repository at [vercel.com/new](https://vercel.com/new); Vercel detects pnpm from
   `pnpm-lock.yaml` + `packageManager`.
2. Framework preset: leave on the detected/Other default — Nitro writes `.vercel/output`, which
   Vercel's Build Output API consumes directly.
3. Build command `pnpm build`, install command `pnpm install` (defaults are fine).
4. No environment variables to add.
5. Add the domain, then update `company.url` in `src/data/site.ts` and `public/sitemap.xml` to match.

### Staging is kept out of search automatically

`src/start.ts` adds a global request middleware: any response served from a host other than
`company.url` (and its `www.` variant) gets `x-robots-tag: noindex, nofollow`. So the Coolify
dev/staging domain, Vercel preview deployments and localhost can never compete with the production
site — and there is no flag to remember to set. It reads `x-forwarded-host` first (set by both
Coolify/Traefik and Vercel), falling back to the request URL.

To change domains, update `company.url` in `src/data/site.ts`; that single value drives canonicals,
JSON-LD, sitemap references and this guard.

Notes:

- `.output`, `.vercel` and `dist` are git-ignored build artefacts.
- Pre-compressed assets (`.br`, `.gz`, `.zst`) are generated at build time via
  `compressPublicAssets`, and `/assets/*` is served with `immutable` caching on both targets.
