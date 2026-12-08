'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import type { PortfolioProject } from '@/lib/portfolio-data'
import { getPortfolioProjects } from '@/lib/portfolio'

// Renders only when real logo assets exist in portfolio data. With no logo
// images uploaded yet, the strip renders nothing.
export default function CredibilityStrip() {
  const [projects, setProjects] = useState<PortfolioProject[]>([])

  useEffect(() => {
    getPortfolioProjects().then(setProjects)
  }, [])

  const logos = projects.filter((p) => p.imageUrl && p.imageKind === 'logo')
  if (logos.length === 0) return null

  return (
    <section aria-label="Selected collaborations" className="border-b border-[#111111]/10 bg-[#F5F0E8] py-10">
      <div className="section-max-width px-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((project) => (
            <li key={project.slug} className="relative h-16 w-40">
              <Image
                src={project.imageUrl as string}
                alt={project.imageAlt}
                fill
                sizes="160px"
                className="object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
