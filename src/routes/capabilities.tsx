import { createFileRoute } from '@tanstack/react-router'
import { Check, Gauge, Printer, Settings2 } from 'lucide-react'
import {
  capabilities,
  certifications,
  machinery,
  qualityCommitment,
} from '#/data/site'
import { PageHero } from '#/components/site/page-hero'
import { CtaBand } from '#/components/site/cta-band'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'
import { breadcrumbSchema, buildSeo, jsonLdScript } from '#/lib/seo'

export const Route = createFileRoute('/capabilities')({
  head: () => ({
    ...buildSeo({
      title:
        'Manufacturing Capabilities | Kraft Paper Bag Plant in Mumbai | KL Craftech',
      description:
        '200,000+ kraft paper bags per shift, four-colour flexographic printing, V-bottom bag lines, in-house PE and PLA lining, and IS/ISO batch testing — all under one roof in Mumbai.',
      path: '/capabilities',
      image: '/images/flexo-printing-machine.jpg',
    }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Capabilities', path: '/capabilities' },
        ]),
      ),
    ],
  }),
  component: CapabilitiesPage,
})

const machineryImages = [
  {
    image: '/images/flexo-printing-machine.jpg',
    alt: 'Four-colour flexographic printing machine at KL Craftech',
    icon: Printer,
  },
  {
    image: '/images/v-bottom-machine.jpg',
    alt: 'V-bottom paper bag making machine running a kraft paper roll',
    icon: Settings2,
  },
  {
    image: '/images/bag-making-machine.jpg',
    alt: 'High speed paper bag production line inside the factory',
    icon: Gauge,
  },
]

function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="State of the art production"
        title="A kraft paper bag plant built for enterprise volume"
        description="Prakash SPBM2C360 V-bottom machines, four-colour flexographic printing and a Nanjing high-speed multi-layer line — every process vertically integrated in our Mumbai facility."
        crumbs={[{ label: 'Capabilities' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="wrap flex flex-col gap-12">
          <SectionHeading
            eyebrow="Inside the plant"
            title="The machines behind the consistency"
            description="Capacity is only useful if it repeats. Our line is configured so that the 100th bag of a run matches the first — same glue line, same print registration, same burst strength."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {machinery.map((machine, index) => {
              const visual = machineryImages[index] ?? machineryImages[0]
              return (
                <Reveal
                  key={machine.name}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <article className="card-lift flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper">
                    <div className="overflow-hidden">
                      <img
                        src={visual.image}
                        alt={visual.alt}
                        width={1400}
                        height={933}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-6">
                      <visual.icon
                        aria-hidden="true"
                        className="size-5 text-forest"
                      />
                      <h3 className="text-lg leading-snug text-ink">
                        {machine.name}
                      </h3>
                      <p className="text-[0.7rem] font-bold tracking-[0.12em] text-kraft uppercase">
                        {machine.model}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {machine.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper/60 py-16 lg:py-20">
        <div className="wrap flex flex-col gap-12">
          <SectionHeading
            eyebrow="Our capabilities"
            title="What we manufacture, print and finish in house"
            description="From 80 GSM boutique gift bags to 160 GSM e-commerce bags with food-safe lining and hot foil branding."
          />
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability, index) => (
              <Reveal key={capability.title} delay={index * 0.04}>
                <div className="flex h-full flex-col gap-2 border-t border-line pt-5">
                  <span className="font-display text-sm text-kraft">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-sans text-base font-bold tracking-tight text-ink">
                    {capability.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {capability.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Quality commitment"
              title="Every batch tested, not just the first one"
              description="Testing is built into the run, not bolted on at the end. If a batch does not clear weight, burst and print checks, it does not leave the floor."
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
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-forest-ink p-7 text-paper lg:p-9">
              <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-paper/60 uppercase">
                Compliance & certifications
              </h2>
              <ul className="flex flex-col gap-3">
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
              <p className="mt-auto border-t border-paper/15 pt-5 text-xs leading-relaxed text-paper/60">
                Documentation for BIS compliance, food-safe material
                declarations and export quality standards is available on
                request with every enterprise order.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Capacity check"
        title="Tell us your monthly volume — we will confirm the slot"
        description="Share your bag format, printing requirement and monthly run rate. We will confirm capacity, sampling date and a delivery plan across your cities."
      />
    </>
  )
}
