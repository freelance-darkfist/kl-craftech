import { orderSteps } from '#/data/site'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'

export function Process() {
  return (
    <section className="py-20 lg:py-24">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading
          number="05"
          eyebrow="How to order"
          title="Five simple steps from enquiry to delivery"
          description="No agency layers, no vague timelines. You talk to the people who run the machines."
        />

        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {orderSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.05} className="bg-paper">
              <div className="flex h-full flex-col gap-3 p-6">
                <span className="font-display text-2xl leading-none text-kraft">
                  {step.step}
                </span>
                <h3 className="font-sans text-base font-bold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
