import { createMiddleware, createStart } from '@tanstack/react-start'
import { company } from '#/data/site'

/**
 * Search engines should only ever index the production domain. Every other host
 * this app is served from — the Coolify dev/staging container, Vercel preview
 * URLs, localhost — gets `x-robots-tag: noindex, nofollow` automatically, with no
 * environment variables or dashboard settings to keep in sync.
 *
 * `company.url` is the single source of truth: change the domain there.
 */
const productionHost = new URL(company.url).host.toLowerCase()
const indexableHosts = new Set([productionHost, `www.${productionHost}`])

function resolveHost(request: Request) {
  // Proxies (Coolify/Traefik, Vercel) forward the original host; the request URL
  // can point at the internal container address.
  const forwarded = request.headers.get('x-forwarded-host')
  const host = forwarded?.split(',')[0]?.trim() || new URL(request.url).host
  return host.toLowerCase()
}

const stagingGuard = createMiddleware({ type: 'request' }).server(
  async ({ request, next }) => {
    const result = await next()

    if (!indexableHosts.has(resolveHost(request))) {
      try {
        result.response.headers.set('x-robots-tag', 'noindex, nofollow')
      } catch {
        // Some responses (e.g. Response.redirect) have immutable headers; an
        // indexable redirect is harmless, so never fail the request over it.
      }
    }

    return result
  },
)

export const startInstance = createStart(() => ({
  requestMiddleware: [stagingGuard],
}))
