import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { products } from '#/data/products'

export const bagTypeOptions = [
  ...products.map((product) => product.name),
  'Not sure yet — need advice',
] as const

export const quantityOptions = [
  '1,000 – 5,000 units',
  '5,000 – 25,000 units',
  '25,000 – 100,000 units',
  '100,000 – 500,000 units',
  '500,000+ units',
] as const

export const enquirySchema = z.object({
  name: z.string().min(2, 'Please tell us your name'),
  company: z.string().min(2, 'Please add your company name'),
  phone: z
    .string()
    .min(8, 'Enter a valid phone number')
    .max(20, 'Enter a valid phone number')
    .regex(/^[+]?[\d\s\-()]{8,20}$/, 'Enter a valid phone number'),
  email: z.email('Enter a valid email address'),
  bagType: z.string().min(1, 'Select a bag type'),
  quantity: z.string().min(1, 'Select an approximate quantity'),
  message: z
    .string()
    .max(1200, 'Please keep your message under 1200 characters')
    .optional(),
})

export type EnquiryInput = z.infer<typeof enquirySchema>

/**
 * Receives enquiries from the website form.
 * Deliveries are forwarded to ENQUIRY_WEBHOOK_URL when configured
 * (Slack / Zapier / Google Sheet / CRM endpoint), and always logged
 * server-side so no lead is lost during setup.
 */
export const submitEnquiry = createServerFn({ method: 'POST' })
  .validator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const reference = `KLC-${Date.now().toString(36).toUpperCase()}`

    console.info('[kl-craftech] new enquiry', { reference, ...data })

    const webhook = process.env.ENQUIRY_WEBHOOK_URL
    if (webhook) {
      try {
        await fetch(webhook, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            reference,
            receivedAt: new Date().toISOString(),
            ...data,
          }),
        })
      } catch (error) {
        console.error('[kl-craftech] enquiry webhook failed', error)
      }
    }

    return { ok: true as const, reference }
  })
