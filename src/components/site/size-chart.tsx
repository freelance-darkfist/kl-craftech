import { gsmGuide, sizeChart } from '#/data/site'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'

export function SizeChart() {
  return (
    <section
      className="border-y border-line bg-paper/60 py-20 lg:py-24"
      id="size-chart"
    >
      <div className="wrap flex flex-col gap-12">
        <SectionHeading
          eyebrow="Quick reference guide"
          title="Size and paper weight reference"
          description="All sizes are available in natural kraft brown and white base. Final GSM depends on bag size, load requirement and desired finish — we will confirm the right construction for your product."
        />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <Reveal>
            <div className="overflow-x-auto rounded-xl border border-line bg-paper">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <caption className="sr-only">
                  KL Craftech kraft paper bag size chart with dimensions, GSM,
                  load capacity and handle types
                </caption>
                <thead>
                  <tr className="bg-forest-ink text-paper">
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-sans text-xs font-bold tracking-[0.12em] uppercase"
                    >
                      Size
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-sans text-xs font-bold tracking-[0.12em] uppercase"
                    >
                      Dimensions
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-sans text-xs font-bold tracking-[0.12em] uppercase"
                    >
                      GSM
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-sans text-xs font-bold tracking-[0.12em] uppercase"
                    >
                      Load
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3.5 font-sans text-xs font-bold tracking-[0.12em] uppercase"
                    >
                      Best handles
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((row) => (
                    <tr
                      key={row.size}
                      className="border-t border-line even:bg-cream/40"
                    >
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-ink"
                      >
                        {row.size}
                      </th>
                      <td className="px-4 py-3 text-ink-soft">
                        {row.dimensions}
                      </td>
                      <td className="px-4 py-3 text-ink-soft">{row.gsm}</td>
                      <td className="px-4 py-3 text-ink-soft">{row.load}</td>
                      <td className="px-4 py-3 text-ink-soft">{row.handles}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-ink-soft">
              Dimensions shown as width × gusset × height. Custom dimensions
              available from 80 to 160 GSM.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-col gap-4">
              <h3 className="font-sans text-xs font-bold tracking-[0.18em] text-ink-soft uppercase">
                Paper weight (GSM) guide
              </h3>
              <ul className="flex flex-col divide-y divide-line rounded-xl border border-line bg-paper">
                {gsmGuide.map((row) => (
                  <li
                    key={row.gsm}
                    className="flex items-start justify-between gap-4 px-4 py-4"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-display text-lg leading-none text-forest">
                        {row.gsm}
                      </span>
                      <span className="text-xs text-ink-soft">
                        {row.application}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-full border border-forest/20 px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.1em] text-forest uppercase">
                      {row.strength}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-ink-soft">
                Not sure which GSM you need? KL Craftech offers free
                consultation to select the right specification for your
                application.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
