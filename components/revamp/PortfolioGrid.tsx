'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  CATEGORY_LABELS,
  type PortfolioCategory,
  type PortfolioProject,
} from '@/lib/portfolio-data'
import { getPortfolioProjects } from '@/lib/portfolio'
import ProjectCard from './ProjectCard'

type Filter = 'all' | PortfolioCategory

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'marketing', label: CATEGORY_LABELS.marketing },
  { value: 'experiences', label: CATEGORY_LABELS.experiences },
  { value: 'speaking', label: CATEGORY_LABELS.speaking },
]

export default function PortfolioGrid() {
  const [projects, setProjects] = useState<PortfolioProject[]>([])
  const [loaded, setLoaded] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    getPortfolioProjects()
      .then(setProjects)
      .finally(() => setLoaded(true))
  }, [])

  const visible = useMemo(() => {
    const workProjects = projects.filter((p) => !p.excludeFromWork)
    return filter === 'all'
      ? workProjects
      : workProjects.filter((p) => p.categories.includes(filter))
  }, [filter, projects])

  if (!loaded || projects.length === 0) return null

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3" role="tablist" aria-label="Filter projects by category">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={`min-h-[44px] px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.025em] transition-colors max-[640px]:px-3.5 ${
              filter === f.value
                ? 'border border-[#81D8D0] bg-[#81D8D0] text-[#111111]'
                : 'bg-white text-[#111111] border border-[#111111]/20 hover:border-[#111111]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="work" />
          ))}
        </div>
      ) : null}
    </div>
  )
}
