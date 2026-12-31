import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Instagram } from 'lucide-react'
import {
  CATEGORY_CTAS,
  CATEGORY_LABELS,
  type PortfolioCategory,
  type PortfolioProject,
} from '@/lib/portfolio-data'
import ImpactMetric from './ImpactMetric'

export type ProjectCardVariant = 'home' | 'experiences' | 'work'

const CATEGORY_PAGES: Record<PortfolioCategory, string> = {
  marketing: '/branding',
  experiences: '/experiences',
  speaking: '/speaking',
}

/**
 * Circle artwork (Dec 31 preview): every logo and flyer fills its circle
 * edge to edge. No padding, no square sitting inside the circle, and no
 * distortion, so each slug gets the cover, scale, and position its
 * artwork needs. Wordmarks that sit on white (Liv Xclusive, Girl's
 * Girls) keep a white fill that reaches the circle edge without the
 * letters being cut by the round frame.
 */
const CIRCLE_TREATMENTS: Record<string, string> = {
  // Transparent circular mark, already edge to edge in its square file.
  'southern-belle-beach-venue': 'object-cover scale-[1.02]',
  // Wide wordmark on white: white fills the circle, L and arrow stay in.
  'houston-holiday-pilates-experience': 'object-contain scale-[0.9]',
  // Landscape white logo file: cover, then settle back so the pink
  // wordmark sits inside the round frame on a white fill.
  'girls-girls-the-brand': 'object-cover scale-[0.74]',
  // Portrait file with the dark circle in the middle (69% of the cover
  // crop): scale past it so the circle itself fills the frame and the
  // white ring is gone.
  'breathe-and-bloom': 'object-cover scale-[1.47]',
  // Transparent dashed-circle logo, edge to edge in its square file.
  'tight-squeeze-acai-bar': 'object-cover scale-[1.02]',
  // Crop to the circular mark above the COLLECTIVE REALTY CO. text.
  'collective-realty-co': 'object-cover scale-[1.18] translate-y-[7.6%]',
  // Portrait flyers: the preview crops them from the top.
  'aligning-with-purpose': 'object-cover object-[50%_0%]',
  'the-collective-holiday-affair': 'object-cover object-[50%_0%]',
  'ladies-in-business': 'object-cover object-[50%_0%]',
  'open-tabs': 'object-cover object-[50%_0%]',
  // Presentation slide: zoom to the Beyond the Listing slide itself,
  // matching the preview crop, title and credit line readable.
  'branding-social-media-audit-workshop':
    'object-cover origin-[37%_37%] scale-[1.84] translate-x-[26%] translate-y-[5%]',
  // Shield logo, near square, fills the circle on white.
  'nfl-hall-of-fame-college-career-event': 'object-cover scale-[1.02]',
  // Flyer crops from the preview.
  'core-and-center': 'object-cover object-[50%_15%]',
  'activated-by-ajani': 'object-cover object-[50%_40%]',
  'reset-713': 'object-cover object-[50%_42%]',
}

export default function ProjectCard({
  project,
  variant = 'work',
}: {
  project: PortfolioProject
  variant?: ProjectCardVariant
}) {
  const primaryCategory = project.categories[0] ?? 'marketing'
  const cta = CATEGORY_CTAS[primaryCategory]
  const isWork = variant === 'work'
  // Homepage cards lead to the category page; Work and Experiences
  // cards lead to booking, as in the Dec 31 preview.
  const ctaHref =
    variant === 'home'
      ? CATEGORY_PAGES[primaryCategory]
      : `${cta.href}&project=${encodeURIComponent(project.name)}`
  const roleLine =
    project.roleLine ??
    `${project.role}${project.host ? ` · Hosted by ${project.host}` : ''}${
      project.location ? ` · ${project.location}` : ''
    }`
  const circleTreatment = CIRCLE_TREATMENTS[project.slug] ?? 'object-cover'

  return (
    <article
      className={`group flex flex-col border bg-white transition-colors ${
        isWork
          ? 'border-[#111111]/10 p-6 hover:border-[#111111]/30 sm:p-8'
          : 'border-[#e7e0d2] p-[clamp(28px,3.4vw,44px)]'
      }`}
    >
      <div className="flex items-start justify-between gap-5">
        <p
          className={
            isWork
              ? 'pt-1 text-xs uppercase tracking-[0.2em] text-[#111111]/50'
              : 'text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[#8a8378]'
          }
        >
          {project.categories.map((c) => CATEGORY_LABELS[c]).join(' · ')}
        </p>
        {project.imageUrl ? (
          <div
            className={`relative shrink-0 overflow-hidden rounded-full border bg-white ${
              isWork
                ? 'h-20 w-20 border-[#111111]/10 sm:h-24 sm:w-24'
                : 'h-[88px] w-[88px] border-[#e7e0d2] min-[641px]:h-[104px] min-[641px]:w-[104px]'
            }`}
          >
            <Image
              src={project.imageUrl}
              alt={project.imageAlt}
              fill
              sizes={isWork ? '96px' : '104px'}
              className={circleTreatment}
            />
          </div>
        ) : null}
      </div>
      <h3
        className={`font-display font-semibold uppercase leading-[1.02] text-[#111111] ${
          isWork
            ? 'mt-3 text-2xl tracking-[0.025em]'
            : 'mt-[34px] text-[clamp(1.5rem,2.4vw,2rem)] tracking-[0.01em]'
        }`}
      >
        {project.name}
      </h3>
      <p
        className={
          isWork
            ? 'mt-3 text-sm font-medium text-[#111111]/80'
            : 'mt-2 text-[0.92rem] font-semibold text-[#111111]'
        }
      >
        {roleLine}
      </p>
      <p
        className={
          isWork
            ? 'mt-3 text-base leading-[1.625] text-[#111111]/70'
            : 'mb-6 mt-4 font-light leading-[1.7] text-[#5c5c58]'
        }
      >
        {project.description}
      </p>

      {project.metric ? (
        <div
          className={`bg-[#F5F0E8] ${
            isWork ? 'mt-5 px-5 py-4' : 'mb-[26px] mt-auto px-[26px] py-[22px]'
          }`}
        >
          <ImpactMetric metric={project.metric} tone="dark" size={isWork ? 'work' : 'feature'} />
        </div>
      ) : null}

      <div
        className={`mt-auto flex flex-wrap items-center ${
          isWork ? 'gap-x-6 gap-y-2.5 pt-7' : 'gap-x-7 gap-y-2'
        }`}
      >
        <Link
          href={ctaHref}
          className={
            isWork
              ? 'inline-flex min-h-[36px] items-center text-sm font-semibold uppercase tracking-[0.025em] text-[#111111] underline decoration-[#81D8D0] decoration-2 underline-offset-4 hover:decoration-[#111111]'
              : 'inline-flex min-h-[36px] items-center gap-2.5 border-b-2 border-[#81D8D0] pb-[5px] text-[0.8rem] font-bold uppercase tracking-[0.1em] text-[#111111] hover:border-[#111111]'
          }
        >
          {cta.label}
        </Link>
        {isWork && project.externalUrl ? (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#111111]/60 hover:text-[#111111]"
          >
            {project.externalLabel ?? 'Visit site'}{' '}
            <ArrowUpRight size={14} aria-hidden />
          </a>
        ) : null}
        {isWork && project.instagramUrl ? (
          <a
            href={project.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#111111]/60 hover:text-[#111111]"
          >
            {project.instagramLabel === 'Instagram' ? (
              <Instagram size={14} aria-hidden />
            ) : null}
            {project.instagramLabel ?? 'Instagram'}
            {project.instagramLabel !== 'Instagram' ? (
              <ArrowUpRight size={14} aria-hidden />
            ) : null}
          </a>
        ) : null}
      </div>
    </article>
  )
}
