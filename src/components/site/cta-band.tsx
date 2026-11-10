import { Link } from '@tanstack/react-router'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { company } from '#/data/site'
import { Button } from '#/components/ui/button'

type CtaBandProps = {
  eyebrow?: string
  title?: string
  description?: string
}

export function CtaBand({
  eyebrow = 'Free sample kit',
  title = 'Request your sample kit today',
  description = 'Enterprise clients receive complimentary samples within 48 hours of enquiry. Share your spec and we will match the paper, GSM and finish to your load.',
}: CtaBandProps) {
  return (
    <section className="grain relative overflow-hidden bg-forest-ink text-paper">
      <div className="wrap relative grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-20">
        <div className="flex flex-col gap-4">
          <span className="eyebrow eyebrow-invert">{eyebrow}</span>
          <h2 className="max-w-xl text-3xl leading-[1.1] text-paper sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-paper/70 sm:text-base">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-paper px-6 text-forest-ink hover:bg-kraft-soft"
            >
              <Link to="/contact">
                Request a quote
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-paper/30 bg-transparent px-5 text-paper hover:bg-paper/10 hover:text-paper"
            >
              <a href={`tel:${company.phoneHref}`}>
                <Phone aria-hidden="true" className="size-4" />
                {company.phone}
              </a>
            </Button>
          </div>
          <a
            href={`https://wa.me/${company.whatsappHref}`}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 text-sm font-semibold text-kraft-soft transition-colors hover:text-paper"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Or message us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
