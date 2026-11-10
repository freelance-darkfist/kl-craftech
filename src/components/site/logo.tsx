import { cn } from '#/lib/utils'

type LogoProps = {
  className?: string
  showTagline?: boolean
  invert?: boolean
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="presentation"
      aria-hidden="true"
      className={cn('size-10 shrink-0', className)}
    >
      <path
        d="M32 3.5 60.5 32 32 60.5 3.5 32Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinejoin="miter"
      />
      <path d="M32 33 45 39.5 32 46 19 39.5Z" fill="#B4854F" />
      <path d="M32 27 45 33.5 32 40 19 33.5Z" fill="#E0CDAE" />
      <path
        d="M32 21 45 27.5 32 34 19 27.5Z"
        fill="#FBF9F2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

export function Logo({
  className,
  showTagline = true,
  invert = false,
}: LogoProps) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <LogoMark className={cn('size-10', invert ? 'text-paper' : 'text-ink')} />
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
