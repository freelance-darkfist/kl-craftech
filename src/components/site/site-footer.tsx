import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { company, navigation } from '#/data/site'
import { products } from '#/data/products'
import { Logo } from './logo'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="grain relative overflow-hidden bg-forest-ink text-paper">
      <div className="wrap relative grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <div className="flex max-w-sm flex-col gap-5">
          <Logo invert />
          <p className="text-sm leading-relaxed text-paper/70">
            {company.description}
          </p>
          <p className="text-sm font-semibold tracking-[0.1em] text-kraft-soft uppercase">
            {company.positioning}
          </p>
        </div>

        <nav aria-label="Products" className="flex flex-col gap-3">
          <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-paper/50 uppercase">
            Products
          </h2>
          {products.map((product) => (
            <Link
              key={product.slug}
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="text-sm text-paper/75 transition-colors hover:text-kraft-soft"
            >
              {product.name}
            </Link>
          ))}
        </nav>

        <nav aria-label="Company" className="flex flex-col gap-3">
          <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-paper/50 uppercase">
            Company
          </h2>
          {navigation
            .filter((item) => item.to !== '/')
            .map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-paper/75 transition-colors hover:text-kraft-soft"
              >
                {item.label}
              </Link>
            ))}
          <a
            href={`https://wa.me/${company.whatsappHref}`}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-kraft-soft"
          >
            Chat on WhatsApp
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="font-sans text-xs font-bold tracking-[0.18em] text-paper/50 uppercase">
            Get in touch
          </h2>
          <div className="text-sm text-paper/75">
            <p className="font-semibold text-paper">{company.contactPerson}</p>
            <p className="text-paper/60">{company.contactRole}</p>
          </div>
          <a
            href={`tel:${company.phoneHref}`}
            className="flex items-start gap-2 text-sm text-paper/75 transition-colors hover:text-kraft-soft"
          >
            <Phone
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-kraft"
            />
            {company.phone}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="flex items-start gap-2 text-sm break-all text-paper/75 transition-colors hover:text-kraft-soft"
          >
            <Mail
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-kraft"
            />
            {company.email}
          </a>
          <p className="flex items-start gap-2 text-sm text-paper/75">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-kraft"
            />
            {company.addressLine}, {company.city} {company.postalCode},{' '}
            {company.country}
          </p>
          <p className="text-xs text-paper/50">{company.hours}</p>
        </div>
      </div>

      <div className="relative border-t border-paper/10">
        <div className="wrap flex flex-col gap-2 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p>
            Kraft paper bag manufacturing · {company.city}, {company.region} ·{' '}
            <span className="text-paper/70">PAN India delivery</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
