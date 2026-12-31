import type { Metadata } from 'next'
import Link from 'next/link'
import { Great_Vibes } from 'next/font/google'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WaitlistForm from '../WaitlistForm'

const script = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Join The Branding Lab Waitlist | Ciara J. Evans',
  description:
    'Get in early. Join the waitlist for The Branding Lab and be first in the room when the doors open.',
  alternates: { canonical: '/branding-lab/waitlist' },
}

const STEPS = [
  {
    number: '01',
    title: 'Hold your spot',
    copy: "Your name and email put you on the list, so you're first to know when enrollment opens.",
  },
  {
    number: '02',
    title: 'Experiment by experiment',
    copy: 'Inside The Branding Lab, you build one experiment at a time, and every result saves into your Brand Blueprint.',
  },
  {
    number: '03',
    title: 'Come as you are',
    copy: 'You do not need a finished brand to start. Bring the idea, the business, or the beginning, and build from there.',
  },
]

export default function BrandingLabWaitlistPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5F0E8] font-body">
      <Navigation />

      {/* HERO */}
      <section className="bg-[#111111] pb-16 pt-36 sm:pt-44">
        <div className="section-max-width px-6">
          <p className={`${script.className} text-5xl leading-tight text-[#81D8D0] sm:text-6xl`}>
            get in early
          </p>
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-white/60">The Branding Lab</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl uppercase leading-[0.95] tracking-wide text-white sm:text-7xl">
            Be first in the room when the doors open.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Build the brand. Then learn to market it. Join the waitlist for The Branding Lab and
            hear about enrollment before anyone else.
          </p>
        </div>
      </section>

      {/* STEPS + FORM */}
      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="section-max-width px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#111111]/50">
                The Branding Lab Waitlist
              </p>
              <h2 className="font-display text-4xl uppercase leading-tight tracking-wide text-[#111111] sm:text-5xl">
                Build the brand, one experiment at a time.
              </h2>
              <ol className="mt-12 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
                {STEPS.map((step) => (
                  <li key={step.number} className="flex gap-6 py-8">
                    <span className="font-display text-4xl leading-none text-[#111111]/30">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl uppercase tracking-wide text-[#111111]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-[#111111]/70">{step.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-base leading-relaxed text-[#111111]/70">
                Want to build with Ciara J. now instead of waiting?
              </p>
              <Link
                href="/branding"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#111111] underline decoration-[#81D8D0] decoration-2 underline-offset-4 hover:decoration-[#111111]"
              >
                Work With Ciara J. Now <ArrowRight size={16} aria-hidden />
              </Link>
            </div>

            <div className="relative">
              <WaitlistForm />
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#bfe5ef] py-16 sm:py-20">
        <div className="section-max-width px-6 text-center">
          <p className={`${script.className} text-5xl leading-tight text-[#111111] sm:text-6xl`}>
            get in early
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#111111]/70">
            The Branding Lab is coming soon. Your spot on the list is how you hear about it first.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
