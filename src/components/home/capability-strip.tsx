import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { capabilities, machinery } from '#/data/site'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'

export function CapabilityStrip() {
  return (
    <section className="py-20 lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[0.95fr_1fr] lg:items-start lg:gap-16">
        <Reveal className="lg:sticky lg:top-28">
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-2xl border border-line">
              <img
                src="/images/flexo-printing-machine.jpg"
                alt="Four-colour flexographic printing machine inside the KL Craftech factory"
                width={1400}
                height={933}
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-xl border border-line">
                <img
                  src="/images/v-bottom-machine.jpg"
                  alt="Kraft paper roll feeding a V-bottom bag making machine"
                  width={1400}
                  height={933}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-line">
                <img
                  src="/images/factory-warehouse.jpg"
                  alt="Kraft paper rolls and finished packaging stock at the KL Craftech warehouse"
                  width={1400}
                  height={933}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <dl className="mt-2 grid gap-2 rounded-xl border border-line bg-paper/70 p-4 text-sm">
              {machinery.map((machine) => (
                <div
                  key={machine.name}
                  className="flex flex-col gap-0.5 border-b border-line pb-2 last:border-b-0 last:pb-0"
                >
                  <dt className="font-semibold text-ink">{machine.name}</dt>
                  <dd className="text-xs text-ink-soft">{machine.model}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            number="03"
            eyebrow="State of the art production"
            title="End to end in house. No middlemen. No compromises."
            description="From paper roll to printed, glued and QC-checked bag — every process is vertically integrated inside our Mumbai facility, which means faster turnarounds, tighter tolerances and a single point of accountability."
          />

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {capabilities.map((capability, index) => (
              <Reveal key={capability.title} delay={index * 0.04}>
                <div className="flex flex-col gap-1.5">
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

          <Link to="/capabilities" className="link-arrow text-sm">
            See our manufacturing capabilities
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
