import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import type { ReactNode } from 'react'
import appCss from '../styles.css?url'
import { SiteHeader } from '#/components/site/site-header'
import { SiteFooter } from '#/components/site/site-footer'
import { company } from '#/data/site'
import { jsonLdScript, organisationSchema, websiteSchema } from '#/lib/seo'

const defaultTitle = `${company.name} | ${company.positioning}`
const defaultDescription = company.description

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: defaultTitle },
      { name: 'description', content: defaultDescription },
      { name: 'theme-color', content: '#4f6b2e' },
      { name: 'author', content: company.name },
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1',
      },
      { name: 'geo.region', content: 'IN-MH' },
      { name: 'geo.placename', content: company.city },
      { name: 'format-detection', content: 'telephone=yes' },
      { property: 'og:site_name', content: company.name },
      { property: 'og:locale', content: 'en_IN' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&family=Manrope:wght@400;500;600;700;800&display=swap',
      },
      {
        rel: 'icon',
        href: '/favicon-64.png',
        type: 'image/png',
        sizes: '64x64',
      },
      {
        rel: 'apple-touch-icon',
        href: '/apple-touch-icon.png',
        sizes: '180x180',
      },
    ],
    scripts: [jsonLdScript(organisationSchema), jsonLdScript(websiteSchema)],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body className="paper-grain min-h-dvh bg-cream text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <span className="eyebrow">404</span>
      <h1 className="max-w-xl text-4xl text-ink sm:text-5xl">
        This page went out for delivery.
      </h1>
      <p className="max-w-lg text-ink-soft">
        The page you were looking for is not here. Head back to the product
        range, or tell us what you need and we will quote it within 24 hours.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/products"
          className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-forest-deep"
        >
          Browse kraft bags
        </Link>
        <Link
          to="/contact"
          className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-forest/40 hover:text-forest"
        >
          Contact us
        </Link>
      </div>
    </section>
  )
}
