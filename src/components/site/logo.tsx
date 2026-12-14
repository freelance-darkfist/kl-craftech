import { cn } from '#/lib/utils'

type LogoProps = {
  className?: string
  showTagline?: boolean
  invert?: boolean
}

/**
 * Brand mark extracted from the supplied KL Craftech logo artwork.
 * The light-background version is transparent; the dark-background version is
 * the same mark set on a cream plate so it keeps its contrast on forest green.
 */
const marks = {
  light: {
    src: '/images/brand/kl-craftech-mark.png',
    width: 42,
    height: 48,
    className: 'h-12 w-auto',
  },
  dark: {
    src: '/images/brand/kl-craftech-mark-plate.png',
    width: 56,
    height: 56,
    className: 'size-14',
  },
} as const

export function LogoMark({
  invert = false,
  className,
}: {
  invert?: boolean
  className?: string
}) {
  const mark = invert ? marks.dark : marks.light

  return (
    <img
      src={mark.src}
      alt=""
      aria-hidden="true"
      width={mark.width}
      height={mark.height}
      decoding="async"
      className={cn('shrink-0 select-none', mark.className, className)}
    />
  )
}

export function Logo({
  className,
  showTagline = true,
  invert = false,
}: LogoProps) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <LogoMark invert={invert} />
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5">
          <span
            className={cn(
              'font-sans text-xl font-extrabold tracking-tight',
              invert ? 'text-paper' : 'text-ink',
            )}
          >
            KL
          </span>
          <span className="font-sans text-xl font-semibold tracking-[0.06em] text-forest">
            CRAFTECH
          </span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              'mt-1.5 text-[0.62rem] font-medium tracking-[0.14em] uppercase',
              invert ? 'text-paper/70' : 'text-ink-soft',
            )}
          >
            You Imagine It. We Build It.
          </span>
        ) : null}
      </span>
    </span>
  )
}
