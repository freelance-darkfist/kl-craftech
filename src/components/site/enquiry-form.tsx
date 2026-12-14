import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react'
import {
  bagTypeOptions,
  enquirySchema,
  quantityOptions,
  submitEnquiry,
} from '#/lib/enquiry'
import type { EnquiryInput } from '#/lib/enquiry'
import { company } from '#/data/site'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Textarea } from '#/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

const fieldClass =
  'h-11 rounded-lg border-line bg-paper text-[0.95rem] placeholder:text-ink-soft/50 focus-visible:border-forest'

export function EnquiryForm() {
  const [result, setResult] = useState<{
    reference: string
    summary: EnquiryInput
  } | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      company: '',
      phone: '',
      email: '',
      bagType: '',
      quantity: '',
      message: '',
    },
  })

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = form

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null)
    try {
      const response = await submitEnquiry({ data: values })
      setResult({ reference: response.reference, summary: values })
      reset()
    } catch {
      setSubmitError(
        'Something went wrong while sending your enquiry. Please call or WhatsApp us and we will pick it up straight away.',
      )
    }
  })

  if (result) {
    const summaryLines = [
      `Hi ${company.name}, this is ${result.summary.name} from ${result.summary.company}.`,
      `Enquiry reference: ${result.reference}`,
      `Requirement: ${result.summary.bagType} — ${result.summary.quantity}`,
      result.summary.message ? `Notes: ${result.summary.message}` : '',
      `You can reach me on ${result.summary.phone} or ${result.summary.email}.`,
    ].filter(Boolean)

    const messageText = summaryLines.join('\n')
    const whatsappHref = `https://wa.me/${company.whatsappHref}?text=${encodeURIComponent(messageText)}`
    const emailHref = `mailto:${company.email}?subject=${encodeURIComponent(
      `Quote request ${result.reference} — ${result.summary.company}`,
    )}&body=${encodeURIComponent(messageText)}`

    return (
      <div className="flex flex-col items-start gap-4 rounded-xl border border-forest/25 bg-paper p-8">
        <CheckCircle2 aria-hidden="true" className="size-10 text-forest" />
        <div>
          <h3 className="text-2xl text-ink">Enquiry ready to send</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
            Thank you, {result.summary.name}. Your reference is{' '}
            <strong className="font-semibold text-ink">
              {result.reference}
            </strong>
            . Tap below to hand the details straight to our team on WhatsApp —
            the message is already written for you. We reply to every enquiry
            within 24 working hours with an itemised quotation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="rounded-full">
            <a href={whatsappHref} target="_blank" rel="noreferrer noopener">
              <MessageCircle aria-hidden="true" className="size-4" />
              Send on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <a href={emailHref}>
              <Send aria-hidden="true" className="size-4" />
              Send by email
            </a>
          </Button>
          <Button
            variant="ghost"
            className="rounded-full"
            onClick={() => setResult(null)}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Your name *</Label>
        <Input
          id="name"
          autoComplete="name"
          placeholder="Full name"
          className={fieldClass}
          aria-invalid={Boolean(errors.name) || undefined}
          {...register('name')}
        />
        {errors.name ? (
          <p className="text-xs text-destructive">{errors.name.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="company">Company *</Label>
        <Input
          id="company"
          autoComplete="organization"
          placeholder="Brand or business name"
          className={fieldClass}
          aria-invalid={Boolean(errors.company) || undefined}
          {...register('company')}
        />
        {errors.company ? (
          <p className="text-xs text-destructive">{errors.company.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="phone">Phone / WhatsApp *</Label>
        <Input
          id="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91 90000 00000"
          className={fieldClass}
          aria-invalid={Boolean(errors.phone) || undefined}
          {...register('phone')}
        />
        {errors.phone ? (
          <p className="text-xs text-destructive">{errors.phone.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Work email *</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className={fieldClass}
          aria-invalid={Boolean(errors.email) || undefined}
          {...register('email')}
        />
        {errors.email ? (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="bagType">Bag type *</Label>
        <Controller
          control={control}
          name="bagType"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                id="bagType"
                aria-invalid={Boolean(errors.bagType) || undefined}
                className="h-11 w-full rounded-lg border-line bg-paper focus-visible:border-forest"
              >
                <SelectValue placeholder="Select a format" />
              </SelectTrigger>
              <SelectContent>
                {bagTypeOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.bagType ? (
          <p className="text-xs text-destructive">{errors.bagType.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="quantity">Estimated quantity *</Label>
        <Controller
          control={control}
          name="quantity"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                id="quantity"
                aria-invalid={Boolean(errors.quantity) || undefined}
                className="h-11 w-full rounded-lg border-line bg-paper focus-visible:border-forest"
              >
                <SelectValue placeholder="Select a range" />
              </SelectTrigger>
              <SelectContent>
                {quantityOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.quantity ? (
          <p className="text-xs text-destructive">{errors.quantity.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="message">Anything else? (optional)</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Sizes, GSM, printing, finishes, delivery city…"
          className="min-h-28 rounded-lg border-line bg-paper text-[0.95rem] placeholder:text-ink-soft/50 focus-visible:border-forest"
          {...register('message')}
        />
      </div>

      {submitError ? (
        <p role="alert" className="text-sm text-destructive sm:col-span-2">
          {submitError}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink-soft">
          We reply within 24 working hours. Samples ship in 48 hours.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="h-12 rounded-full px-6"
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send aria-hidden="true" className="size-4" />
              Request a quote
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
