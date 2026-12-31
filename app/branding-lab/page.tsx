import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Great_Vibes } from 'next/font/google'
import { ArrowRight, Check, Lock } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const script = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Branding Lab | Coming Soon | Ciara J. Evans',
  description:
    'The Branding Lab is coming soon. Build your brand experiment by experiment, save every result into your Brand Blueprint, and learn to market what you built. Join the waitlist.',
  alternates: { canonical: '/branding-lab' },
}

const STEPS = [
  {
    number: '01',
    title: 'Run the experiment',
    copy: 'Each experiment asks the right questions and walks you through one piece of your brand at a time.',
  },
  {
    number: '02',
    title: 'See yourself clearly',
    copy: 'Your answers come back synthesized, not echoed, until you can say: this is exactly how I show up.',
  },
  {
    number: '03',
    title: 'Build your Blueprint',
    copy: 'Every result saves into your Brand Blueprint, so your brand lives in one place you can actually use.',
  },
]

const EXPERIMENTS = [
  { name: 'Experiment 01', status: 'Done', detail: 'Saved to your Blueprint', state: 'done' },
  { name: 'Experiment 02', status: 'Up next', detail: 'Ready when you are', state: 'next' },
  { name: 'Experiment 03', status: 'Locked', detail: 'Unlocks as you build', state: 'locked' },
] as const

export default function BrandingLabComingSoonPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5F0E8] font-body">
      <Navigation />

      {/* HERO */}
      <section className="relative bg-[#111111] pt-36 sm:pt-44">
        <div className="section-max-width px-6">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <div className="pb-16 lg:pb-24">
              <p className={`${script.className} text-5xl leading-tight text-[#81D8D0] sm:text-6xl`}>
                coming soon
              </p>
              <p className="mt-6 text-sm uppercase tracking-[0.3em] text-white/60">
                The Branding Lab
              </p>
              <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-wide text-white sm:text-7xl">
                Build the brand. Then learn to market it.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                The Branding Lab builds your brand experiment by experiment. Every result saves
                into your Brand Blueprint, and marketing becomes one piece of a brand you already
                understand, not the whole puzzle.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/branding-lab/waitlist"
                  className="inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
                >
                  Join the Waitlist <ArrowRight size={16} aria-hidden />
                </Link>
                <Link
                  href="/branding"
                  className="inline-flex items-center gap-2 border border-white/30 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-[#81D8D0] hover:text-[#81D8D0]"
                >
                  Work With Ciara J. Now
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/15">
                <Image
                  src="/images/cje2.JPEG"
                  alt="Ciara J. Evans, founder of The Branding Lab"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={90}
                  className="origin-top scale-[1.15] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSIDE THE BRANDING LAB */}
      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#111111]/50">
            Inside The Branding Lab
          </p>
          <h2 className="font-display text-4xl uppercase tracking-wide text-[#111111] sm:text-5xl">
            One experiment at a time.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#111111]/70">
            No blank page. No guessing. The Branding Lab takes you through guided experiments,
            and what you discover in each one becomes part of your Brand Blueprint.
          </p>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-2">
            <ol className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
              {STEPS.map((step) => (
                <li key={step.number} className="flex gap-6 py-8">
                  <span className="font-display text-4xl leading-none text-[#81D8D0]">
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

            {/* Mock progress panel */}
            <div
              className="bg-[#111111] p-8 text-white sm:p-10"
              role="img"
              aria-label="Preview of The Branding Lab progress panel: Experiment 01 done and saved, Experiment 02 up next, Experiment 03 locked, with progress toward your Brand Blueprint."
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl uppercase tracking-wide">Your experiments</h3>
                <p className="text-sm uppercase tracking-[0.2em] text-[#81D8D0]">1 of 3</p>
              </div>
              <div
                className="mt-5 h-1.5 w-full bg-white/15"
                role="progressbar"
                aria-valuenow={33}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Experiment progress"
              >
                <div className="h-full w-1/3 bg-[#81D8D0]" />
              </div>
              <ul className="mt-8 divide-y divide-white/10">
                {EXPERIMENTS.map((experiment) => (
                  <li key={experiment.name} className="flex items-center gap-4 py-5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                        experiment.state === 'done'
                          ? 'border-[#81D8D0] bg-[#81D8D0] text-[#111111]'
                          : experiment.state === 'next'
                            ? 'border-[#81D8D0] text-[#81D8D0]'
                            : 'border-white/20 text-white/40'
                      }`}
                    >
                      {experiment.state === 'done' ? (
                        <Check size={18} aria-hidden />
                      ) : experiment.state === 'next' ? (
                        <ArrowRight size={18} aria-hidden />
                      ) : (
                        <Lock size={16} aria-hidden />
                      )}
                    </span>
                    <div className="flex-1">
                      <p
                        className={`font-display text-xl uppercase tracking-wide ${
                          experiment.state === 'locked' ? 'text-white/40' : 'text-white'
                        }`}
                      >
                        {experiment.name}
                      </p>
                      <p className="text-sm text-white/50">{experiment.detail}</p>
                    </div>
                    <p
                      className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                        experiment.state === 'done'
                          ? 'border-[#81D8D0] bg-[#81D8D0] text-[#111111]'
                          : experiment.state === 'next'
                            ? 'border-[#81D8D0] text-[#81D8D0]'
                            : 'border-white/20 text-white/40'
                      }`}
                    >
                      {experiment.status}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border border-[#81D8D0]/40 bg-[#81D8D0]/10 p-6">
                <p className="font-display text-xl uppercase tracking-wide text-white">
                  Your Brand Blueprint
                </p>
                <p className="mt-2 text-base leading-relaxed text-white/70">
                  Everything you build, saved in one place and ready to use.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#bfe5ef] py-20 sm:py-28">
        <div className="section-max-width px-6 text-center">
          <p className={`${script.className} text-5xl leading-tight text-[#111111] sm:text-6xl`}>
            get in early
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl uppercase leading-tight tracking-wide text-[#111111] sm:text-6xl">
            Be first in the room when the doors open.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#111111]/70">
            Join the waitlist for The Branding Lab and be first to know when enrollment opens.
          </p>
          <div className="mt-10 flex justify-center">
            <Link
              href="/branding-lab/waitlist"
              className="inline-flex items-center gap-2 bg-[#111111] px-10 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
            >
              Join the Waitlist <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
