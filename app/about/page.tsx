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

// Identical to the homepage World of CJE section (Dec 31 preview).
const PATHWAYS = [
  {
    name: 'CJE Media',
    copy: 'Strategic marketing, creative direction, and lead generation campaigns for brands ready to be seen, remembered, and booked.',
    cta: 'Build Your Brand',
    href: '/branding',
  },
  {
    name: 'CJE Experiences',
    tagline: true,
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
    pill: 'Coming Soon',
    copy: 'A space for creatives and entrepreneurs to learn marketing, build their brands and put their ideas into action.',
    cta: 'Explore The Branding Lab',
    href: '/branding-lab',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] font-body overflow-x-hidden">
      <Navigation />

      <section className="bg-[#111111] pt-40 pb-20 sm:pt-48">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-[#81D8D0]">About</p>
          <h1 className="font-display text-5xl font-semibold uppercase leading-none tracking-[0.025em] text-white sm:text-6xl">
            About Ciara J. Evans
          </h1>
          <p className="mt-4 font-display text-2xl font-semibold uppercase leading-[1.2] tracking-[0.025em] text-[#81D8D0] sm:text-3xl">
            Cool girls have cool jobs.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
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
            <div className="space-y-5 text-lg font-normal leading-[1.625] text-[#111111]/80">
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
              <blockquote className="border-l-4 border-[#81D8D0] py-2 pl-6 font-display text-2xl font-semibold uppercase leading-[1.2] tracking-[0.025em] text-[#111111]">
                Where creativity meets strategy.
              </blockquote>
              <Link
                href="/booking?inquiry=true"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-[0.025em] text-white transition-colors hover:bg-[#2a2a2a]"
              >
                Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* THE WORLD OF CJE: identical to the homepage section */}
      <section className="bg-[#F5F0E8] py-[clamp(64px,9vw,110px)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
          <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.34em] text-[#8a8378]"><span aria-hidden className="h-[3px] w-9 bg-[#81D8D0]" />The World of CJE</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
            More than one way to build with me.
          </h2>
          <div className="mt-14 grid border-t border-[#ddd5c6] min-[761px]:grid-cols-2">
            {PATHWAYS.map((pathway) => (
              <article
                key={pathway.name}
                className="flex flex-col border-b border-[#ddd5c6] py-8 min-[761px]:p-[clamp(30px,4vw,52px)] min-[761px]:odd:border-r min-[761px]:odd:pl-0 min-[761px]:even:pr-0"
              >
                {pathway.pill ? (
                  <span className="mb-[18px] inline-block self-start rounded-full border border-[#111111] bg-[#81D8D0] px-3.5 py-[7px] text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#111111]">
                    {pathway.pill}
                  </span>
                ) : null}
                <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
                  {pathway.name}
                </h3>
                {pathway.tagline ? (
                  <p className="mb-0.5 mt-5 text-[1.05rem] font-semibold leading-[1.55] tracking-[0.01em] text-[#111111] lg:whitespace-nowrap">
                    <span aria-hidden className="mb-3.5 block h-[3px] w-9 bg-[#81D8D0]" />
                    Don&rsquo;t just host an event.{' '}
                    <span className="bg-[linear-gradient(transparent_64%,#81D8D0_64%)] px-0.5">
                      Give them an experience.
                    </span>
                  </p>
                ) : null}
                <p className="mb-6 mt-4 flex-1 text-[1.02rem] font-light leading-[1.7] text-[#5c5c58]">
                  {pathway.copy}
                </p>
                <Link
                  href={pathway.href}
                  className="mt-auto inline-flex min-h-[36px] items-center gap-2 self-start border-b-2 border-[#81D8D0] pb-[5px] text-[0.8rem] font-bold uppercase tracking-[0.1em] text-[#111111] hover:border-[#111111]"
                >
                  {pathway.cta} <ArrowRight size={16} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-[38px] flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <p className="text-[1.08rem] font-light leading-[1.6] text-[#5c5c58]">
              Want to sponsor, host, or support an experience?
            </p>
            <Link
              href="/partner-with-us"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 bg-[#111111] px-[30px] py-[17px] text-[0.8rem] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#2a2a2a]"
            >
              Partner With Us <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
