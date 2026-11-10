import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Package } from 'lucide-react'
import type { Product } from '#/data/products'
import { cn } from '#/lib/utils'

type ProductCardProps = {
  product: Product
  className?: string
  priority?: boolean
}

export function ProductCard({
  product,
  className,
  priority = false,
}: ProductCardProps) {
  return (
    <article
      className={cn(
        'card-lift group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 z-10 w-1.5 bg-gradient-to-b from-kraft/80 via-kraft/50 to-kraft/25"
      />
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-[4/3] overflow-hidden bg-kraft-soft/40"
        aria-label={`${product.name} — view details`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-paper/95 px-3 py-1 font-sans text-[0.65rem] font-bold tracking-[0.16em] text-forest uppercase">
          {product.code} · {product.shortName}
        </span>
        <span
          aria-hidden="true"
          className="absolute right-4 bottom-3 font-display text-[2.6rem] leading-none text-paper/85 drop-shadow-sm"
        >
          {product.code}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl leading-snug text-ink">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="transition-colors hover:text-forest"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">
          {product.summary}
        </p>

        <dl className="mt-1 grid grid-cols-2 gap-3 border-t border-line pt-4 text-xs">
          <div className="flex flex-col gap-1">
            <dt className="font-semibold tracking-[0.12em] text-ink-soft/80 uppercase">
              MOQ
            </dt>
            <dd className="flex items-center gap-1.5 font-medium text-ink">
              <Package aria-hidden="true" className="size-3.5 text-forest" />
              {product.moq.replace(' units per design', ' units')}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-semibold tracking-[0.12em] text-ink-soft/80 uppercase">
              Lead time
            </dt>
            <dd className="font-medium text-ink">{product.leadTime}</dd>
          </div>
        </dl>

        <Link
          to="/products/$slug"
          params={{ slug: product.slug }}
          className="link-arrow mt-auto pt-3 text-sm"
        >
          View details
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  )
}
