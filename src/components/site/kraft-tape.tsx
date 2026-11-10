import { cn } from '#/lib/utils'

/** Reinforced kraft tape divider — the site's recurring print detail. */
export function KraftTape({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('kraft-tape w-full', className)} />
  )
}
