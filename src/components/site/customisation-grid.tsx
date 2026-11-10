import { customisation } from '#/data/site'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'

export function CustomisationGrid() {
  return (
    <section className="py-20 lg:py-24" id="customisation">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading
          eyebrow="Full end to end customisation"
          title="Every bag built to your exact specification"
          description="Mix and match across all four categories — paper, printing, finishing and handle structure — on any bag format."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {customisation.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-xl border border-line bg-paper p-6">
                <h3 className="font-sans text-sm font-bold tracking-[0.1em] text-forest uppercase">
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm leading-relaxed text-ink-soft before:mt-2 before:size-1 before:shrink-0 before:rounded-full before:bg-kraft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
