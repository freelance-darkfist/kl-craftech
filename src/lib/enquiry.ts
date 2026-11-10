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
 *
 * Zero configuration: the payload is re-validated server-side, tagged with a
 * reference number and written to the server log. The form's success screen then
 * hands the fully written message to WhatsApp (or email), so the lead reaches the
 * team immediately without any API keys, SMTP credentials or environment variables.
 */
export const submitEnquiry = createServerFn({ method: 'POST' })
  .validator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const reference = `KLC-${Date.now().toString(36).toUpperCase()}`

    console.info('[kl-craftech] new enquiry', { reference, ...data })

    return { ok: true as const, reference }
  })
