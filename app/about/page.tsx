import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About | Ciara J. Evans',
  description:
    'Ciara J. Evans is a marketing strategist, speaker, creative entrepreneur, storyteller and founder.',
}

const VENTURES = [
  {
    name: 'CJE Media',
    copy: 'Marketing, branding and creative strategy.',
    href: '/branding',
    cta: 'Build Your Brand',
  },
  {
    name: 'CJE Experiences',
    copy: 'Experiential marketing, event curation, production and hosting.',
    href: '/experiences',
    cta: 'Create an Experience',
  },
  {
    name: 'The Branding Lab',
    copy: 'Marketing and branding education, membership and interactive brand-building tools.',
    href: 'https://lab.ciarajevans.com',
    cta: 'Explore The Lab',
    external: true,
  },
  {
    name: 'CTRL. ALT. CREATE.',
    copy: 'A co-founded creative community and experiential initiative.',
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
            About Ciara J. Evans
          </h1>
          <p className="mt-4 font-display text-2xl sm:text-3xl uppercase tracking-wide text-[#81D8D0]">
            Cool girls have cool jobs.
          </p>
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
                Ciara J. Evans is a Houston-based marketing strategist, speaker, creative
                entrepreneur, and founder. For more than a decade she has helped brands,
                businesses, and communities turn identity into visibility, experiences, and
                revenue.
              </p>
              <p>
                She founded CJE Media, her marketing and brand strategy agency; CJE Experiences,
                which curates brand events and social experiences across Houston; and The
                Branding Lab, her education community where entrepreneurs build their brands
                experiment by experiment. She also co-founded CTRL. ALT. CREATE., a creative
                community for catalysts, creatives, and emerging entrepreneurs.
              </p>
              <p>
                Her work spans brand strategy, websites, content, and live experiences for
                clients including Collective Realty Co., Southern Belle Beach Venue, and
                Girl&rsquo;s Girls The Brand. On stage, she has spoken, hosted, and facilitated
                at the NFL Hall of Fame College &amp; Career Event, the Branding &amp; Social
                Media Audit Workshop, and Ladies in Business in Chicago.
              </p>
              <p>
                Cool girls have cool jobs, and Ciara J.&rsquo;s is helping other people build
                theirs, with strategy, storytelling, and experiences that actually move people
                to action.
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
            The World of CJE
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
