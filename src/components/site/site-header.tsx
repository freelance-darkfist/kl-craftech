import { useEffect, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react'
import { company, navigation } from '#/data/site'
import { Logo } from './logo'
import { Button } from '#/components/ui/button'

const navLinkClass =
  'relative py-1 text-sm font-medium text-ink-soft transition-colors hover:text-forest after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-forest after:transition-transform after:duration-300 hover:after:scale-x-100 data-[status=active]:text-forest data-[status=active]:after:scale-x-100'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <div className="bg-forest-ink text-paper/85">
        <div className="wrap flex h-9 items-center justify-between gap-4 text-[0.7rem] font-medium tracking-[0.06em]">
          <p className="truncate">
            <span className="text-kraft-soft">Supplying PAN India</span>
            <span className="mx-2 hidden text-paper/30 sm:inline">|</span>
            <span className="text-kraft-soft">FSC and FSSC 22000 certified</span>
            <span className="mx-2 hidden text-paper/30 sm:inline">|</span>
            <span className="hidden sm:inline">{company.positioning}</span>
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={`tel:${company.phoneHref}`}
              className="flex items-center gap-1.5 transition-colors hover:text-kraft-soft"
            >
              <Phone aria-hidden="true" className="size-3" />
              <span className="hidden sm:inline">{company.phone}</span>
              <span className="sm:hidden">Call</span>
            </a>
            <a
              href={`mailto:${company.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-kraft-soft md:flex"
            >
              <Mail aria-hidden="true" className="size-3" />
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-cream/85 backdrop-blur-md">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Link
            to="/"
            aria-label={`${company.name} — home`}
            className="shrink-0"
          >
            <Logo />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === '/' }}
                className={navLinkClass}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              size="lg"
              className="hidden h-11 rounded-full px-5 sm:inline-flex"
            >
              <Link to="/contact">
                Get a quote
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-forest/40 hover:text-forest lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-line bg-cream lg:hidden"
            >
              <nav
                aria-label="Mobile"
                className="wrap flex flex-col gap-1 py-5"
              >
                {navigation.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === '/' }}
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-paper data-[status=active]:bg-paper data-[status=active]:text-forest"
                  >
                    {item.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-ink-soft/60"
                    />
                  </Link>
                ))}
                <div className="mt-3 flex flex-col gap-3 border-t border-line pt-4">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 w-full rounded-full"
                  >
                    <Link to="/contact">Request a quote</Link>
                  </Button>
                  <div className="flex flex-col gap-2 text-sm text-ink-soft">
                    <a
                      href={`tel:${company.phoneHref}`}
                      className="flex items-center gap-2"
                    >
                      <Phone
                        aria-hidden="true"
                        className="size-4 text-forest"
                      />
                      {company.phone}
                    </a>
                    <a
                      href={`mailto:${company.email}`}
                      className="flex items-center gap-2"
                    >
                      <Mail aria-hidden="true" className="size-4 text-forest" />
                      {company.email}
                    </a>
                  </div>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  )
}
