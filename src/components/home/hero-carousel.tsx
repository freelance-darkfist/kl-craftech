import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

type Slide = {
  src: string
  alt: string
  eyebrow: string
  caption: string
}

/**
 * Hero rotator. Runs itself — there are deliberately no next/previous controls:
 * it pauses while the visitor hovers the card and stops entirely when reduced
 * motion is requested (the first slide then stays put).
 */
const slides: Slide[] = [
  {
    src: '/images/twisted-handle-bags-row.jpg',
    alt: 'Row of natural kraft paper bags with twisted rope handles made by KL Craftech',
    eyebrow: 'In-house production',
    caption: 'Every format, printed and finished under one roof',
  },
  {
    src: '/images/custom-printed-bag.jpg',
    alt: 'Kraft paper bag printed edge to edge with a navy brand logo',
    eyebrow: 'Custom printing',
    caption: 'Four-colour flexo, offset and digital CMYK',
  },
  {
    src: '/images/flat-handle-bags.jpg',
    alt: 'Kraft paper bags with flat paper handles lined up on a retail shelf',
    eyebrow: 'Flat handle',
    caption: 'Space-saving handles for retail and promotions',
  },
  {
    src: '/images/tied-kraft-bags.jpg',
    alt: 'Kraft paper bags gathered and tied at the top, without handles',
    eyebrow: 'Handle free',
    caption: 'Gathered and tied for bakery, gifting and bulk counters',
  },
  {
    src: '/images/factory-warehouse.jpg',
    alt: 'Kraft paper rolls and finished cartons inside the KL Craftech warehouse',
    eyebrow: '200,000+ bags per shift',
    caption: 'Paper stock and press lines in Andheri, Mumbai',
  },
]

const INTERVAL_MS = 3000

export function HeroCarousel() {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const preloaded = useRef(new Set<string>())

  useEffect(() => {
    if (reduceMotion || paused) return

    const id = window.setInterval(() => {
      if (document.hidden) return
      setIndex((current) => (current + 1) % slides.length)
    }, INTERVAL_MS)

    return () => window.clearInterval(id)
  }, [paused, reduceMotion])

  // Warm the next frame so the crossfade never lands on a blank image.
  useEffect(() => {
    const next = slides[(index + 1) % slides.length]
    if (preloaded.current.has(next.src)) return
    preloaded.current.add(next.src)
    const image = new Image()
    image.src = next.src
  }, [index])

  const slide = slides[index]

  return (
    <div
      className="relative rotate-[-1.2deg] overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_40px_80px_-50px_rgba(38,51,26,0.55)]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={reduceMotion ? undefined : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: reduceMotion ? 0 : 0.9, ease: 'easeInOut' },
              scale: { duration: reduceMotion ? 0 : 3.6, ease: 'linear' },
            }}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={1400}
              height={933}
              className="size-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-ink/85 via-forest-ink/25 to-transparent p-5 pt-16 sm:pl-44">
              <p className="text-[0.68rem] font-bold tracking-[0.16em] text-kraft-soft uppercase">
                {slide.eyebrow}
              </p>
              <p className="mt-1 text-lg font-semibold text-paper">
                {slide.caption}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
