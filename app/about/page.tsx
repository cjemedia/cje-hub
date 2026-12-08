import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About | Ciara J. Evans',
  description:
    'Ciara J. Evans is a Houston-based marketing strategist, speaker, creative entrepreneur and founder of CJE Media, CJE Experiences and The Branding Lab.',
}

const VENTURES = [
  {
    name: 'CJE Media',
    copy: 'A storytelling-driven marketing agency for brand strategy, content, social media and website strategy.',
    href: '/branding',
    cta: 'Build Your Brand',
  },
  {
    name: 'CJE Experiences',
    copy: 'Event experience curation coordinating vendors, partners, sponsorships and attendee communications for brand events.',
    href: '/experiences',
    cta: 'Create an Experience',
  },
  {
    name: 'The Branding Lab',
    copy: 'An interactive branding education community where creatives build their brand through seven guided experiments.',
    href: 'https://lab.ciarajevans.com',
    cta: 'Explore The Lab',
    external: true,
  },
  {
    name: 'CTRL. ALT. CREATE.',
    copy: 'A creative community co-founded with Alex for catalysts, creatives and emerging entrepreneurs.',
    href: '/partnerships',
    cta: 'Partner With Us',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] font-body overflow-x-hidden">
      <Navigation />

      <section className="bg-[#111111] pt-40 pb-20 sm:pt-48">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#81D8D0]">About</p>
          <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-wide text-white">
            Cool girls have cool jobs.
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div className="relative h-[520px] overflow-hidden lg:h-[640px]">
              <Image
                src="/images/cje4.JPG"
                alt="Ciara J. Evans presenting at an event"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={85}
                className="object-cover"
              />
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-[#111111]/80">
              <p>
                Ciara J. Evans is a Houston-based marketing strategist, creative entrepreneur,
                speaker, event experience curator and content creator. Her personal brand is the
                umbrella connecting her businesses, professional services, educational resources and
                creative partnerships.
              </p>
              <p>
                She founded CJE Media, CJE Experiences and The Branding Lab, co-founded CTRL. ALT.
                CREATE., and serves as a regional admissions counselor for Morgan State University.
                Across every venture, the work sits at the intersection of creativity, strategy,
                storytelling, community and experiences.
              </p>
              <p>
                With more than a decade of public speaking and years of admissions and brand work,
                Ciara helps brands get seen, rooms get remembered, and people turn their ideas into
                action.
              </p>
              <blockquote className="border-l-4 border-[#81D8D0] py-2 pl-6 font-display text-2xl uppercase tracking-wide text-[#111111]">
                Where creativity meets strategy.
              </blockquote>
              <Link
                href="/booking?inquiry=true"
                className="inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
              >
                Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            The world she&rsquo;s building
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {VENTURES.map((venture) => (
              <article key={venture.name} className="border border-[#111111]/10 p-8">
                <h3 className="font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {venture.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#111111]/70">{venture.copy}</p>
                <Link
                  href={venture.href}
                  target={venture.external ? '_blank' : undefined}
                  rel={venture.external ? 'noopener noreferrer' : undefined}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#111111] underline decoration-[#81D8D0] decoration-2 underline-offset-4 hover:decoration-[#111111]"
                >
                  {venture.cta} <ArrowRight size={16} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
