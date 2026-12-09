import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import CategoryProjects from '@/components/revamp/CategoryProjects'
import UpcomingExperiences from '@/components/revamp/UpcomingExperiences'

export const metadata: Metadata = {
  title: 'CJE Experiences | Ciara J. Evans',
  description:
    'Thoughtfully curated events and brand experiences that bring people, purpose, and creativity all in one room.',
}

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
          <Link
            href="/booking?type=experience_curation&inquiry=true"
            className="mt-10 inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
          >
            Create an Experience <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <p className="max-w-2xl text-lg leading-relaxed text-[#111111]/70">
            Experiential marketing, event curation, production and hosting.
          </p>
        </div>
      </section>

      <UpcomingExperiences />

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

      <section className="bg-[#bfe5ef] py-20">
        <div className="section-max-width px-6 text-center">
          <Link
            href="/booking?type=experience_curation&inquiry=true"
            className="inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Let&rsquo;s Create an Experience <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
