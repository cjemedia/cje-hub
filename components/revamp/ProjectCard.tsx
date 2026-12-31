import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Instagram } from 'lucide-react'
import {
  CATEGORY_CTAS,
  CATEGORY_LABELS,
  type PortfolioProject,
} from '@/lib/portfolio-data'
import ImpactMetric from './ImpactMetric'

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  const primaryCategory = project.categories[0] ?? 'marketing'
  const cta = CATEGORY_CTAS[primaryCategory]
  const inquiryHref = `${cta.href}&project=${encodeURIComponent(project.name)}`

  return (
    <article className="group flex flex-col bg-white border border-[#111111]/10 hover:border-[#111111]/30 transition-colors">
      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#111111]/50">
            {project.categories.map((c) => CATEGORY_LABELS[c]).join(' · ')}
          </p>
          {project.imageUrl ? (
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#111111]/10 bg-[#F5F0E8] sm:h-24 sm:w-24">
              <Image
                src={project.imageUrl}
                alt={project.imageAlt}
                fill
                sizes="96px"
                className={
                  project.imageKind === 'flyer'
                    ? 'object-cover'
                    : 'object-contain p-2.5'
                }
              />
            </div>
          ) : null}
        </div>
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
              {project.externalLabel ?? 'Visit site'}{' '}
              <ArrowUpRight size={14} aria-hidden />
            </a>
          ) : null}
          {project.instagramUrl ? (
            <a
              href={project.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#111111]/60 hover:text-[#111111]"
            >
              <Instagram size={14} aria-hidden />{' '}
              {project.instagramLabel ?? 'Instagram'}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
