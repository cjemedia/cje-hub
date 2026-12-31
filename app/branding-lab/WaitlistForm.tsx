'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

type FormState = {
  firstName: string
  lastName: string
  email: string
  phone: string
  instagram: string
  tiktok: string
  brandName: string
  website: string
}

const EMPTY_FORM: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  instagram: '',
  tiktok: '',
  brandName: '',
  website: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClassName =
  'w-full border border-[#111111]/20 bg-white px-4 py-3 text-base text-[#111111] placeholder:text-[#111111]/40 focus:border-[#111111] focus:outline-none focus:ring-2 focus:ring-[#81D8D0]'
const labelClassName = 'mb-2 block text-sm font-semibold uppercase tracking-wide text-[#111111]'

export default function WaitlistForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<FormState | null>(null)

  function update(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.firstName.trim()) nextErrors.firstName = 'Please enter your first name.'
    if (!form.lastName.trim()) nextErrors.lastName = 'Please enter your last name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')
    if (!validate()) return

    setSubmitting(true)
    try {
      const response = await fetch('/api/branding-lab/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          instagram: form.instagram.trim(),
          tiktok: form.tiktok.trim(),
          brandName: form.brandName.trim(),
          website: form.website,
        }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok || !data?.success) {
        throw new Error(data?.error || 'Something went wrong. Please try again.')
      }
      setSubmitted({ ...form })
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  function submitAnother() {
    setForm(EMPTY_FORM)
    setErrors({})
    setSubmitError('')
    setSubmitted(null)
  }

  if (submitted) {
    return (
      <div className="bg-white p-8 sm:p-10" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#81D8D0] text-[#111111]">
          <Check size={22} aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-3xl uppercase tracking-wide text-[#111111] sm:text-4xl">
          You&rsquo;re on the list.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#111111]/70">
          Thank you, {submitted.firstName.trim()}. You will be first to know when enrollment for
          The Branding Lab opens.
        </p>
        <dl className="mt-8 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
          <div className="flex flex-wrap justify-between gap-2 py-4">
            <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]/50">Name</dt>
            <dd className="text-base text-[#111111]">
              {submitted.firstName.trim()} {submitted.lastName.trim()}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 py-4">
            <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]/50">Email</dt>
            <dd className="text-base text-[#111111]">{submitted.email.trim()}</dd>
          </div>
          {submitted.phone.trim() ? (
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]/50">Phone</dt>
              <dd className="text-base text-[#111111]">{submitted.phone.trim()}</dd>
            </div>
          ) : null}
          {submitted.instagram.trim() ? (
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]/50">
                Instagram
              </dt>
              <dd className="text-base text-[#111111]">{submitted.instagram.trim()}</dd>
            </div>
          ) : null}
          {submitted.tiktok.trim() ? (
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]/50">
                TikTok
              </dt>
              <dd className="text-base text-[#111111]">{submitted.tiktok.trim()}</dd>
            </div>
          ) : null}
          {submitted.brandName.trim() ? (
            <div className="flex flex-wrap justify-between gap-2 py-4">
              <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]/50">
                Brand or business
              </dt>
              <dd className="text-base text-[#111111]">{submitted.brandName.trim()}</dd>
            </div>
          ) : null}
        </dl>
        <button
          type="button"
          onClick={submitAnother}
          className="mt-8 inline-flex items-center gap-2 border border-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          Submit another response <ArrowRight size={16} aria-hidden />
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative bg-white p-8 sm:p-10">
      <h2 className="font-display text-3xl uppercase tracking-wide text-[#111111] sm:text-4xl">
        Join the waitlist
      </h2>
      <p className="mt-3 text-base leading-relaxed text-[#111111]/70">
        Tell us where to reach you. <span aria-hidden>*</span> Required.
      </p>

      {/* Honeypot: hidden from people, catches automated submissions. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="waitlist-website">Website</label>
        <input
          id="waitlist-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => update('website', event.target.value)}
        />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="waitlist-first-name" className={labelClassName}>
            First name <span aria-hidden>*</span>
          </label>
          <input
            id="waitlist-first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? 'waitlist-first-name-error' : undefined}
            className={inputClassName}
            value={form.firstName}
            onChange={(event) => update('firstName', event.target.value)}
          />
          {errors.firstName ? (
            <p id="waitlist-first-name-error" className="mt-2 text-sm text-red-700">
              {errors.firstName}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="waitlist-last-name" className={labelClassName}>
            Last name <span aria-hidden>*</span>
          </label>
          <input
            id="waitlist-last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? 'waitlist-last-name-error' : undefined}
            className={inputClassName}
            value={form.lastName}
            onChange={(event) => update('lastName', event.target.value)}
          />
          {errors.lastName ? (
            <p id="waitlist-last-name-error" className="mt-2 text-sm text-red-700">
              {errors.lastName}
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="waitlist-email" className={labelClassName}>
            Email <span aria-hidden>*</span>
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'waitlist-email-error' : undefined}
            className={inputClassName}
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
          />
          {errors.email ? (
            <p id="waitlist-email-error" className="mt-2 text-sm text-red-700">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="waitlist-phone" className={labelClassName}>
            Phone <span className="font-normal normal-case text-[#111111]/50">(optional)</span>
          </label>
          <input
            id="waitlist-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClassName}
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="waitlist-instagram" className={labelClassName}>
            Instagram <span className="font-normal normal-case text-[#111111]/50">(optional)</span>
          </label>
          <input
            id="waitlist-instagram"
            name="instagram"
            type="text"
            autoComplete="off"
            placeholder="@yourhandle"
            className={inputClassName}
            value={form.instagram}
            onChange={(event) => update('instagram', event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="waitlist-tiktok" className={labelClassName}>
            TikTok <span className="font-normal normal-case text-[#111111]/50">(optional)</span>
          </label>
          <input
            id="waitlist-tiktok"
            name="tiktok"
            type="text"
            autoComplete="off"
            placeholder="@yourhandle"
            className={inputClassName}
            value={form.tiktok}
            onChange={(event) => update('tiktok', event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="waitlist-brand" className={labelClassName}>
            Brand or business name{' '}
            <span className="font-normal normal-case text-[#111111]/50">(optional)</span>
          </label>
          <input
            id="waitlist-brand"
            name="brandName"
            type="text"
            autoComplete="organization"
            className={inputClassName}
            value={form.brandName}
            onChange={(event) => update('brandName', event.target.value)}
          />
        </div>
      </div>

      {submitError ? (
        <p role="alert" className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {submitError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#81D8D0] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {submitting ? 'Joining...' : 'Join the Waitlist'} <ArrowRight size={16} aria-hidden />
      </button>

      <p className="mt-6 text-sm leading-relaxed text-[#111111]/60">
        Your information will only be used to contact you regarding The Branding Lab.
      </p>
    </form>
  )
}
