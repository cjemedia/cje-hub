import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CategoryProjects from '@/components/revamp/CategoryProjects'

export const metadata: Metadata = {
  title: 'CJE Experiences | Ciara J. Evans',
  description:
    'Thoughtfully curated events and brand experiences that bring people, purpose, and creativity all in one room.',
}

const steps = [
  {
    number: '01',
    title: 'Concept',
    description: 'We shape the idea around your audience, your brand, and the moment you want to create.',
  },
  {
    number: '02',
    title: 'Curation',
    description: 'We select the venue, partners, and details that bring the concept to life.',
  },
  {
    number: '03',
    title: 'Production',
    description: 'We manage the timeline, vendors, and on-site flow from setup to close.',
  },
  {
    number: '04',
    title: 'Guest Experience',
    description: 'We take care of your guests so the experience feels effortless from arrival to exit.',
  },
]

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] font-body overflow-x-hidden">
      <Navigation />

      <section className="bg-[#111111] pt-40 pb-20 sm:pt-48">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#81D8D0]">CJE Experiences</p>
          <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-wide text-white">
            Don&rsquo;t just host an event. Give them an experience.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Thoughtfully curated events and brand experiences that bring people, purpose, and
            creativity all in one room.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/booking?type=experience_curation&inquiry=true"
              className="inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
            >
              Create an Experience <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href="/partner-with-us?partner=experiences"
              className="inline-flex items-center gap-2 border border-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
            >
              Partner With Us <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Event Experiences
          </h2>
          <div className="mt-12">
            <CategoryProjects category="experiences" />
          </div>
        </div>
      </section>

      <section className="bg-[#bfe5ef] py-20 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            How an experience comes together
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number}>
                <p className="font-display text-5xl leading-none text-[#111111]">{step.number}</p>
                <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-[#111111]/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
