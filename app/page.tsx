import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProjectCard from '@/components/revamp/ProjectCard'
import UpcomingExperiences from '@/components/revamp/UpcomingExperiences'
import { getPortfolioProjects } from '@/lib/portfolio'

export const revalidate = 3600

const PATHWAYS = [
  {
    name: 'CJE Media',
    copy: 'Strategic marketing and creative direction for brands ready to be seen, remembered and experienced.',
    cta: 'Build Your Brand',
    href: '/branding',
  },
  {
    name: 'CJE Experiences',
    copy: 'Thoughtfully curated events and brand experiences that bring people, purpose, and creativity all in one room.',
    cta: 'Create an Experience',
    href: '/experiences',
  },
  {
    name: 'Speaking & Hosting',
    copy: 'Bringing intentionality and engaging conversations to stages, panels, workshops and experiences through keynote speaking, event emceeing, panel moderation and workshop facilitation.',
    cta: 'Book Ciara J.',
    href: '/speaking',
  },
  {
    name: 'The Branding Lab',
    copy: 'A space for creatives and entrepreneurs to learn marketing, build their brands and put their ideas into action.',
    cta: 'Explore The Lab',
    href: 'https://lab.ciarajevans.com',
    external: true,
  },
]

// Approved collaboration names from the revamp brief. Logo artwork is supplied
// by Ciara; until then these render as editorial wordmarks, never as
// fabricated logos. See REVAMP_NOTES.md for the missing-asset list.
const COLLABORATIONS = [
  'Southern Belle Beach Venue',
  "Girls' Girls The Brand",
  'Tight Squeeze Acai Bar',
  'Collective Realty Co.',
  'Aston Martin Houston',
  'BMW',
  'NFL Hall of Fame',
]

const CONTENT_SERIES = [
  {
    name: 'Marketing Mondays',
    copy: 'Weekly marketing gems you can actually use, straight from the strategist.',
  },
  {
    name: 'Cool Girls Have Cool Jobs',
    copy: 'Career conversations with women building work that looks like them.',
  },
  {
    name: 'Lifestyle Diaries',
    copy: 'The behind-the-scenes of building brands, events, and a life on purpose.',
  },
]

export default async function Home() {
  const projects = await getPortfolioProjects()
  const featured = projects.filter((p) => p.featuredOnHome)

  return (
    <main className="min-h-screen bg-[#F5F0E8] font-body overflow-x-hidden">
      <Navigation />
      <h1 className="sr-only">Ciara J. Evans | Where creativity meets strategy</h1>

      {/* HERO */}
      <section className="relative bg-[#111111] pt-36 pb-0 sm:pt-44">
        <div className="section-max-width px-6">
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <div className="pb-16 lg:pb-24">
              <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#81D8D0]">
                Marketing Strategist. Speaker. Creative Entrepreneur.
              </p>
              <h2 className="font-display text-5xl sm:text-7xl uppercase leading-[0.95] tracking-wide text-white">
                Where creativity meets strategy.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
                Building brands, curating experiences and creating spaces for people to turn
                their ideas into action.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/booking?inquiry=true"
                  className="inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
                >
                  Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 border border-white/30 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-white"
                >
                  Explore My Work
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <Image
                src="/images/cje19.png"
                alt="Ciara J. Evans, editorial portrait"
                width={1200}
                height={1600}
                priority
                quality={85}
                className="h-auto w-full object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BRAND CREDIBILITY */}
      <section aria-label="Selected collaborations" className="border-b border-[#111111]/10 bg-[#F5F0E8] py-10">
        <div className="section-max-width px-6">
          <p className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-[#111111]/50">
            Brands, rooms, and stages
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {COLLABORATIONS.map((name) => (
              <li key={name} className="font-display text-lg uppercase tracking-wide text-[#111111]/60">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* THE WORLD OF CJE */}
      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#111111]/50">The World of CJE</p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            More than one way to build with me.
          </h2>
          <div className="mt-14 grid gap-px bg-[#111111]/10 sm:grid-cols-2">
            {PATHWAYS.map((pathway) => (
              <article key={pathway.name} className="flex flex-col bg-[#F5F0E8] p-8 sm:p-12">
                <h3 className="font-display text-3xl uppercase tracking-wide text-[#111111]">
                  {pathway.name}
                </h3>
                <p className="mt-4 flex-1 text-lg leading-relaxed text-[#111111]/70">{pathway.copy}</p>
                <Link
                  href={pathway.href}
                  target={pathway.external ? '_blank' : undefined}
                  rel={pathway.external ? 'noopener noreferrer' : undefined}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#111111] underline decoration-[#81D8D0] decoration-2 underline-offset-4 hover:decoration-[#111111]"
                >
                  {pathway.cta} <ArrowRight size={16} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MEET CIARA J. */}
      <section className="bg-white py-20 sm:py-28">
        <div className="section-max-width px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative h-[480px] overflow-hidden lg:h-[620px]">
              <Image
                src="/images/cje2.JPEG"
                alt="Ciara J. Evans professional portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={85}
                className="object-cover"
              />
            </div>
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#111111]/50">Meet Ciara J.</p>
              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
                Cool girls have cool jobs.
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#111111]/70">
                <p>
                  Ciara J. Evans is a multidimensional creative entrepreneur, marketing strategist,
                  speaker and founder who brings ideas to life through strategy, storytelling and
                  experiences.
                </p>
                <p>
                  As the umbrella behind CJE Media, CJE Experiences, The Branding Lab and CTRL. ALT.
                  CREATE., she builds brands that get seen, rooms people remember, and spaces where
                  creatives turn ideas into action.
                </p>
              </div>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#111111] underline decoration-[#81D8D0] decoration-2 underline-offset-4 hover:decoration-[#111111]"
              >
                Get to Know Ciara <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="bg-[#F5F0E8] py-20 sm:py-28">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#111111]/50">Selected Work</p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Good work speaks for itself.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[#111111]/70">
            A look at the brands, experiences and conversations I&rsquo;ve had the opportunity to
            bring to life.
          </p>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
            >
              Explore My Work <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* UPCOMING EXPERIENCES */}
      <UpcomingExperiences />

      {/* STAY CONNECTED */}
      <section className="bg-white py-20 sm:py-28">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#111111]/50">Stay Connected</p>
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            The conversation continues.
          </h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {CONTENT_SERIES.map((series) => (
              <article key={series.name} className="border border-[#111111]/10 p-8">
                <h3 className="font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {series.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#111111]/70">{series.copy}</p>
                <a
                  href="https://instagram.com/ciaraj.media"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#111111] underline decoration-[#81D8D0] decoration-2 underline-offset-4 hover:decoration-[#111111]"
                >
                  Watch on Instagram <ArrowRight size={16} aria-hidden />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#bfe5ef] py-20 sm:py-28">
        <div className="section-max-width px-6 text-center">
          <h2 className="font-display text-5xl sm:text-6xl uppercase tracking-wide text-[#111111]">
            Ready to Build?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#111111]/70">
            Whether you&rsquo;re building a brand, planning an experience or looking for your next
            speaker, let&rsquo;s make it happen.
          </p>
          <Link
            href="/booking?inquiry=true"
            className="mt-10 inline-flex items-center gap-2 bg-[#111111] px-10 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
