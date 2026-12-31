import type { Metadata } from 'next'
import Link from 'next/link'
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
    description:
      'We start with the idea, the audience, and the feeling guests should leave with.',
  },
  {
    number: '02',
    title: 'Curation',
    description:
      'Vendors, partners, and details are selected to fit the vision, not just fill the room.',
  },
  {
    number: '03',
    title: 'Production',
    description: 'Timelines, logistics, and on-site flow are handled so the day runs smoothly.',
  },
  {
    number: '04',
    title: 'Guest Experience',
    description:
      'Every touchpoint is considered, so guests feel taken care of from arrival to close.',
  },
]

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5F0E8] font-body">
      <Navigation />

      <section className="bg-[#111111] pb-[clamp(64px,9vw,104px)] pt-40 sm:pt-48">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.34em] text-[#81D8D0]">
            CJE Experiences
          </p>
          <h1 className="mb-5 mt-[22px] max-w-[900px] font-display text-[clamp(2.6rem,5.6vw,4.6rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-white">
            Don&rsquo;t just host an event. Give them an experience.
          </h1>
          <p className="max-w-[640px] text-[clamp(1.02rem,1.6vw,1.25rem)] font-light leading-[1.65] text-[#e6e6e6]">
            Thoughtfully curated events and brand experiences that bring people, purpose, and
            creativity all in one room.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/booking?type=experience_curation&inquiry=true"
              className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[10px] bg-[#81D8D0] px-[34px] py-4 text-[0.88rem] font-bold text-[#111111] transition-colors hover:bg-white hover:text-[#111111]"
            >
              Create an Experience
            </Link>
            <Link
              href="/partner-with-us?partner=experiences"
              className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[10px] border border-[#555555] bg-transparent px-[34px] py-4 text-[0.88rem] font-bold text-white transition-colors hover:border-[#81D8D0] hover:text-[#81D8D0]"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Event Experiences" className="py-[clamp(56px,8vw,96px)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
          <p className="text-[1.08rem] font-light leading-[1.65] text-[#5c5c58]">
            Experiential marketing, event curation, production and hosting.
          </p>
          <h2 className="mt-14 font-display text-[clamp(2.2rem,4.6vw,3.4rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
            Event Experiences
          </h2>
          <div className="mt-11">
            <CategoryProjects category="experiences" />
          </div>
        </div>
      </section>

      <section
        aria-label="How an experience comes together"
        className="bg-[#bfe5ef] py-[clamp(64px,9vw,110px)] text-[#111111]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
          <div className="grid items-end gap-6 min-[901px]:grid-cols-[1.25fr_0.75fr] min-[901px]:gap-[clamp(24px,5vw,72px)]">
            <h2 className="max-w-[640px] font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
              How an experience comes together
            </h2>
            <p className="max-w-[420px] text-[1.1rem] font-light leading-[1.65] text-[#111111]/80">
              From the first idea to the final guest moment, every detail has a job.
            </p>
          </div>
          <div className="mt-[clamp(48px,6vw,72px)] grid grid-cols-2 gap-x-7 gap-y-10 min-[901px]:grid-cols-4 min-[901px]:gap-[clamp(24px,3.5vw,48px)]">
            {steps.map((step) => (
              <article key={step.number} className="border-t-2 border-[#111111]/[0.32] pt-[26px]">
                <p className="font-display text-[2.1rem] font-semibold leading-none text-[#111111] min-[481px]:text-[2.6rem]">
                  {step.number}
                </p>
                <h3 className="mb-3 mt-[18px] font-display text-[1.2rem] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111] min-[481px]:text-[1.45rem]">
                  {step.title}
                </h3>
                <p className="text-[0.92rem] font-light leading-[1.65] text-[#111111]/80 min-[481px]:text-[0.98rem]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
