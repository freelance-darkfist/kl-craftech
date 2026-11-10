import type { ReactNode } from 'react'
import { cn } from '#/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  number?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  invert?: boolean
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

export function SectionHeading({
  eyebrow,
  number,
  title,
  description,
  align = 'left',
  invert = false,
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow ? (
        <span className={cn('eyebrow', invert && 'eyebrow-invert')}>
          {number ? (
            <span className="font-display text-[0.8rem] tracking-normal text-kraft normal-case">
              {number}
            </span>
          ) : null}
          {eyebrow}
        </span>
      ) : null}
      <Heading
        className={cn(
          'max-w-3xl text-3xl leading-[1.1] sm:text-4xl lg:text-[2.9rem]',
          invert ? 'text-paper' : 'text-ink',
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            'max-w-2xl text-base leading-relaxed sm:text-lg',
            invert ? 'text-paper/75' : 'text-ink-soft',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
