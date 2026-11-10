import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '#/components/home/hero'
import { StatsBand, TrustMarquee } from '#/components/home/stats-band'
import { ProductRange } from '#/components/home/product-range'
import { WhyKraft } from '#/components/home/why-kraft'
import { CapabilityStrip } from '#/components/home/capability-strip'
import { Sectors } from '#/components/home/sectors'
import { Process } from '#/components/home/process'
import { SustainabilityBand } from '#/components/home/sustainability-band'
import { FaqSection } from '#/components/home/faq-section'
import { CtaBand } from '#/components/site/cta-band'
import { KraftTape } from '#/components/site/kraft-tape'
import { buildSeo, faqSchema, jsonLdScript } from '#/lib/seo'

export const Route = createFileRoute('/')({
  head: () => ({
    ...buildSeo({
      title:
        'KL Craftech | Fastest Growing Kraft Paper Bag Manufacturer in India',
      description:
        'KL Craftech manufactures premium kraft paper bags in Mumbai — twisted handle, flat handle, V-bottom and custom printed paper bags. 200,000+ bags per shift, MOQ from 1,000, PAN India delivery.',
      path: '/',
      image: '/images/twisted-handle-bags-row.jpg',
    }),
    scripts: [jsonLdScript(faqSchema())],
  }),
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <StatsBand />
      <KraftTape />
      <ProductRange />
      <WhyKraft />
      <CapabilityStrip />
      <KraftTape />
      <Sectors />
      <Process />
      <SustainabilityBand />
      <FaqSection />
      <CtaBand />
    </>
  )
}
