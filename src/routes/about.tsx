import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Factory,
  Handshake,
  Leaf,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { company, stats } from '#/data/site'
import { PageHero } from '#/components/site/page-hero'
import { CtaBand } from '#/components/site/cta-band'
import { SectionHeading } from '#/components/site/section-heading'
import { Reveal } from '#/components/site/reveal'
import { buildSeo, breadcrumbSchema, jsonLdScript } from '#/lib/seo'

export const Route = createFileRoute('/about')({
  head: () => ({
    ...buildSeo({
      title: 'About KL Craftech | Kraft Paper Bag Manufacturer in Mumbai',
      description:
        'KL Craftech is a Mumbai based kraft paper bag manufacturer with 200,000+ bags per shift of in-house capacity, four-colour printing and PAN India distribution. You Imagine It. We Build It.',
      path: '/about',
      image: '/images/factory-warehouse.jpg',
    }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]),
      ),
    ],
  }),
  component: AboutPage,
})

const pillars = [
  {
    icon: Factory,
    title: 'One roof, start to finish',
    body: 'Paper sourcing, printing, bag making, lining, finishing and QC all happen inside our Mumbai facility. Nothing is outsourced, so nothing is lost in translation.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality is a batch habit',
    body: 'Weight capacity, burst factor and print quality are checked per order batch against IS/ISO standards — not once a year, every single run.',
  },
  {
    icon: Leaf,
    title: 'Built for the plastic-free era',
    body: 'Biodegradable kraft, water-based inks and food-safe PE or PLA lining give brands a compliant alternative that still performs.',
  },
  {
    icon: Handshake,
    title: 'Partners, not vendors',
    body: 'A dedicated account manager, 48-hour sampling and 24-hour quotations keep enterprise packaging programmes moving without follow-ups.',
  },
]

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About KL Craftech"
        title={
          <>
            You imagine it.{' '}
            <span className="text-forest italic">We build it.</span>
          </>
        }
        description="KL Craftech is a Mumbai based kraft paper bag manufacturer supplying retail chains, quick commerce platforms, QSR brands and corporate gifting teams across India — with the capacity of a large plant and the responsiveness of a specialist."
        crumbs={[{ label: 'About' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="flex flex-col gap-5">
              <span className="eyebrow">Our story</span>
              <h2 className="text-2xl leading-snug text-ink sm:text-[2rem]">
                Built in Mumbai, supplying PAN India
              </h2>
              <p className="text-base leading-relaxed text-ink-soft">
                Single-use plastic has permanently shifted the packaging
                landscape. Brands that move to premium kraft now do not just
                comply — they lead. KL Craftech exists to make that move simple:
                a manufacturer that can quote quickly, sample in 48 hours and
                then hold quality steady over lakhs of bags.
              </p>
              <p className="text-base leading-relaxed text-ink-soft">
                Our Andheri (East) facility runs flexographic four-colour
                printing, dedicated V-bottom bag machines and a high-speed
                multi-layer production line. That combination is why buyers from
                e-commerce, grocery, pharmacy and QSR chains can consolidate
                their entire bag programme with one partner.
              </p>
              <div className="mt-2 grid grid-cols-2 gap-6 border-t border-line pt-6">
                {stats.slice(0, 2).map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <p className="font-display text-3xl leading-none text-forest">
                      {stat.value}
                    </p>
                    <p className="text-xs leading-relaxed font-semibold text-ink">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <Link to="/capabilities" className="link-arrow text-sm">
                Inside our manufacturing facility
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2">
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-2xl border border-line">
                <img
                  src="/images/kraft-bags-concrete.jpg"
                  alt="Natural kraft paper bags standing on a work surface"
                  width={1400}
                  height={933}
                  loading="eager"
                  decoding="async"
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-xl border border-line">
                  <img
                    src="/images/bag-making-machine.jpg"
                    alt="Bag making machine gluing kraft paper bags at the KL Craftech factory"
                    width={1400}
                    height={933}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-line">
                  <img
                    src="/images/tied-kraft-bags.jpg"
                    alt="Kraft paper bags tied with twine, ready for dispatch"
                    width={1400}
                    height={933}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="border-y border-line bg-paper/60 py-16 lg:py-20">
        <div className="wrap flex flex-col gap-12">
          <SectionHeading
            eyebrow="How we work"
            title="A manufacturing partner that behaves like part of your team"
            description="Four commitments shape every order, whether it is 1,000 handle-free bags for a new bakery or 500,000 printed bags for a quick-commerce rollout."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 0.06}
                className="h-full"
              >
                <article className="flex h-full flex-col gap-3 rounded-xl border border-line bg-paper p-6">
                  <pillar.icon
                    aria-hidden="true"
                    className="size-5 text-forest"
                  />
                  <h3 className="text-xl leading-snug text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {pillar.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-6 rounded-2xl border border-line bg-paper p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="flex flex-col gap-4">
            <span className="eyebrow">Leadership</span>
            <h2 className="text-2xl leading-snug text-ink sm:text-[2rem]">
              Talk directly to the person who runs the plant
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
              No call centres, no layer of account executives. Enquiries reach
              our managing partner and are answered with a real specification, a
              real price and a real date.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-xl border border-line bg-cream/60 p-6">
            <div>
              <p className="font-display text-xl text-ink">
                {company.contactPerson}
              </p>
              <p className="text-xs font-semibold tracking-[0.12em] text-ink-soft uppercase">
                {company.contactRole}
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`tel:${company.phoneHref}`}
                className="flex items-center gap-2 font-medium text-ink transition-colors hover:text-forest"
              >
                <Phone aria-hidden="true" className="size-4 text-forest" />
                {company.phone}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 break-all font-medium text-ink transition-colors hover:text-forest"
              >
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-forest"
                />
                {company.email}
              </a>
            </div>
            <Link
              to="/contact"
              className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-forest"
            >
              Send your requirement
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Free sample kit"
        title="See the paper, the print and the finish before you commit"
        description="Enterprise clients receive a complimentary sample kit within 48 hours of enquiry — including the GSM and finish we would recommend for your product."
      />
    </>
  )
}
