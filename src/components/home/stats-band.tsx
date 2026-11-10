import { brandQualities, stats } from '#/data/site'
import { Reveal } from '#/components/site/reveal'

export function TrustMarquee() {
  const items = [...brandQualities, ...brandQualities]

  return (
    <div className="border-y border-line bg-paper/70 py-4">
      <div className="flex items-center gap-4 overflow-hidden">
        <span className="hidden shrink-0 pl-[max(1.25rem,calc((100vw-1200px)/2))] text-[0.62rem] font-bold tracking-[0.18em] whitespace-nowrap text-ink-soft/70 uppercase sm:block">
          Packing for
        </span>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-8">
            {items.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-8 text-sm font-semibold tracking-wide whitespace-nowrap text-ink-soft"
              >
                {item}
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-kraft"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function StatsBand() {
  return (
    <section aria-label="Key numbers" className="border-b border-line bg-cream">
      <div className="wrap grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4 lg:gap-x-6">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.06}
            className="flex flex-col gap-1 border-l border-line pl-5 first:border-l-0 first:pl-0 lg:pl-6"
          >
            <p className="font-display text-4xl leading-none text-forest lg:text-[2.9rem]">
              {stat.value}
            </p>
            <p className="mt-2 text-sm font-semibold text-ink">{stat.label}</p>
            <p className="text-xs leading-relaxed text-ink-soft">
              {stat.detail}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
