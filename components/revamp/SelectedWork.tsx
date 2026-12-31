'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { PortfolioProject } from '@/lib/portfolio-data'
import { getPortfolioProjects } from '@/lib/portfolio'
import ProjectCard from './ProjectCard'

/**
 * Homepage teaser wording from the Dec 31 preview, where two cards run
 * shorter than their Selected Work versions.
 */
const HOME_CARD_OVERRIDES: Record<string, Partial<PortfolioProject>> = {
  'houston-holiday-pilates-experience': {
    roleLine: 'Experience Curator · Liv Xclusive',
  },
  'nfl-hall-of-fame-college-career-event': {
    name: 'College & Career Event',
    roleLine: 'Speaker',
  },
}

export default function SelectedWork() {
  const [projects, setProjects] = useState<PortfolioProject[]>([])

  useEffect(() => {
    getPortfolioProjects().then(setProjects)
  }, [])

  // Four featured cards: Southern Belle, Houston Holiday Pilates,
  // Girl's Girls, and the Hall of Fame event, in portfolio order.
  const featured = projects
    .filter((p) => p.featuredOnHome)
    .slice(0, 4)
    .map((p) => ({ ...p, ...HOME_CARD_OVERRIDES[p.slug] }))
  if (featured.length === 0) return null

  return (
    <section className="bg-[#F5F0E8] py-[clamp(64px,9vw,110px)]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
        <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-[#111111]">
          Good work speaks for itself.
        </h2>
        <p className="mt-[18px] max-w-[560px] text-[1.08rem] font-light leading-[1.65] text-[#5c5c58]">
          A look at a few brands, experiences, and conversations I&rsquo;ve had the opportunity
          to be part of.
        </p>
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="home" />
          ))}
        </div>
        <div className="mt-11">
          <Link
            href="/work"
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#111111] px-[30px] py-[17px] text-[0.8rem] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#2a2a2a]"
          >
            Explore My Work <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
