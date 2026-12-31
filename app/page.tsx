import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Pinyon_Script } from 'next/font/google'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import SelectedWork from '@/components/revamp/SelectedWork'
import CredibilityStrip from '@/components/revamp/CredibilityStrip'

const script = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
})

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

const CONTENT_SERIES = ['Marketing Mondays', 'Cool Girls Have Cool Jobs', 'Lifestyle Diaries']

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E8] font-body overflow-x-hidden">
      <Navigation />

      {/* HERO: papers photo (cje9.JPG, exact approved photo) as the
          full-viewport horizontal background, eyes and papers as the
          focal point, headline moved down over a dark fade. */}
      <section className="relative flex min-h-[100svh] overflow-hidden bg-[#111111] text-white">
        <Image
          src="/images/cje9.JPG"
          alt="Ciara J. Evans holding papers, eyes looking over the top"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[58%_0%] min-[861px]:object-[center_46%]"
        />
        {/* Dark fade: from the top on mobile, from the left on desktop */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.88)_0%,rgba(10,10,10,0.62)_34%,rgba(10,10,10,0.08)_58%,rgba(10,10,10,0)_72%)] min-[861px]:bg-[linear-gradient(90deg,rgba(10,10,10,0.9)_0%,rgba(10,10,10,0.74)_36%,rgba(10,10,10,0.22)_60%,rgba(10,10,10,0)_78%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(0deg,rgba(10,10,10,0.32)_0%,rgba(10,10,10,0)_42%)] min-[861px]:block"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] items-stretch px-5 sm:px-[clamp(20px,5vw,72px)]">
          <div className="flex max-w-[640px] flex-col justify-start pb-10 pt-36 min-[861px]:justify-center min-[861px]:pb-6 min-[861px]:pt-12">
            <p className="text-[0.6rem] font-medium uppercase leading-[1.8] tracking-[0.24em] text-[#81D8D0] min-[861px]:text-[0.72rem] min-[861px]:leading-[1.9] min-[861px]:tracking-[0.34em]">
              Marketing Strategist. Speaker. Creative Entrepreneur.
            </p>
            <h1 className="mt-2.5 font-display text-[clamp(1.9rem,9vw,2.4rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] min-[861px]:mb-4 min-[861px]:mt-[62px] min-[861px]:text-[clamp(3rem,6.2vw,5.6rem)]">
              Where creativity meets strategy.
            </h1>
            <p className="mt-4 max-w-[480px] text-[0.92rem] font-light leading-[1.55] text-[#f2f2f2] [text-shadow:0_1px_14px_rgba(0,0,0,0.55)] min-[861px]:mt-0 min-[861px]:text-[clamp(1rem,1.4vw,1.2rem)] min-[861px]:leading-[1.65]">
              Building brands, curating experiences and creating spaces for people to turn
              their ideas into action.
            </p>
            <div className="mt-4 flex flex-wrap gap-3.5 min-[861px]:mt-[22px]">
              <Link
                href="/booking?inquiry=true"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#81D8D0] px-4 py-3 text-[0.8rem] font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-white min-[861px]:px-6 min-[861px]:py-[13px] min-[861px]:text-[0.88rem]"
              >
                Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                href="#world"
                className="hidden min-h-[46px] items-center justify-center gap-2.5 rounded-lg border border-white/65 bg-black/25 px-6 py-[13px] text-[0.88rem] font-bold text-white transition-colors hover:border-[#81D8D0] hover:text-[#81D8D0] min-[861px]:inline-flex"
              >
                Explore the World of CJE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND CREDIBILITY: 12 real partner logos, transparent on cream */}
      <CredibilityStrip />

      {/* THE WORLD OF CJE */}
      <section id="world" className="scroll-mt-28 bg-[#F5F0E8] py-[clamp(64px,9vw,110px)]">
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

      {/* MEET CIARA J. */}
      <section className="bg-white py-[clamp(64px,9vw,110px)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
          <div className="grid items-center gap-12 min-[861px]:grid-cols-2 min-[861px]:gap-[clamp(32px,6vw,88px)]">
            <div className="relative aspect-[4/4.6] overflow-hidden min-[861px]:aspect-[4/4.4]">
              <Image
                src="/images/dec31/meet-cool-girls.jpg"
                alt="Ciara J. Evans smiling while seated at a table in conversation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={90}
                className="object-cover object-[center_52%]"
              />
            </div>
            <div>
              <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.34em] text-[#8a8378]"><span aria-hidden className="h-[3px] w-9 bg-[#81D8D0]" />Meet Ciara J.</p>
              <h2 className="mb-[22px] mt-4 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
                Cool girls have cool jobs.
              </h2>
              <div className="space-y-[18px] text-[1.08rem] font-light leading-[1.75] text-[#5c5c58]">
                <p>
                  Ciara J. Evans is a multidimensional creative entrepreneur, marketing strategist,
                  speaker and founder who brings ideas to life through strategy, storytelling and
                  experiences.
                </p>
                <p>
                  Her work is rooted in faith and built through creativity and execution. Every
                  business, community and experience is a different expression of one brand, built
                  to help people recognize what they have and actually bring it to life.
                </p>
              </div>
              <span className={`${script.className} mb-[26px] mt-1.5 block text-[2rem] leading-[1.2] text-[#111111]`}>
                I&rsquo;m becoming a woman who understands God didn&rsquo;t give me all these gifts
                to limit myself to just one.
              </span>
              <Link
                href="/about"
                className="inline-flex min-h-[36px] items-center gap-2 border-b-2 border-[#81D8D0] pb-[5px] text-[0.8rem] font-bold uppercase tracking-[0.1em] text-[#111111] hover:border-[#111111]"
              >
                Get to Know Ciara J. <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <SelectedWork />

      {/* STAY CONNECTED */}
      <section className="bg-white py-[clamp(64px,9vw,110px)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
          <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.34em] text-[#8a8378]"><span aria-hidden className="h-[3px] w-9 bg-[#81D8D0]" />Stay Connected</p>
          <div className="mt-12 grid gap-7 min-[861px]:grid-cols-3">
            {CONTENT_SERIES.map((name) => (
              <article key={name} className="border border-[#e7e0d2] px-8 py-9">
                <h3 className="mb-[26px] font-display text-[1.55rem] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
                  {name}
                </h3>
                <a
                  href="https://instagram.com/ciaraj.media"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-2 border-b-2 border-[#81D8D0] pb-[5px] text-[0.8rem] font-bold uppercase tracking-[0.1em] text-[#111111] hover:border-[#111111]"
                >
                  Instagram <ArrowRight size={16} aria-hidden />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#bfe5ef] py-[clamp(64px,9vw,110px)] text-[#111111]">
        <div className="mx-auto max-w-[1320px] px-5 text-center sm:px-[clamp(20px,5vw,72px)]">
          <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.2rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
            Ready to Build?
          </h2>
          <p className="mx-auto mb-9 mt-5 max-w-[620px] text-[1.12rem] font-light leading-[1.65] text-[#111111]/80">
            Whether you&rsquo;re building a brand, planning an experience or looking for your next
            speaker, let&rsquo;s make it happen.
          </p>
          <Link
            href="/booking?inquiry=true"
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#111111] px-[30px] py-[17px] text-[0.8rem] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#2a2a2a]"
          >
            Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
