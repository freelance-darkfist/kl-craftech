import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { products } from '#/data/products'
import { ProductCard } from '#/components/site/product-card'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'

export function ProductRange() {
  return (
    <section className="py-20 lg:py-24" id="products">
      <div className="wrap flex flex-col gap-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            number="01"
            eyebrow="Our product range"
            title="Five bag formats. Every use case covered."
            description="Each format is produced, printed and quality-checked in house — so you can mix sizes and finishes on a single purchase order."
          />
          <Link
            to="/products"
            className="link-arrow shrink-0 text-sm whitespace-nowrap"
            aria-label="View all kraft paper bag formats"
          >
            View all formats
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.05} className="h-full">
              <ProductCard
                product={product}
                className="h-full"
                priority={index < 2}
              />
            </Reveal>
          ))}

          <Reveal delay={0.3} className="h-full">
            <article className="flex h-full flex-col justify-between gap-6 rounded-xl border border-dashed border-forest/30 bg-forest/5 p-6">
              <div className="flex flex-col gap-3">
                <span className="eyebrow">Custom spec</span>
                <h3 className="text-xl leading-snug text-ink">
                  Need a size or finish not listed?
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  80–160 GSM, food-safe PE or PLA lining, matte, gloss, UV spot
                  or hot foil. Send the spec and we will sample it in 48 hours.
                </p>
              </div>
              <Link to="/contact" className="link-arrow text-sm">
                Talk to our team
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
