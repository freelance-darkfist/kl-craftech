import { Link } from '@tanstack/react-router'
import { ArrowRight, BadgeCheck, Leaf, Truck } from 'lucide-react'
import { company, stats } from '#/data/site'
import { Button } from '#/components/ui/button'
import { Reveal } from '#/components/site/reveal'

const heroChips = [
  { icon: BadgeCheck, label: '200,000+ bags / shift' },
  { icon: Leaf, label: '100% eco-certified kraft' },
  { icon: Truck, label: 'PAN India delivery' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 size-[34rem] rounded-full bg-kraft-soft/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-40 size-[30rem] rounded-full bg-forest/10 blur-3xl"
      />

      <div className="wrap relative grid items-center gap-12 py-12 lg:grid-cols-[1.02fr_1fr] lg:gap-16 lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-paper/80 px-4 py-1.5 text-[0.68rem] font-bold tracking-[0.14em] text-forest uppercase">
              <span className="size-1.5 rounded-full bg-forest" />
              {company.positioning}
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="max-w-2xl text-[2.45rem] leading-[1.05] text-ink sm:text-5xl lg:text-[3.6rem]">
              Kraft paper bags,{' '}
              <span className="text-forest italic">engineered</span> for brands
              that ship at scale.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Twisted handle, flat handle, V-bottom and fully custom printed
              kraft bags — manufactured end to end at our Mumbai facility,
              tested to IS/ISO standards, and delivered across India in 7–14
              days.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="w-full">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full px-6 text-[0.95rem]"
              >
                <Link to="/products">
                  Explore the range
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-ink/15 bg-transparent px-6 text-[0.95rem] text-ink hover:border-forest/40 hover:bg-paper hover:text-forest"
              >
                <Link to="/contact">Get a quote in 24 hours</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="w-full">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              {heroChips.map((chip) => (
                <li
                  key={chip.label}
                  className="flex items-center gap-2 text-xs font-semibold text-ink-soft"
                >
                  <chip.icon
                    aria-hidden="true"
                    className="size-4 text-forest"
                  />
                  {chip.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative">
          <span
            aria-hidden="true"
            className="watermark pointer-events-none absolute -top-20 -right-8 hidden text-[10rem] lg:block"
          >
            KRAFT
          </span>

          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[-0.5rem] translate-y-[0.4rem] rotate-[-2.2deg] rounded-2xl border border-line bg-kraft-soft/80"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[0.35rem] translate-y-[0.25rem] rotate-[1.4deg] rounded-2xl border border-line bg-paper"
            />
            <div className="relative rotate-[-1.2deg] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_40px_80px_-50px_rgba(38,51,26,0.55)]">
              <img
                src="/images/twisted-handle-bags-row.jpg"
                alt="Row of natural kraft paper bags with twisted handles, made by KL Craftech"
                width={1400}
                height={933}
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-ink/85 via-forest-ink/25 to-transparent p-5 pt-16">
                <p className="text-[0.68rem] font-bold tracking-[0.16em] text-kraft-soft uppercase">
                  In-house production
                </p>
                <p className="mt-1 text-lg font-semibold text-paper">
                  Every format, printed and finished under one roof
                </p>
              </div>
            </div>
          </div>

          <div className="stamp absolute -top-5 -right-3 rotate-[9deg] shadow-sm">
            <span>Batch</span>
            <span>QC passed</span>
            <span>IS / ISO</span>
          </div>

          <div className="absolute -bottom-8 -left-4 hidden rounded-xl border border-line bg-paper/95 p-4 shadow-lg backdrop-blur sm:block lg:-left-10">
            <p className="font-display text-3xl leading-none text-forest">
              {stats[0].value}
            </p>
            <p className="mt-1 max-w-[9rem] text-[0.7rem] leading-snug font-semibold tracking-wide text-ink-soft uppercase">
              Bags produced per shift
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
