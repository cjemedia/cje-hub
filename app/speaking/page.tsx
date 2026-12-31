import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Check,
  MessageSquare,
  Mic,
  Presentation,
  Radio,
  Users,
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import WorkshopVideo from '@/components/speaking/WorkshopVideo'

export const metadata: Metadata = {
  title: 'Speaking & Hosting | Ciara J. Evans',
  description:
    'Keynote speaking, event emceeing, panel moderation and workshop facilitation by Ciara J. Evans.',
}

const FORMATS = [
  { icon: Mic, title: 'Keynote Speaker', copy: 'Inspiring opening or closing addresses that set the tone for your event.' },
  { icon: Mic, title: 'Emcee / Host', copy: 'Dynamic event hosting that keeps audiences engaged from start to finish.' },
  { icon: Presentation, title: 'Workshop Facilitator', copy: 'Interactive sessions that engage participants in hands-on learning.' },
  { icon: Radio, title: 'Panel Moderator', copy: 'Expert facilitation of conversations and panel discussions.' },
  { icon: MessageSquare, title: 'Panelist', copy: 'Thoughtful contributions to panel discussions and Q&A sessions.' },
  { icon: Users, title: 'Guest Speaker', copy: 'College, career and community talks that meet audiences where they are.' },
]

const KEYNOTES = [
  {
    title: 'Beyond the Brand: Turning Identity Into Community, Experiences, and Revenue',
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

const WORKSHOPS = [
  {
    number: '01',
    title: 'Branding & Social Media Audit Workshop',
    copy: 'A working session where Ciara J. reviews how your brand shows up online and where your content is losing people before they ever reach out.',
    leaveWith: [
      'A clear read on what is working and what is not',
      'Specific fixes for your profile, content and messaging',
      'Next steps you can act on right away',
    ],
  },
  {
    number: '02',
    title: 'Build Your Brand',
    copy: 'The foundation work Ciara J. teaches inside The Branding Lab, brought into the room: who you are, who you serve and how you want to be known.',
    leaveWith: [
      'A clearer brand identity and direction',
      'Language for who you serve and what you offer',
      'A plan for showing up consistently',
    ],
  },
  {
    number: '03',
    title: 'Content That Converts',
    copy: 'How Ciara J. plans content for CJE Media clients, so posts stop being filler and start pointing people toward your offers.',
    leaveWith: [
      'Content pillars tied to what you actually sell',
      'Hooks and formats you can repeat without starting over',
      'A simple plan for turning posts into inquiries',
    ],
  },
  {
    number: '04',
    title: 'Create an Experience',
    copy: 'The CJE Experiences approach to events people remember, from the first invite to the follow-up after the room clears.',
    leaveWith: [
      'An event concept shaped around your audience',
      'A guest journey from invite to follow-up',
      'The details checklist that makes guests feel taken care of',
    ],
  },
]

const ALSO_AVAILABLE = [
  'Purpose & Leadership',
  'Brand Storytelling',
  'College & Career Readiness',
  'Event Moderation / Hosting Packages',
]

const STAGES = [
  {
    title: 'Aligning with Purpose',
    role: 'Panel Moderator',
    image: '/images/dec31/speaking-aligning-with-purpose.jpg',
    alt: 'Aligning with Purpose event flyer',
    imageClassName: 'object-cover',
  },
  {
    title: 'Branding & Social Media Audit Workshop',
    role: 'Workshop Facilitator',
    image: '/images/dec31/speaking-beyond-the-listing.jpg',
    alt: 'Beyond the Listing workshop slide presented by Ciara J. Evans',
    imageClassName: 'object-cover object-[30%_center]',
  },
  {
    title: 'Ladies in Business',
    role: 'Workshop Facilitator',
    image: '/images/dec31/speaking-ladies-in-business.jpg',
    alt: 'Ladies in Business event flyer',
    imageClassName: 'object-cover',
  },
  {
    title: 'NFL Hall of Fame College & Career Event',
    role: 'Guest Speaker',
    image: '/portfolio/pro-football-hall-of-fame-logo.png',
    alt: 'Pro Football Hall of Fame logo',
    imageClassName: 'object-contain p-8 sm:p-10',
    metric: '400+',
    metricLabel: 'Students in attendance',
  },
]

export default function SpeakingPage() {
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
            href="/booking?type=speaking&inquiry=true"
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
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="grid gap-8 sm:grid-cols-2">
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
            <WorkshopVideo />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Signature topics
          </h2>
          <div className="mt-12">
            {KEYNOTES.map((keynote) => (
              <article
                key={keynote.title}
                className="border-b-2 border-[#81D8D0] py-6 first:border-t-2"
              >
                <h3 className="font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {keynote.title}
                </h3>
                {'copy' in keynote && keynote.copy ? (
                  <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#111111]/70">
                    {keynote.copy}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#111111]/60">
            Workshops I Lead
          </p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Learn it. Then build it in the room.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {WORKSHOPS.map((workshop) => (
              <article key={workshop.number} className="bg-white p-8 sm:p-10">
                <p className="font-display text-4xl tracking-wide text-[#81D8D0]">
                  {workshop.number}
                </p>
                <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {workshop.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#111111]/70">{workshop.copy}</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-[#111111]">
                  You leave with
                </p>
                <ul className="mt-3 space-y-2">
                  {workshop.leaveWith.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-base text-[#111111]/70">
                      <Check size={18} className="mt-0.5 shrink-0 text-[#111111]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 bg-[#111111] p-8 sm:p-10">
            <p className="max-w-3xl text-lg leading-relaxed text-white">
              Don&rsquo;t see your audience? Ciara J. builds custom workshops around your industry
              and goals, like Beyond the Listing: Turn Your Content Into Clients for real estate
              professionals.
            </p>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-[#81D8D0]">
              Also available for organizations
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
              {ALSO_AVAILABLE.map((item) => (
                <li key={item} className="text-base text-white/80">
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/booking?type=workshop&inquiry=true"
              className="mt-8 inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
            >
              Book a Workshop <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Stages she&rsquo;s graced
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
            {STAGES.map((stage) => (
              <article key={stage.title} className="text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-full bg-white ring-2 ring-[#81D8D0]">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 280px"
                    className={stage.imageClassName}
                  />
                </div>
                <h3 className="mt-6 font-display text-xl uppercase tracking-wide text-[#111111]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm uppercase tracking-wide text-[#111111]/60">
                  {stage.role}
                </p>
                {'metric' in stage && stage.metric ? (
                  <div className="mt-4">
                    <p className="font-display text-5xl tracking-wide text-[#111111]">
                      {stage.metric}
                    </p>
                    <p className="mt-1 text-sm uppercase tracking-wide text-[#111111]/60">
                      {stage.metricLabel}
                    </p>
                  </div>
                ) : null}
              </article>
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
            href="/booking?type=speaking&inquiry=true"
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
