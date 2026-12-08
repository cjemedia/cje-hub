import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MessageSquare, Mic, Presentation, Radio, Users } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProjectCard from '@/components/revamp/ProjectCard'
import { getPortfolioProjects } from '@/lib/portfolio'

export const metadata: Metadata = {
  title: 'Speaking & Hosting | Ciara J. Evans',
  description:
    'Keynote speaking, event emceeing, panel moderation and workshop facilitation by Ciara J. Evans.',
}

export const revalidate = 3600

const FORMATS = [
  { icon: Mic, title: 'Keynote Speaker', copy: 'Inspiring opening or closing addresses that set the tone for your event.' },
  { icon: Mic, title: 'Emcee / Host', copy: 'Dynamic event hosting that keeps audiences engaged from start to finish.' },
  { icon: Radio, title: 'Panel Moderator', copy: 'Expert facilitation of conversations and panel discussions.' },
  { icon: Presentation, title: 'Workshop Facilitator', copy: 'Interactive sessions that engage participants in hands-on learning.' },
  { icon: MessageSquare, title: 'Panelist', copy: 'Thoughtful contributions to panel discussions and Q&A sessions.' },
  { icon: Users, title: 'Guest Speaker', copy: 'College, career and community talks that meet audiences where they are.' },
]

const KEYNOTES = [
  {
    title: 'Beyond the Brand: Turning Identity Into Community, Experiences, and Revenue',
    copy: 'Ciara\'s signature talk on building a brand people belong to, not just buy from.',
  },
  {
    title: 'The Power of Purpose: Finding Direction When Life Feels Uncertain',
    copy: 'A transformative talk on discovering your purpose and navigating life\'s uncertainties with clarity and confidence.',
  },
  {
    title: 'Aligned Action: How to Navigate Transitions With Intention',
    copy: 'Learn to move through life transitions with purpose, making decisions that align with your values and goals.',
  },
  {
    title: 'Your Story Is Your Advantage',
    copy: 'Discover how to leverage your unique experiences and stories to build a compelling personal brand.',
  },
  {
    title: 'Identity & Influence: Building a Life and Brand With Purpose',
    copy: 'Explore how to build an authentic brand and life that reflects your true identity and creates meaningful influence.',
  },
  {
    title: 'Purpose Over Perfection: Progress as a Lifestyle',
    copy: 'Shift from perfectionism to purpose-driven progress, embracing growth and action over perfection.',
  },
]

export default async function SpeakingPage() {
  const projects = await getPortfolioProjects()
  const speaking = projects.filter((p) => p.categories.includes('speaking'))

  return (
    <main className="min-h-screen bg-[#F5F0E8] font-body overflow-x-hidden">
      <Navigation />

      <section className="bg-[#111111] pt-40 pb-20 sm:pt-48">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#81D8D0]">Speaking & Hosting</p>
          <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-wide text-white">
            Intentionality on every stage.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Bringing intentionality and engaging conversations to stages, panels, workshops and
            experiences through keynote speaking, event emceeing, panel moderation and workshop
            facilitation.
          </p>
          <Link
            href="/booking?type=speaking"
            className="mt-10 inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
          >
            Book Ciara J. <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Ways to book her
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {FORMATS.map((format) => (
              <article key={format.title} className="bg-white p-8">
                <format.icon size={28} className="text-[#111111]" aria-hidden />
                <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {format.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#111111]/70">{format.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Signature topics
          </h2>
          <div className="mt-12 space-y-0">
            {KEYNOTES.map((keynote) => (
              <article key={keynote.title} className="border-b border-[#111111]/10 py-6">
                <h3 className="font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {keynote.title}
                </h3>
                <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#111111]/70">
                  {keynote.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Stages she&rsquo;s graced
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {speaking.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#bfe5ef] py-20">
        <div className="section-max-width px-6 text-center">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Bring Ciara J. to your stage.
          </h2>
          <Link
            href="/booking?type=speaking"
            className="mt-8 inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Book Ciara J. <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
