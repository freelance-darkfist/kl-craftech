import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Package, Timer } from 'lucide-react'
import { products } from '#/data/products'
import { ProductCard } from '#/components/site/product-card'
import { PageHero } from '#/components/site/page-hero'
import { SizeChart } from '#/components/site/size-chart'
import { CustomisationGrid } from '#/components/site/customisation-grid'
import { CtaBand } from '#/components/site/cta-band'
import { Reveal } from '#/components/site/reveal'
import { breadcrumbSchema, buildSeo, jsonLdScript } from '#/lib/seo'

export const Route = createFileRoute('/products/')({
  head: () => ({
    ...buildSeo({
      title:
        'Kraft Paper Bag Range | Twisted, Flat, V-Bottom & Custom | KL Craftech',
      description:
        'Explore the full KL Craftech kraft paper bag range: twisted handle, flat handle, handle-free, V-bottom and custom printed bags. 80–160 GSM, MOQ from 1,000 units, PAN India delivery.',
      path: '/products',
      image: '/images/kraft-bags-concrete.jpg',
    }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ]),
      ),
      jsonLdScript({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'KL Craftech kraft paper bag range',
        itemListElement: products.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.name,
          url: `https://klcraftech.com/products/${product.slug}`,
        })),
      }),
    ],
  }),
  component: ProductsPage,
})

function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our product range"
        title="Kraft paper bags manufactured for every retail and delivery format"
        description="Five formats, one production floor. Every bag is printed, glued, tested and packed in house at our Mumbai facility — so quality, lead time and pricing all stay under one roof."
        crumbs={[{ label: 'Products' }]}
      >
        <div className="mt-2 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-xs font-semibold text-ink">
            <Package aria-hidden="true" className="size-4 text-forest" />
            MOQ from 1,000 units
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-xs font-semibold text-ink">
            <Timer aria-hidden="true" className="size-4 text-forest" />
            Samples in 48 hours
          </span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-forest-deep"
          >
            Get a quote
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.04} className="h-full">
              <ProductCard
                product={product}
                className="h-full"
                priority={index < 2}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <SizeChart />
      <CustomisationGrid />
      <CtaBand
        eyebrow="Next step"
        title="Send us your spec, get an itemised quote in 24 hours"
        description="Tell us the bag format, size, GSM, quantity and branding. We will revert with pricing, sampling options and a delivery schedule."
      />
    </>
  )
}
