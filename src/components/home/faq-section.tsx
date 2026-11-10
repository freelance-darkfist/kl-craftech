import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { FaqAccordion } from '#/components/site/faq-accordion'
import { SectionHeading } from '#/components/site/section-heading'

export function FaqSection() {
  return (
    <section className="py-20 lg:py-24" id="faq">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading
            number="06"
            eyebrow="Questions, answered"
            title="What buyers ask us before the first order"
            description="Still unsure about GSM, MOQ or finishes? Send the spec and our team will recommend the right construction for your load."
          />
          <Link to="/contact" className="link-arrow text-sm">
            Ask your question
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="rounded-xl border border-line bg-paper px-6 py-2 sm:px-8">
          <FaqAccordion />
        </div>
      </div>
    </section>
  )
}
