import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import {
  CATEGORY_CTAS,
  CATEGORY_LABELS,
  type PortfolioProject,
} from '@/lib/portfolio-data'
import ImpactMetric from './ImpactMetric'

function initials(name: string) {
  return name
    .replace(/[^a-zA-Z ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  const primaryCategory = project.categories[0] ?? 'marketing'
  const cta = CATEGORY_CTAS[primaryCategory]
  const inquiryHref = `${cta.href}&project=${encodeURIComponent(project.name)}`

  return (
    <article className="group flex flex-col bg-white border border-[#111111]/10 hover:border-[#111111]/30 transition-colors">
      <div className="flex items-center justify-center py-10 bg-[#F5F0E8]">
        {project.imageUrl ? (
          <div className="relative h-36 w-36 rounded-full overflow-hidden bg-white">
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              fill
              sizes="144px"
              className="object-contain p-3"
            />
          </div>
        ) : (
          <div
            className="flex h-36 w-36 items-center justify-center rounded-full bg-[#bfe5ef] font-display text-4xl tracking-wide text-[#111111]"
            role="img"
            aria-label={project.imageAlt}
          >
            {initials(project.name)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#111111]/50">
          {project.categories.map((c) => CATEGORY_LABELS[c]).join(' · ')}
        </p>
        <h3 className="font-display text-2xl uppercase tracking-wide text-[#111111]">
          {project.name}
        </h3>
        <p className="text-sm font-medium text-[#111111]/80">
          {project.role}
          {project.host ? ` · Hosted by ${project.host}` : ''}
          {project.location ? ` · ${project.location}` : ''}
        </p>
        <p className="text-base leading-relaxed text-[#111111]/70">{project.description}</p>

        {project.metric ? (
          <div className="mt-2 bg-[#F5F0E8] px-5 py-4">
            <ImpactMetric metric={project.metric} tone="dark" />
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-4">
          <Link
            href={inquiryHref}
            className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wide text-[#111111] underline decoration-[#81D8D0] decoration-2 underline-offset-4 hover:decoration-[#111111]"
          >
            {cta.label}
          </Link>
          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#111111]/60 hover:text-[#111111]"
            >
              Visit site <ArrowUpRight size={14} aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
