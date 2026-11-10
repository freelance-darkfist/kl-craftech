import { Check } from 'lucide-react'
import { sectors } from '#/data/site'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'

export function Sectors() {
  return (
    <section className="border-y border-line bg-forest/[0.04] py-20 lg:py-24">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading
          number="04"
          eyebrow="Four sectors, one partner"
          title="From 1,000 to 1,000,000 units — built around your operation"
          description="Quick commerce, retail chains, QSR counters and corporate gifting teams each need a different bag, a different finish and a different delivery rhythm. We run all four from the same floor."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {sectors.map((sector, index) => (
            <Reveal key={sector.title} delay={index * 0.06} className="h-full">
              <article className="card-lift flex h-full flex-col gap-4 rounded-xl border border-line bg-paper p-6 lg:p-7">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl leading-snug text-ink">
                    {sector.title}
                  </h3>
                  <p className="text-[0.7rem] font-semibold tracking-[0.1em] text-kraft uppercase">
                    {sector.brands}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {sector.body}
                </p>
                <ul className="mt-auto flex flex-col gap-2 border-t border-line pt-4">
                  {sector.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-ink"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-forest"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
