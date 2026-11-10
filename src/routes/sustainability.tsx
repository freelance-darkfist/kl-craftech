import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Check,
  Droplets,
  Factory,
  Leaf,
  Recycle,
  ShieldCheck,
  Trees,
} from 'lucide-react'
import { certifications, qualityCommitment } from '#/data/site'
import { PageHero } from '#/components/site/page-hero'
import { CtaBand } from '#/components/site/cta-band'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'
import { breadcrumbSchema, buildSeo, jsonLdScript } from '#/lib/seo'

export const Route = createFileRoute('/sustainability')({
  head: () => ({
    ...buildSeo({
      title:
        'Quality & Sustainability | Plastic-Free Kraft Packaging | KL Craftech',
      description:
        'Biodegradable, recyclable and plastic-ban compliant kraft bags tested to IS/ISO standards. Water-based inks, food-safe PE or PLA lining and BIS compliant materials from KL Craftech, Mumbai.',
      path: '/sustainability',
      image: '/images/kraft-bags-concrete.jpg',
    }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Sustainability', path: '/sustainability' },
        ]),
      ),
    ],
  }),
  component: SustainabilityPage,
})

const commitments = [
  {
    icon: Trees,
    title: 'Biodegradable by nature',
    body: 'Kraft paper breaks down naturally at end of life, so a bag that leaves your store does not become permanent waste.',
  },
  {
    icon: Recycle,
    title: 'Recyclable and reusable',
    body: 'Strong enough to be used again. Every reused bag is another brand impression that costs you nothing.',
  },
  {
    icon: Droplets,
    title: 'Water-based inks',
    body: 'We print with water-based inks as standard, keeping solvent load out of the process without dulling colour.',
  },
  {
    icon: ShieldCheck,
    title: 'Plastic ban compliant',
    body: 'Every construction we ship meets the current single-use plastic regulations for retail and food service.',
  },
  {
    icon: Leaf,
    title: 'Food-safe options',
    body: 'In-house PE or PLA lining for hot, greasy or moist food applications — with material declarations on request.',
  },
  {
    icon: Factory,
    title: 'Lower carbon footprint',
    body: 'Vertically integrated production in Mumbai means fewer hand-offs, less transport and tighter control over waste.',
  },
]

function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Our commitment to quality & the planet"
        title="Plastic is out. Kraft paper is the new standard."
        description="Single-use plastic has permanently shifted the packaging landscape. Brands that move to premium kraft now do not just comply — they lead. Kraft bags are biodegradable, reusable and a walking advertisement for your brand."
        crumbs={[{ label: 'Sustainability' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">Sustainability</span>
            <h2 className="text-2xl leading-snug text-ink sm:text-[2rem]">
              An alternative that does not ask your brand to compromise
            </h2>
            <p className="text-base leading-relaxed text-ink-soft">
              The switch away from plastic only works if the paper bag performs.
              Ours are burst-factor tested to IS/ISO standards and engineered
              for loads of up to 10 kg, with food-safe lining options for
              takeaway and quick-commerce menus.
            </p>
            <p className="text-base leading-relaxed text-ink-soft">
              We also keep the material chain short: virgin and recycled kraft
              sourced for consistency, lining produced in house, and water-based
              inks as the default. That means fewer suppliers to audit and a
              cleaner answer when your customers ask what the bag is made of.
            </p>
            <ul className="flex flex-wrap gap-2 pt-1">
              {[
                'Biodegradable',
                'Recyclable & reusable',
                'Water-based inks only',
                'Plastic ban compliant',
                'Reduced carbon footprint',
              ].map((point) => (
                <li
                  key={point}
                  className="rounded-full border border-forest/20 bg-forest/5 px-3 py-1.5 text-xs font-semibold text-forest"
                >
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/capabilities" className="link-arrow text-sm">
              See how it is manufactured
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-2xl border border-line">
              <img
                src="/images/kraft-bags-concrete.jpg"
                alt="Biodegradable kraft paper bags in natural brown finish"
                width={1400}
                height={933}
                loading="eager"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-paper/60 py-16 lg:py-20">
        <div className="wrap flex flex-col gap-12">
          <SectionHeading
            eyebrow="What we commit to"
            title="Six things true of every bag we ship"
            description="Not a marketing page — these are the specifications our QC team checks against on each production run."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
                <article className="flex h-full flex-col gap-3 rounded-xl border border-line bg-paper p-6">
                  <item.icon
                    aria-hidden="true"
                    className="size-5 text-forest"
                  />
                  <h3 className="text-lg leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Quality commitment"
              title="Every batch tested to IS/ISO standards"
              description="Weight capacity, burst factor and print quality are verified per order batch. If a batch fails a check, it does not ship."
            />
            <div className="flex flex-col gap-5">
              {qualityCommitment.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="flex gap-4 border-t border-line pt-4">
                    <span className="font-display text-sm text-kraft">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-sans text-sm font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-soft">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.08}>
            <div className="grain relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl bg-forest-ink p-7 text-paper lg:p-9">
              <h2 className="relative font-sans text-xs font-bold tracking-[0.18em] text-paper/60 uppercase">
                Compliance & certifications
              </h2>
              <ul className="relative flex flex-col gap-3">
                {certifications.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-paper/85"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-kraft"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="relative mt-auto border-t border-paper/15 pt-5 text-xs leading-relaxed text-paper/60">
                Need material declarations for an audit or a tender? Our team
                provides them with every enterprise order.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Make the switch"
        title="Move your bag programme to kraft, without the risk"
        description="We will match your current bag dimensions, recommend the right GSM and send samples before you commit to a production run."
      />
    </>
  )
}
