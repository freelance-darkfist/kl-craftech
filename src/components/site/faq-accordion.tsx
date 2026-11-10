import { faqs } from '#/data/site'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#/components/ui/accordion'
import { cn } from '#/lib/utils'

type FaqAccordionProps = {
  items?: ReadonlyArray<{ question: string; answer: string }>
  className?: string
}

export function FaqAccordion({ items = faqs, className }: FaqAccordionProps) {
  return (
    <Accordion type="single" collapsible className={cn('w-full', className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.question}
          value={item.question}
          className="border-line"
        >
          <AccordionTrigger className="py-5 font-sans text-base font-semibold text-ink hover:no-underline sm:text-lg">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pr-6 text-sm leading-relaxed text-ink-soft sm:text-base">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
