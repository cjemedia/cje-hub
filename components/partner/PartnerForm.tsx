'use client'

import { useId, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export type PartnerChoice = 'experiences' | 'ctrl' | 'both'

const PARTNER_OPTIONS: { value: PartnerChoice; label: string }[] = [
  { value: 'experiences', label: 'CJE Experiences' },
  { value: 'ctrl', label: 'CTRL. ALT. CREATE.' },
  { value: 'both', label: 'Both' },
]

const INTEREST_OPTIONS = [
  'Sponsor financially',
  'Host an event at our space',
  'Provide a venue',
  'In-kind support',
  'Vendor / pop-up',
  'Other',
] as const

type Interest = (typeof INTEREST_OPTIONS)[number]

interface SubmittedSummary {
  partnerLabel: string
  interests: string[]
  name: string
  organization: string
  email: string
  phone: string
  message: string
}

const inputClasses =
  'w-full border border-[#111111]/20 bg-white px-4 py-3 text-base text-[#111111] placeholder:text-[#111111]/40 focus:border-[#111111] focus:outline-none focus:ring-2 focus:ring-[#81D8D0]'

const labelClasses = 'mb-2 block text-sm font-semibold uppercase tracking-wide text-[#111111]'

export default function PartnerForm({
  defaultPartner = 'both',
}: {
  defaultPartner?: PartnerChoice
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const [partnerWith, setPartnerWith] = useState<PartnerChoice>(defaultPartner)
  const [interests, setInterests] = useState<Interest[]>([])
  const [name, setName] = useState('')
  const [organization, setOrganization] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null)

  function toggleInterest(option: Interest) {
    setInterests((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option]
    )
  }

  function resetForm() {
    setPartnerWith(defaultPartner)
    setInterests([])
    setName('')
    setOrganization('')
    setEmail('')
    setPhone('')
    setMessage('')
    setWebsite('')
    setError(null)
    setSubmitted(null)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (interests.length === 0) {
      setError('Tell us how you want to partner. Pick at least one option under "I\'m interested in."')
      return
    }
    if (!name.trim() || !organization.trim() || !email.trim()) {
      setError('Name, organization, and email are required.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/partner-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          partnerWith,
          interests,
          name: name.trim(),
          organization: organization.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          message: message.trim() || undefined,
          website,
        }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok || !data?.success) {
        throw new Error(data?.error || 'Something went wrong. Please try again.')
      }
      setSubmitted({
        partnerLabel:
          PARTNER_OPTIONS.find((option) => option.value === partnerWith)?.label ?? partnerWith,
        interests: [...interests],
        name: name.trim(),
        organization: organization.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-white p-8 sm:p-12">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#81D8D0] text-[#111111]">
          <Check size={22} aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-4xl uppercase tracking-wide text-[#111111] sm:text-5xl">
          We got it.
        </h2>
        <dl className="mt-8 space-y-4 text-base leading-relaxed text-[#111111]/80">
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]">
              Partnering with
            </dt>
            <dd>{submitted.partnerLabel}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]">
              Interested in
            </dt>
            <dd>{submitted.interests.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]">From</dt>
            <dd>
              {submitted.name}, {submitted.organization} ({submitted.email})
            </dd>
          </div>
          {submitted.phone ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]">
                Phone
              </dt>
              <dd>{submitted.phone}</dd>
            </div>
          ) : null}
          {submitted.message ? (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-[#111111]">
                Message
              </dt>
              <dd>{submitted.message}</dd>
            </div>
          ) : null}
        </dl>
        <button
          type="button"
          onClick={resetForm}
          className="mt-10 inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
        >
          Submit another inquiry <ArrowRight size={16} aria-hidden />
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative bg-white p-8 sm:p-12">
      <h2 className="font-display text-4xl uppercase tracking-wide text-[#111111] sm:text-5xl">
        Get in the room.
      </h2>
      <p className="mt-3 text-base leading-relaxed text-[#111111]/70">
        Tell us how you want to partner. <span aria-hidden>*</span> Required.
      </p>

      <fieldset className="mt-10">
        <legend className={labelClasses}>I want to partner with *</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {PARTNER_OPTIONS.map((option) => {
            const id = `${uid}-partner-${option.value}`
            const selected = partnerWith === option.value
            return (
              <label
                key={option.value}
                htmlFor={id}
                className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-base transition-colors ${
                  selected
                    ? 'border-[#81D8D0] bg-[#bfe5ef] text-[#111111]'
                    : 'border-[#111111]/20 bg-white text-[#111111]/80 hover:border-[#111111]/50'
                }`}
              >
                <input
                  id={id}
                  type="radio"
                  name={`${uid}-partnerWith`}
                  value={option.value}
                  checked={selected}
                  onChange={() => setPartnerWith(option.value)}
                  required
                  className="h-4 w-4 shrink-0 accent-[#81D8D0]"
                />
                {option.label}
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className={labelClasses}>I&rsquo;m interested in *</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {INTEREST_OPTIONS.map((option) => {
            const id = `${uid}-interest-${option.replace(/[^a-zA-Z0-9]+/g, '-')}`
            const selected = interests.includes(option)
            return (
              <label
                key={option}
                htmlFor={id}
                className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-base transition-colors ${
                  selected
                    ? 'border-[#81D8D0] bg-[#bfe5ef] text-[#111111]'
                    : 'border-[#111111]/20 bg-white text-[#111111]/80 hover:border-[#111111]/50'
                }`}
              >
                <input
                  id={id}
                  type="checkbox"
                  value={option}
                  checked={selected}
                  onChange={() => toggleInterest(option)}
                  className="h-4 w-4 shrink-0 accent-[#81D8D0]"
                />
                {option}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClasses}>
            Name *
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-organization`} className={labelClasses}>
            Organization *
          </label>
          <input
            id={`${uid}-organization`}
            type="text"
            autoComplete="organization"
            required
            value={organization}
            onChange={(event) => setOrganization(event.target.value)}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={labelClasses}>
            Email *
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={labelClasses}>
            Phone{' '}
            <span className="font-normal normal-case text-[#111111]/50">(optional)</span>
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={inputClasses}
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor={`${uid}-message`} className={labelClasses}>
          Message{' '}
          <span className="font-normal normal-case text-[#111111]/50">(optional)</span>
        </label>
        <textarea
          id={`${uid}-message`}
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={inputClasses}
        />
      </div>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      {error ? (
        <p role="alert" className="mt-6 border border-red-700 bg-red-50 px-4 py-3 text-base text-red-800">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#81D8D0] hover:text-[#111111] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? 'Sending...' : 'Send Partner Inquiry'}
        <ArrowRight size={16} aria-hidden />
      </button>
    </form>
  )
}
