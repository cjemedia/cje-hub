'use client'

import { useMemo, useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Calendar, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import Image from 'next/image'

// Inquiry type options, in display order
const inquiryTypes: Record<string, string> = {
  existing_client: "I'm an Existing Client",
  speaking: 'Speaking Engagement',
  workshop: 'Workshop / Training',
  hosting: 'Event Hosting / Emcee',
  panel_moderator: 'Panel Moderator',
  panelist: 'Panelist',
  experience_curation: 'Experience Curation',
  website: 'Custom Website',
  brand: 'Brand Identity Consulting',
  creative: 'Creative Direction',
  lead_generation: 'Lead Generation Campaigns',
  marketing_training: 'Marketing Professional Development Training',
  partnerships: 'Brand Partnerships',
  organization: 'Organization / Corporate Inquiry',
  coaching: '1:1 Coaching',
}

// Legacy ?type= values from older links, mapped to the closest current option.
// These keys are for prefill only and do not appear in the dropdown.
const legacyInquiryTypeAliases: Record<string, string> = {
  scholarship: '1:1 Coaching',
  accelerator: '1:1 Coaching',
  portal: 'Custom Website',
  tools: 'Custom Website',
  existing_project: "I'm an Existing Client",
  experience: 'Experience Curation',
}

// Show project names in plain English, including when a link passes a slug.
function formatProjectName(rawProject: string): string {
  const trimmed = rawProject.trim()
  if (!trimmed) return ''
  const isSlugLike = /^[a-z0-9]+(?:[-_][a-z0-9]+)+$/.test(trimmed)
  if (!isSlugLike) return trimmed.replace(/\s+/g, ' ')
  return trimmed
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function BookingContent() {
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type')
  const inquiryParam = searchParams.get('inquiry')
  const projectParam = searchParams.get('project')
  const initialType = useMemo(() => {
    if (!typeParam) return null
    const normalizedType = typeParam.trim().toLowerCase()
    if (Object.prototype.hasOwnProperty.call(inquiryTypes, normalizedType)) {
      return inquiryTypes[normalizedType]
    }
    if (Object.prototype.hasOwnProperty.call(legacyInquiryTypeAliases, normalizedType)) {
      return legacyInquiryTypeAliases[normalizedType]
    }
    const labelMatch = Object.values(inquiryTypes).find(
      (label) => label.toLowerCase() === normalizedType
    )
    return labelMatch ?? null
  }, [typeParam])

  const projectName = projectParam ? formatProjectName(projectParam) : ''

  const [selectedType, setSelectedType] = useState<string | null>(initialType)
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [availableSlots, setAvailableSlots] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  // Checked by default so date/time stay hidden until unchecked; ?inquiry=true checks it too.
  const [submitAsInquiry, setSubmitAsInquiry] = useState(inquiryParam !== 'false')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: projectName ? `I'm inquiring about work like: ${projectName}. ` : '',
  })
  const [subscribe, setSubscribe] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [bookingDetails, setBookingDetails] = useState<any>(null)
  const [errorMessage, setErrorMessage] = useState<string>('')

  // Get min date (today)
  const getMinDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  // Check if date is weekend
  const isWeekend = (dateString: string) => {
    // Parse date string (YYYY-MM-DD) in local timezone to avoid timezone shift
    const [year, month, day] = dateString.split('-').map(Number)
    const date = new Date(year, month - 1, day) // month is 0-indexed
    const dayOfWeek = date.getDay()
    return dayOfWeek === 0 || dayOfWeek === 6 // Sunday or Saturday
  }

  // Fetch available slots when date changes
  useEffect(() => {
    if (selectedDate && !isWeekend(selectedDate)) {
      setLoadingSlots(true)
      setSelectedTime('') // Reset selected time
      fetch(`/api/booking/availability?date=${selectedDate}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.availableSlots) {
            setAvailableSlots(data.availableSlots)
          } else {
            setAvailableSlots([])
          }
        })
        .catch((error) => {
          console.error('Error fetching availability:', error)
          setAvailableSlots([])
        })
        .finally(() => {
          setLoadingSlots(false)
        })
    } else {
      setAvailableSlots([])
      setSelectedTime('')
    }
  }, [selectedDate])


  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
  const isFormComplete = Boolean(
    selectedType &&
      formData.name.trim() &&
      isValidEmail &&
      (submitAsInquiry ||
        (selectedDate && !isWeekend(selectedDate) && selectedTime))
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isFormComplete) {
      setErrorMessage(
        submitAsInquiry
          ? 'Please fill in all required fields'
          : 'Please complete every required field and select a weekday date and time'
      )
      setSubmitStatus('error')
      return
    }

    // Inquiry mode uses the contact API; booking mode never falls back to it.
    if (submitAsInquiry) {
      setIsSubmitting(true)
      setSubmitStatus('idle')
      setErrorMessage('')

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            company: formData.company,
            message: formData.notes || `Inquiry about: ${selectedType}${selectedDate ? `\nPreferred date: ${formatDate(selectedDate)}` : ''}${selectedTime ? `\nPreferred time: ${selectedTime}` : ''}`,
            subject: `Booking Inquiry: ${selectedType}`,
            inquiryType: selectedType,
            subscribe: subscribe,
            website: honeypot,
          }),
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Failed to submit inquiry')
        }

        setSubmitStatus('success')
        setBookingDetails({
          type: 'Inquiry',
          email: formData.email,
          message: 'We\'ll get back to you soon to schedule your consultation.',
        })
        
        // Reset form
        setFormData({ name: '', email: '', phone: '', company: '', notes: '' })
        setSubscribe(false)
        setHoneypot('')
        setSelectedDate('')
        setSelectedTime('')
        setSubmitAsInquiry(true)
        setSelectedType(null)
      } catch (error: any) {
        setSubmitStatus('error')
        setErrorMessage(error.message || 'Failed to submit inquiry. Please try again.')
      } finally {
        setIsSubmitting(false)
      }
      return
    }

    // Otherwise, create a booking
    if (!selectedDate || !selectedTime) {
      setErrorMessage('Please select a date and time, or submit as inquiry')
      setSubmitStatus('error')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const response = await fetch('/api/booking/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            company: formData.company,
            date: selectedDate,
            time: selectedTime,
            type: selectedType,
            notes: formData.notes,
            user_id: null,
            subscribe: subscribe,
            website: honeypot,
          }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create booking')
      }

      setSubmitStatus('success')
      setBookingDetails(data.booking)
      
      // Reset form
      setFormData({ name: '', email: '', phone: '', company: '', notes: '' })
      setSubscribe(false)
      setHoneypot('')
      setSelectedDate('')
      setSelectedTime('')
      setSubmitAsInquiry(true)
      setSelectedType(null)
    } catch (error: any) {
      setSubmitStatus('error')
      setErrorMessage(error.message || 'Failed to create booking. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatDate = (dateString: string) => {
    // Parse date string (YYYY-MM-DD) in local timezone to avoid timezone shift
    const [year, month, day] = dateString.split('-').map(Number)
    const date = new Date(year, month - 1, day) // month is 0-indexed
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <main className="min-h-screen bg-dark font-body overflow-x-hidden">
      <Navigation />

      <section className="min-h-screen pt-32 pb-8 sm:pt-36 sm:pb-12 md:pt-36 md:pb-16 lg:py-section">
        <div className="section-max-width">
          <div className="grid lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
            {/* Left Column - Image & Hero */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 lg:sticky lg:top-24 h-fit order-1"
            >
              <div className="relative h-[400px] sm:h-[550px] md:h-[700px] lg:h-[800px] rounded-xl sm:rounded-2xl overflow-hidden">
                <Image
                  src="/images/dec31/booking-ciara.jpg"
                  alt="Ciara J. Evans - Let's Work Together"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[57%_85%] lg:scale-[1.45] lg:origin-[57%_67%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
                <div className="absolute inset-0 flex items-end justify-center pb-8 sm:pb-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-center px-4 sm:px-8"
                  >
                    <p className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-semibold uppercase tracking-[0.04em] text-white mb-4">
                      Let&apos;s Work Together
                    </p>
                    <p className="text-white/80 text-sm sm:text-base max-w-md mx-auto">
                      Schedule a consultation and let&apos;s discuss how we can bring your vision to life.
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3 order-2"
            >
              <div className="mb-6 sm:mb-8 pt-8 sm:pt-12 md:pt-8 lg:pt-8">
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-semibold uppercase tracking-[0.04em] text-white mb-3 sm:mb-4">
                  Book a Consultation
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-white/80">
                  {submitAsInquiry
                    ? 'Share a bit about your project and we will follow up with next steps.'
                    : 'Select your preferred date and time, then share a bit about your project.'}
                </p>
              </div>

              {/* Success State */}
              {submitStatus === 'success' && bookingDetails && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-b border-accent/30 pb-8 mb-8"
                >
                  <div className="flex items-start gap-4 mb-6">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-display text-2xl font-medium uppercase tracking-[0.04em] text-white mb-3">
                        {bookingDetails.type === 'Inquiry' ? 'Inquiry Submitted' : 'Booking Confirmed'}
                      </h3>
                      <p className="text-white/60 text-sm mb-6 leading-relaxed">
                        {bookingDetails.type === 'Inquiry' 
                          ? bookingDetails.message || 'We\'ll get back to you soon to schedule your consultation.'
                          : `A confirmation email has been sent to ${bookingDetails.email}.`
                        }
                      </p>
                      {bookingDetails.type !== 'Inquiry' && (
                        <>
                          <div className="space-y-4 mb-6">
                            <div>
                              <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Session Type</p>
                              <p className="text-white font-light">{bookingDetails.type}</p>
                            </div>
                            <div>
                              <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Date & Time</p>
                              <p className="text-white font-light">{formatDate(bookingDetails.date)} at {bookingDetails.time}</p>
                            </div>
                          </div>
                          {bookingDetails.calendarLink && (
                            <a
                              href={bookingDetails.calendarLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-sm text-accent hover:text-white text-sm border-b border-accent/30 hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                              <Calendar size={16} />
                              Add to Calendar
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Error State */}
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-b border-red-500/30 pb-6 mb-8"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={18} />
                    <div>
                      <h3 className="font-display text-xl font-medium uppercase tracking-[0.04em] text-white mb-1">Booking Failed</h3>
                      <p className="text-white/60 text-sm">{errorMessage}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Booking Form */}
              {submitStatus !== 'success' && (
                <form onSubmit={handleSubmit} className="space-y-10">
                  {/* Inquiry Option - At Top */}
                  <div className="flex items-center gap-3 pb-6 border-b border-white/10">
                    <input
                      type="checkbox"
                      id="submit-as-inquiry"
                      checked={submitAsInquiry}
                      onChange={(e) => {
                        setSubmitAsInquiry(e.target.checked)
                        if (e.target.checked) {
                          setSelectedDate('')
                          setSelectedTime('')
                        }
                      }}
                      className="w-4 h-4 accent-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                    />
                    <label htmlFor="submit-as-inquiry" className="text-white/70 text-sm cursor-pointer">
                      Not ready to select a date? Check this box and complete the contact form.
                    </label>
                  </div>

                  {/* 1. Inquiry Type */}
                  <div className="border-b border-white/10 pb-6">
                    <label htmlFor="inquiry-type" className="block text-white/60 text-xs uppercase tracking-wider mb-3">
                      1. Inquiry Type
                    </label>
                    <div className="group relative">
                      <select
                        id="inquiry-type"
                        value={selectedType || ''}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-3 pr-8 text-white text-lg focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors appearance-none cursor-pointer"
                        required
                      >
                        <option value="" className="bg-dark">Select inquiry type...</option>
                        {Object.entries(inquiryTypes).map(([key, value]) => (
                          <option key={key} value={value} className="bg-dark">
                            {value}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg aria-hidden="true" className="w-4 h-4 text-accent transition-colors group-focus-within:text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* 2. Select Date */}
                  {!submitAsInquiry && (
                  <div className="border-b border-white/10 pb-6">
                    <label htmlFor="date-picker" className="block text-white/60 text-xs uppercase tracking-wider mb-4">
                      2. Select Date
                    </label>
                    
                    {/* Date Input */}
                    <div className="relative">
                      <input
                        type="date"
                        id="date-picker"
                        min={getMinDate()}
                        value={selectedDate}
                        onChange={(e) => {
                          const date = e.target.value
                          if (date) {
                            setSelectedDate(date)
                            if (isWeekend(date)) {
                              setSelectedTime('')
                            }
                          }
                        }}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-white text-lg font-light focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors cursor-pointer [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-60 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                        style={{ fontSize: '16px', colorScheme: 'dark' }}
                        required
                      />
                    </div>
                    
                    {selectedDate && isWeekend(selectedDate) && (
                      <p className="text-red-400 text-xs mt-2">Please select a weekday</p>
                    )}
                  </div>
                  )}

                  {/* 3. Select Time */}
                  {!submitAsInquiry && selectedDate && !isWeekend(selectedDate) && (
                    <div className="border-b border-white/10 pb-6">
                      <div className="flex items-center justify-between mb-4">
                        <span id="select-time-label" className="block text-white/60 text-xs uppercase tracking-wider">
                          3. Select Time
                        </span>
                        <span className="text-white/40 text-xs">
                          All times in Central Time (CT)
                        </span>
                      </div>
                      {loadingSlots ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {[...Array(8)].map((_, i) => (
                            <div
                              key={i}
                              className="h-10 bg-dark/30 rounded-sm animate-pulse"
                            />
                          ))}
                        </div>
                      ) : availableSlots.length > 0 ? (
                        <div role="group" aria-labelledby="select-time-label" className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {availableSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={selectedTime === slot}
                              onClick={() => setSelectedTime(slot)}
                              className={`h-10 rounded-sm font-body text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark ${
                                selectedTime === slot
                                  ? 'bg-accent text-black border border-accent font-semibold'
                                  : 'bg-transparent text-white/70 border border-white/10 hover:border-accent hover:text-accent'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-white/50 text-sm">No available slots for this date</p>
                      )}
                      <p className="text-white/50 text-sm mt-4">
                        Don't see a time that works?{' '}
                        <a href="mailto:media@ciarajevans.com" className="rounded-sm text-accent underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                          Contact us
                        </a>{' '}
                        to request a different time.
                      </p>
                    </div>
                  )}

                  {/* 4. Your Details */}
                  <div className="border-b border-white/10 pb-6">
                    <span className="block text-white/60 text-xs uppercase tracking-wider mb-6">
                      {submitAsInquiry ? '2. Your Details' : '4. Your Details'}
                    </span>
                    <div className="space-y-6">
                      <div>
                        <label htmlFor="full-name" className="sr-only">Full Name</label>
                        <input
                        id="full-name"
                        name="name"
                        autoComplete="name"
                        type="text"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white text-lg placeholder-white/30 focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors"
                        required
                      />
                      </div>
                      <div>
                        <label htmlFor="email-address" className="sr-only">Email Address</label>
                        <input
                        id="email-address"
                        name="email"
                        autoComplete="email"
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white text-lg placeholder-white/30 focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors"
                        required
                      />
                      </div>
                      <div>
                        <label htmlFor="phone" className="sr-only">Phone</label>
                        <input
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        type="tel"
                        placeholder="Phone (optional)"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white text-lg placeholder-white/30 focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors"
                      />
                      </div>
                      <div>
                        <label htmlFor="company" className="sr-only">Business/Company Name</label>
                        <input
                        id="company"
                        name="company"
                        autoComplete="organization"
                        type="text"
                        placeholder="Business/Company Name (optional)"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white text-lg placeholder-white/30 focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors"
                      />
                      </div>
                      <div>
                        <label htmlFor="project-notes" className="sr-only">Tell us about your project</label>
                        <textarea
                        id="project-notes"
                        name="notes"
                        placeholder="Tell us about your project (optional)"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        rows={4}
                        className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white text-lg placeholder-white/30 focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors resize-none"
                      />
                      </div>
                      {/* Honeypot field to catch bots */}
                      <input
                        type="text"
                        name="website"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        style={{ position: 'absolute', left: '-9999px' }}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                      />
                      <label htmlFor="subscribe-updates" className="flex items-start gap-3 cursor-pointer pt-2">
                        <input
                          id="subscribe-updates"
                          type="checkbox"
                          checked={subscribe}
                          onChange={(e) => setSubscribe(e.target.checked)}
                          className="mt-1 w-4 h-4 accent-accent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                        />
                        <span className="text-white/70 text-sm">
                          Keep me updated on events and offerings
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* 5. Submit Button */}
                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting || !isFormComplete}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-4 font-body text-sm font-semibold uppercase tracking-wider text-black shadow-lg transition-colors hover:bg-primary-tiffany-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-accent"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin" size={16} />
                          <span>{submitAsInquiry ? 'Submitting' : 'Confirming'}</span>
                        </>
                      ) : (
                        <>
                          <span>{submitAsInquiry ? 'Submit Inquiry' : 'Confirm Booking'}</span>
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Alternative Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-8 sm:mt-12 text-center"
              >
                <p className="text-sm sm:text-base text-white/70 mb-3 sm:mb-4">
                  Prefer to reach out directly?
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-sm sm:text-base">
                  <a
                    href="mailto:media@ciarajevans.com"
                    className="rounded-sm text-accent hover:text-white font-semibold break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    media@ciarajevans.com
                  </a>
                  <span className="text-white/40 hidden sm:inline">•</span>
                  <a
                    href="tel:7737278262"
                    className="rounded-sm text-accent hover:text-white font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    (773) 727-8262
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-dark font-body">
          <Navigation />
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-white/70">Loading...</div>
          </div>
          <Footer />
        </main>
      }
    >
      <BookingContent />
    </Suspense>
  )
}
