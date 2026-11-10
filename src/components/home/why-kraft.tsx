import {
  BadgeCheck,
  Leaf,
  Megaphone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { valueProps } from '#/data/site'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'

const iconMap: Record<string, LucideIcon> = {
  leaf: Leaf,
  shield: ShieldCheck,
  sparkles: Sparkles,
  trending: TrendingUp,
  megaphone: Megaphone,
  badge: BadgeCheck,
}

export function WhyKraft() {
  return (
    <section className="border-y border-line bg-paper/60 py-20 lg:py-24">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading
          number="02"
          eyebrow="The case for kraft"
          title="Why India's fastest growing brands choose kraft packaging"
          description="Single-use plastic is out. Kraft paper bags are biodegradable, reusable and a walking advertisement for your brand — and they now perform better than the plastic they replace."
        />

        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {valueProps.map((value, index) => {
            const Icon = iconMap[value.icon] ?? Leaf
            return (
              <Reveal key={value.title} delay={index * 0.05}>
                <div className="flex h-full flex-col gap-3 border-t border-line pt-5">
                  <Icon aria-hidden="true" className="size-5 text-forest" />
                  <h3 className="font-sans text-base font-bold tracking-tight text-ink">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {value.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
