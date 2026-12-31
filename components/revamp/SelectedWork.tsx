'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { PortfolioProject } from '@/lib/portfolio-data'
import { getPortfolioProjects } from '@/lib/portfolio'
import ProjectCard from './ProjectCard'

export default function SelectedWork() {
  const [projects, setProjects] = useState<PortfolioProject[]>([])

  useEffect(() => {
    getPortfolioProjects().then(setProjects)
  }, [])

  // Four featured cards from the portfolio data (Southern Belle, Girl's
  // Girls, Pilates, Hall of Fame, ordered by sort_order in the database).
  // Girl's Girls falls back to the supplied logo only when the database
  // row has no image yet, so an admin-set image always wins.
  const featured = projects
    .filter((p) => p.featuredOnHome)
    .slice(0, 4)
    .map((p) =>
      !p.imageUrl && /girl/i.test(`${p.slug} ${p.name}`)
        ? { ...p, imageUrl: '/images/dec31/girls-girls-logo.jpg', imageAlt: p.imageAlt || p.name }
        : p
    )
  if (featured.length === 0) return null

  return (
    <section className="bg-[#F5F0E8] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-[clamp(20px,5vw,72px)]">
        <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-[#111111]">
          Good work speaks for itself.
        </h2>
        <p className="mt-4 max-w-2xl text-lg font-light leading-[1.65] text-[#5c5c58]">
          A look at a few brands, experiences, and conversations I&rsquo;ve had the opportunity
          to be part of.
        </p>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-12">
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
