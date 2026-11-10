# KL Craftech — klcraftech.com

Marketing website for **KL Craftech**, a kraft paper bag manufacturer based in Andheri (East), Mumbai.
Built to rank for paper-bag buying intent and to convert visitors into quotation requests.

**Positioning:** _"Fastest Growing Kraft Paper Bag Manufacturer in India"_
**Tagline:** _"You Imagine It. We Build It."_

## Stack

| Layer      | Choice                                                      |
| ---------- | ----------------------------------------------------------- |
| Framework  | [TanStack Start](https://tanstack.com/start) v1 (SSR + RPC) |
| Router     | TanStack Router, file-based routing                         |
| UI         | React 19, Tailwind CSS v4, shadcn/ui (Radix primitives)     |
| Icons      | lucide-react                                                |
| Motion     | `motion` (respects `prefers-reduced-motion`)                |
| Forms      | react-hook-form + zod v4 + `@hookform/resolvers`            |
| Build tool | Vite 8, TypeScript, ESLint + Prettier                       |
| Runtime    | Node 22.22.3, pnpm 11.5.0 — pinned with Volta               |

## Getting started

```bash
volta install node@22.22.3 pnpm@11.5.0   # one-time, if you use Volta
pnpm install
pnpm dev                                 # http://localhost:3000
```

Other scripts:

```bash
pnpm build     # production build (client + server) and route-tree generation
pnpm preview   # serve the production build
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
TanStack Start server function (`src/lib/enquiry.ts`), which:

1. re-validates the payload on the server,
2. logs the lead with a reference number (`KLC-XXXXXXXX`),
3. forwards it to `ENQUIRY_WEBHOOK_URL` when that variable is set.

```bash
cp .env.example .env
# ENQUIRY_WEBHOOK_URL=https://hooks.slack.com/services/...   # Slack, Zapier, Make, CRM, Google Apps Script
```

Until an email provider or webhook is connected, enquiries are visible in the server logs. The success
screen also offers a WhatsApp hand-off so a lead is never stranded.
