'use client'

import { useEffect, useState } from 'react'
import type { PortfolioCategory, PortfolioProject } from '@/lib/portfolio-data'
import { getPortfolioProjects } from '@/lib/portfolio'
import ProjectCard from './ProjectCard'

export default function CategoryProjects({ category }: { category: PortfolioCategory }) {
  const [projects, setProjects] = useState<PortfolioProject[]>([])

  useEffect(() => {
    getPortfolioProjects().then(setProjects)
  }, [])

  const visible = projects
    .filter((p) => p.categories.includes(category))
    .sort((a, b) => a.sortOrder - b.sortOrder)
  if (visible.length === 0) return null

  return (
    <div className="grid gap-7 md:grid-cols-2">
      {visible.map((project) => (
        <ProjectCard key={project.slug} project={project} variant="experiences" />
      ))}
    </div>
  )
}
