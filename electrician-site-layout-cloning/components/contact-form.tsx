'use client'

import { useState, type FormEvent } from 'react'

type SubmissionStatus = {
  kind: 'success' | 'error'
  message: string
} | null

export function ContactForm({ idPrefix = 'quote' }: { idPrefix?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<SubmissionStatus>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    setIsSubmitting(true)

    const form = event.currentTarget
    const values = new FormData(form)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.get('name'),
          phone: values.get('phone'),
          email: values.get('email'),
          message: values.get('message'),
          smsConsent: values.get('smsConsent') === 'on',
          website: values.get('website'),
        }),
      })
      const result = (await response.json()) as { error?: string }

      if (!response.ok) {
        throw new Error(result.error ?? 'We could not save your request. Please try again.')
      }

      form.reset()
      setStatus({
        kind: 'success',
        message: 'Your request has been saved. Automatic email and text alerts are not configured, so the business will not receive an instant notification.',
      })
    } catch (error) {
      setStatus({
        kind: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Leave this field empty</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="font-semibold" htmlFor={`${idPrefix}-name`}>
            Name <span className="text-primary">(Required)</span>
          </label>
          <input
            autoComplete="name"
            className="min-h-12 rounded-sm border border-input bg-background px-3 text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
            id={`${idPrefix}-name`}
            maxLength={120}
            name="name"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-semibold" htmlFor={`${idPrefix}-phone`}>
            Phone <span className="text-primary">(Required)</span>
          </label>
          <input
            autoComplete="tel"
            className="min-h-12 rounded-sm border border-input bg-background px-3 text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
            id={`${idPrefix}-phone`}
            maxLength={40}
            name="phone"
            required
            type="tel"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="font-semibold" htmlFor={`${idPrefix}-email`}>
          Email <span className="text-primary">(Required)</span>
        </label>
        <input
          autoComplete="email"
          className="min-h-12 rounded-sm border border-input bg-background px-3 text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
          id={`${idPrefix}-email`}
          maxLength={320}
          name="email"
          required
          type="email"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="font-semibold" htmlFor={`${idPrefix}-message`}>
          How can we help? <span className="text-primary">(Required)</span>
        </label>
        <textarea
          className="min-h-36 resize-y rounded-sm border border-input bg-background px-3 py-3 text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
          id={`${idPrefix}-message`}
          maxLength={5000}
          name="message"
          required
          rows={5}
        />
      </div>

      <fieldset className="flex flex-col gap-3 border-0 p-0">
        <legend className="font-semibold">Optional text-message consent</legend>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-background/90">
          <input
            className="mt-1 size-5 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            name="smsConsent"
            type="checkbox"
          />
          <span>
            I agree to receive customer-care text messages about this inquiry at the number provided. Consent is optional and is not a condition of purchase. Message and data rates may apply. Reply STOP to opt out or HELP for help. This form records your choice but does not send text messages or enroll you in marketing texts.
          </span>
        </label>
      </fieldset>

      <p className="text-sm leading-relaxed text-background/75">
        Read our{' '}
        <a className="font-semibold text-background underline underline-offset-4 hover:text-background/80" href="#privacy-notice">
          privacy notice
        </a>{' '}
        to learn how this form handles your information.
      </p>

      <button
        className="inline-flex min-h-12 w-fit items-center justify-center rounded-sm bg-primary px-6 font-semibold text-primary-foreground transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? 'Sending…' : 'Submit request'}
      </button>

      <p
        aria-live="polite"
        className={`min-h-6 text-sm leading-relaxed ${status?.kind === 'error' ? 'text-background' : 'text-background/90'}`}
        role={status?.kind === 'error' ? 'alert' : 'status'}
      >
        {status?.message ?? ''}
      </p>

    </form>
  )
}
