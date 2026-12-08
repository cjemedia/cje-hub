import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProjectCard from '@/components/revamp/ProjectCard'
import UpcomingExperiences from '@/components/revamp/UpcomingExperiences'
import { getPortfolioProjects } from '@/lib/portfolio'

export const metadata: Metadata = {
  title: 'CJE Experiences | Ciara J. Evans',
  description:
    'Thoughtfully curated events and brand experiences that bring people, purpose, and creativity all in one room.',
}

export const revalidate = 3600

const SERVICES = [
  'Experience concept and creative direction',
  'Vendor and partner coordination',
  'Sponsorship outreach and brand partnerships',
  'Guest experience and attendee communications',
  'On-site event execution and hosting',
]

export default async function ExperiencesPage() {
  const projects = await getPortfolioProjects()
  const experiences = projects.filter((p) => p.categories.includes('experiences'))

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
            href="/booking?type=hosting&inquiry=true"
            className="mt-10 inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
          >
            Create an Experience <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl uppercase tracking-wide text-[#111111]">
                What we curate
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#111111]/70">
                From wellness mornings in luxury showrooms to purpose-driven panels and community
                activations, every CJE experience is designed around how the room should feel when
                people walk in, and what they carry when they leave.
              </p>
            </div>
            <ul className="space-y-4">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="border-b border-[#111111]/10 pb-4 text-lg text-[#111111]/80"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <UpcomingExperiences />

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Rooms we&rsquo;ve built
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {experiences.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#bfe5ef] py-20">
        <div className="section-max-width px-6 text-center">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Let&rsquo;s create an experience.
          </h2>
          <Link
            href="/booking?type=hosting&inquiry=true"
            className="mt-8 inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Start Your Inquiry <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
