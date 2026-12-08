import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PortfolioGrid from '@/components/revamp/PortfolioGrid'

export const metadata: Metadata = {
  title: 'Selected Work | Ciara J. Evans',
  description:
    'Marketing and brand strategy, event experiences, and speaking work by Ciara J. Evans and the CJE ecosystem.',
}

export default function WorkPage() {

  return (
    <main className="min-h-screen bg-[#F5F0E8] font-body overflow-x-hidden">
      <Navigation />

      <section className="bg-[#111111] pt-40 pb-20 sm:pt-48">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#81D8D0]">Selected Work</p>
          <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-wide text-white">
            Good work speaks for itself.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            A look at the brands, experiences and conversations I&rsquo;ve had the opportunity to
            bring to life.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <PortfolioGrid />
        </div>
      </section>

      <section className="bg-[#bfe5ef] py-20">
        <div className="section-max-width px-6 text-center">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
            Ready to Build?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#111111]/70">
            Whether you&rsquo;re building a brand, planning an experience or looking for your next
            speaker, let&rsquo;s make it happen.
          </p>
          <Link
            href="/booking?inquiry=true"
            className="mt-8 inline-flex items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
          >
            Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
