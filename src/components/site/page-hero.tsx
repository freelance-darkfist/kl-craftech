import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { Reveal } from './reveal'

export type Crumb = { label: string; to?: string }

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  crumbs?: Array<Crumb>
  children?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-forest/[0.04]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 size-[26rem] rounded-full bg-kraft-soft/30 blur-3xl"
      />
      <div className="wrap relative flex flex-col gap-6 py-14 lg:py-20">
        {crumbs?.length ? (
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-soft">
              <li>
                <Link to="/" className="transition-colors hover:text-forest">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb, index) => (
                <li
                  key={`${crumb.label}-${index}`}
                  className="flex items-center gap-1.5"
                >
                  <ChevronRight
                    aria-hidden="true"
                    className="size-3 text-ink-soft/50"
                  />
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="transition-colors hover:text-forest"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <Reveal className="flex flex-col gap-5">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="max-w-3xl text-[2.15rem] leading-[1.08] text-ink sm:text-4xl lg:text-[3.15rem]">
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {description}
            </p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  )
}
