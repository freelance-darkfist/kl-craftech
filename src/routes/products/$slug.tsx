import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import {
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  Sparkles,
  Timer,
} from 'lucide-react'
import { getProduct, products } from '#/data/products'
import { company, sizeChart } from '#/data/site'
import { PageHero } from '#/components/site/page-hero'
import { ProductCard } from '#/components/site/product-card'
import { CtaBand } from '#/components/site/cta-band'
import { Reveal } from '#/components/site/reveal'
import { Button } from '#/components/ui/button'
import { breadcrumbSchema, buildSeo, jsonLdScript, SITE_URL } from '#/lib/seo'

export const Route = createFileRoute('/products/$slug')({
  loader: ({ params }) => {
    const product = getProduct(params.slug)
    if (!product) {
      throw notFound()
    }
    return product
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {}
    }

    return {
      ...buildSeo({
        title: loaderData.seoTitle,
        description: loaderData.seoDescription,
        path: `/products/${loaderData.slug}`,
        image: loaderData.image,
      }),
      scripts: [
        jsonLdScript(
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            { name: loaderData.name, path: `/products/${loaderData.slug}` },
          ]),
        ),
        jsonLdScript({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: loaderData.name,
          description: loaderData.description,
          image: `${SITE_URL}${loaderData.image}`,
          url: `${SITE_URL}/products/${loaderData.slug}`,
          material: 'Kraft paper',
          category: 'Packaging > Paper bags',
          brand: { '@type': 'Brand', name: company.name },
          manufacturer: { '@id': `${SITE_URL}/#organisation` },
        }),
      ],
    }
  },
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const product = Route.useLoaderData()
  const related = products
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3)

  const whatsappMessage = encodeURIComponent(
    `Hi ${company.name}, I would like a quotation for ${product.name}.`,
  )

  return (
    <>
      <PageHero
        eyebrow={`Format ${product.code} · ${product.idealFor.slice(0, 3).join(' · ')}`}
        title={product.name}
        description={product.tagline}
        crumbs={[
          { label: 'Products', to: '/products' },
          { label: product.shortName },
        ]}
      />

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_30px_70px_-50px_rgba(38,51,26,0.6)]">
              <img
                src={product.image}
                alt={product.imageAlt}
                width={1400}
                height={933}
                loading="eager"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <dl className="mt-6 grid gap-4 rounded-xl border border-line bg-paper p-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-ink-soft/80 uppercase">
                  Minimum order
                </dt>
                <dd className="text-sm font-semibold text-ink">
                  {product.moq}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-ink-soft/80 uppercase">
                  Lead time
                </dt>
                <dd className="text-sm font-semibold text-ink">
                  {product.leadTime}
                </dd>
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-ink-soft/80 uppercase">
                  Best for
                </dt>
                <dd className="text-sm text-ink-soft">{product.bestFor}</dd>
              </div>
            </dl>
          </Reveal>

          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl leading-snug text-ink sm:text-[1.75rem]">
                Why brands specify this format
              </h2>
              <p className="text-base leading-relaxed text-ink-soft">
                {product.description}
              </p>
            </div>

            <ul className="flex flex-col gap-3">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-forest"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-2">
              <h3 className="text-[0.68rem] font-bold tracking-[0.14em] text-ink-soft/80 uppercase">
                Ideal for
              </h3>
              <ul className="flex flex-wrap gap-2">
                {product.idealFor.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-forest/20 bg-forest/5 px-3 py-1.5 text-xs font-semibold text-forest"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-6">
                <Link to="/contact">
                  Request a quote
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-ink/15 bg-transparent px-5 text-ink hover:border-forest/40 hover:text-forest"
              >
                <a
                  href={`https://wa.me/${company.whatsappHref}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
                  WhatsApp
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-xs text-ink-soft">
              <span className="flex items-center gap-2">
                <Timer aria-hidden="true" className="size-4 text-forest" />
                Sampling within 48 hours
              </span>
              <span className="flex items-center gap-2">
                <Sparkles aria-hidden="true" className="size-4 text-forest" />
                Free design support
              </span>
              <a
                href={`tel:${company.phoneHref}`}
                className="flex items-center gap-2 hover:text-forest"
              >
                <Phone aria-hidden="true" className="size-4 text-forest" />
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-paper/60 py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <span className="eyebrow">Sizes & loads</span>
            <h2 className="text-2xl leading-snug text-ink sm:text-[1.9rem]">
              Available sizes, paper weights and load ratings
            </h2>
            <p className="text-sm leading-relaxed text-ink-soft">
              Standard sizes below cover most retail and delivery programmes.
              Every format is also available in custom dimensions from 80 to 160
              GSM — share your product dimensions and we will recommend the
              right construction.
            </p>
            <Link to="/contact" className="link-arrow text-sm">
              Ask for a size recommendation
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-xl border border-line bg-paper">
            <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Standard size options for {product.name} with dimensions, GSM
                and load capacity
              </caption>
              <thead>
                <tr className="bg-forest-ink text-paper">
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold tracking-[0.12em] uppercase"
                  >
                    Size
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold tracking-[0.12em] uppercase"
                  >
                    Dimensions
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold tracking-[0.12em] uppercase"
                  >
                    GSM
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold tracking-[0.12em] uppercase"
                  >
                    Load
                  </th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((row) => (
                  <tr
                    key={row.size}
                    className="border-t border-line even:bg-cream/40"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 font-semibold text-ink"
                    >
                      {row.size}
                    </th>
                    <td className="px-4 py-3 text-ink-soft">
                      {row.dimensions}
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{row.gsm}</td>
                    <td className="px-4 py-3 text-ink-soft">{row.load}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3">
              <span className="eyebrow">More formats</span>
              <h2 className="text-2xl text-ink sm:text-3xl">
                Explore the rest of the range
              </h2>
            </div>
            <Link
              to="/products"
              className="link-arrow text-sm whitespace-nowrap"
            >
              All products
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`MOQ ${product.moq}`}
        title={`Get a ${product.shortName.toLowerCase()} quote within 24 hours`}
        description="Send your size, quantity and branding. We will come back with itemised pricing, a sampling date and a delivery schedule for your city."
      />
    </>
  )
}
