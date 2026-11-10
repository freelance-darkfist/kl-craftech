import { Link } from '@tanstack/react-router'
import { ArrowRight, Check } from 'lucide-react'
import { certifications, qualityCommitment } from '#/data/site'
import { Reveal } from '#/components/site/reveal'

const sustainabilityPoints = [
  'Biodegradable',
  'Recyclable & reusable',
  'Water-based inks only',
  'Plastic ban compliant',
  'Reduced carbon footprint',
]

export function SustainabilityBand() {
  return (
    <section className="grain relative overflow-hidden bg-forest-ink text-paper">
      <div className="wrap relative grid gap-12 py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-6">
          <span className="eyebrow eyebrow-invert">
            Quality & sustainability
          </span>
          <h2 className="max-w-xl text-3xl leading-[1.1] text-paper sm:text-4xl lg:text-[2.9rem]">
            Every batch tested. Every bag accountable.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-paper/70 sm:text-base">
            Weight capacity, burst factor and print quality are verified per
            order batch against IS/ISO standards. The same discipline applies to
            what goes into the paper — water-based inks, virgin or recycled
            kraft, and linings produced in house.
          </p>

          <ul className="flex flex-wrap gap-2">
            {sustainabilityPoints.map((point) => (
              <li
                key={point}
                className="rounded-full border border-paper/20 px-3 py-1.5 text-xs font-medium text-paper/80"
              >
                {point}
              </li>
            ))}
          </ul>

          <Link
            to="/sustainability"
            className="link-arrow text-sm text-kraft-soft hover:text-paper"
          >
            Our quality & sustainability commitment
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="grid gap-8">
          <Reveal>
            <div className="grid gap-4 rounded-xl border border-paper/15 bg-paper/[0.04] p-6">
              <h3 className="font-sans text-xs font-bold tracking-[0.18em] text-paper/60 uppercase">
                Compliance & certifications
              </h3>
              <ul className="grid gap-2.5">
                {certifications.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-paper/85"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-kraft"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-3">
            {qualityCommitment.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="flex h-full flex-col gap-2 border-t border-paper/15 pt-4">
                  <h3 className="font-sans text-sm font-bold text-paper">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-paper/60">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
