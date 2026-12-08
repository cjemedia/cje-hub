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

  const featured = projects.filter((p) => p.featuredOnHome)
  if (featured.length === 0) return null

  return (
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
  )
}
