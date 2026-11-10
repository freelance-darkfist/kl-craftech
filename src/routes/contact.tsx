import { createFileRoute } from '@tanstack/react-router'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company } from '#/data/site'
import { EnquiryForm } from '#/components/site/enquiry-form'
import { FaqAccordion } from '#/components/site/faq-accordion'
import { PageHero } from '#/components/site/page-hero'
import { SectionHeading } from '#/components/site/section-heading'
import { breadcrumbSchema, buildSeo, faqSchema, jsonLdScript } from '#/lib/seo'

export const Route = createFileRoute('/contact')({
  head: () => ({
    ...buildSeo({
      title: 'Contact KL Craftech | Kraft Paper Bag Quote in 24 Hours',
      description:
        'Request a kraft paper bag quotation from KL Craftech, Mumbai. Call +91-9004512052, email leemanullah@klcraftech.com or send your specification — every enquiry is answered within 24 working hours.',
      path: '/contact',
      image: '/images/twisted-handle-bag.jpg',
    }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ),
      jsonLdScript(faqSchema()),
    ],
  }),
  component: ContactPage,
})

const nextSteps = [
  'We review your spec and confirm the right format, GSM and finish.',
  'You receive an itemised quotation within 24 working hours.',
  'A physical sample is dispatched within 48 hours of confirmation.',
  'Production begins on approval, with PAN India delivery in 7–14 days.',
]

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you need. We will quote it within 24 hours."
        description="Share your bag format, size, quantity and branding requirements. Our team responds with pricing, sampling options and a delivery schedule."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <h2 className="text-2xl text-ink">Request a quotation</h2>
            <p className="mt-2 mb-7 text-sm leading-relaxed text-ink-soft">
              Fields marked * are required. We never share your details, and we
              do not add you to a mailing list.
            </p>
            <EnquiryForm />
          </div>

          <aside className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-cream/70 p-6">
              <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-ink-soft uppercase">
                Direct contact
              </h2>
              <div>
                <p className="font-display text-xl text-ink">
                  {company.contactPerson}
                </p>
                <p className="text-xs font-semibold tracking-[0.12em] text-ink-soft uppercase">
                  {company.contactRole}
                </p>
              </div>
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <a
                    href={`tel:${company.phoneHref}`}
                    className="flex items-start gap-2.5 font-medium text-ink transition-colors hover:text-forest"
                  >
                    <Phone
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-forest"
                    />
                    {company.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-start gap-2.5 break-all font-medium text-ink transition-colors hover:text-forest"
                  >
                    <Mail
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-forest"
                    />
                    {company.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${company.whatsappHref}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-start gap-2.5 font-medium text-ink transition-colors hover:text-forest"
                  >
                    <MessageCircle
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-forest"
                    />
                    Chat on WhatsApp
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-ink-soft">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-forest"
                  />
                  <span>
                    {company.addressLine}, {company.city} {company.postalCode}
                    <br />
                    {company.region}, {company.country}
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-ink-soft">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-forest"
                  />
                  {company.hours}
                </li>
              </ul>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapQuery)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="text-sm font-semibold text-forest hover:text-forest-deep"
              >
                View on Google Maps →
              </a>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-paper p-6">
              <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-ink-soft uppercase">
                What happens next
              </h2>
              <ol className="flex flex-col gap-3">
                {nextSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                  >
                    <span className="font-display shrink-0 text-sm text-kraft">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-paper/60 py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Before you order"
            title="Common questions about kraft paper bags"
            description="Everything buyers usually ask before placing a first order."
          />
          <div className="rounded-xl border border-line bg-paper px-6 py-2 sm:px-8">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  )
}
