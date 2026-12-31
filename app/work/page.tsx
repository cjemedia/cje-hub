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

      <section className="bg-[#111111] pb-[clamp(64px,8vw,104px)] pt-40 sm:pt-48">
        <div className="mx-auto max-w-[1392px] px-6">
          <h1 className="font-display text-[clamp(3rem,5vw,3.75rem)] font-semibold uppercase leading-[1.02] tracking-[0.025em] text-white">
            Good work speaks for itself.
          </h1>
          <p className="mt-6 max-w-[672px] text-lg font-light leading-[1.625] text-white/70">
            A look at a few brands, experiences, and conversations I&rsquo;ve had the
            opportunity to bring to life.
          </p>
        </div>
      </section>

      <section className="py-[clamp(64px,8vw,96px)]">
        <div className="mx-auto max-w-[1392px] px-6">
          <PortfolioGrid />
        </div>
      </section>

      <section className="bg-[#bfe5ef] py-20 text-[#111111]">
        <div className="mx-auto max-w-[1392px] px-6 text-center">
          <h2 className="font-display text-[clamp(2.25rem,4vw,3rem)] font-semibold uppercase leading-[1.02] tracking-[0.025em] text-[#111111]">
            Ready to Build?
          </h2>
          <p className="mx-auto mt-4 max-w-[576px] text-lg font-light leading-[1.625] text-[#111111]/70">
            Whether you&rsquo;re building a brand, planning an experience or looking for your next
            speaker, let&rsquo;s make it happen.
          </p>
          <Link
            href="/booking?inquiry=true"
            className="mt-8 inline-flex min-h-[46px] items-center gap-2 bg-[#111111] px-8 py-4 text-sm font-semibold uppercase tracking-[0.025em] text-white transition-colors hover:bg-[#2a2a2a]"
          >
            Let&rsquo;s Work Together <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
