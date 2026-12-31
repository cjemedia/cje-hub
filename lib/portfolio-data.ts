export type PortfolioCategory = 'marketing' | 'experiences' | 'speaking'

export const CATEGORY_LABELS: Record<PortfolioCategory, string> = {
  marketing: 'Marketing & Brand Strategy',
  experiences: 'Event Experiences',
  speaking: 'Speaking & Hosting',
}

export const CATEGORY_CTAS: Record<PortfolioCategory, { label: string; href: string }> = {
  marketing: { label: "Let's Build Your Brand", href: '/booking?type=brand&inquiry=true' },
  experiences: { label: "Let's Create an Experience", href: '/booking?type=experience_curation&inquiry=true' },
  speaking: { label: 'Book Ciara J.', href: '/booking?type=speaking&inquiry=true' },
}

export interface PortfolioMetric {
  value: string
  label: string
  approximate?: boolean
}

export interface PortfolioProject {
  slug: string
  name: string
  categories: PortfolioCategory[]
  role: string
  /** Exact role line from the Dec 31 preview, when it differs from role/host/location. */
  roleLine?: string
  host?: string
  location?: string
  description: string
  metric?: PortfolioMetric
  externalUrl?: string
  externalLabel?: string
  instagramUrl?: string
  instagramLabel?: string
  imageUrl?: string
  imageAlt: string
  imageKind: 'logo' | 'flyer'
  featuredOnHome: boolean
  featuredResult: boolean
  sortOrder: number
  /** Shown on its category page but kept off the /work grid (Open Tabs). */
  excludeFromWork?: boolean
}

/**
 * Dec 31, 2026 approved preview overrides (Ciara J. Evans).
 *
 * The database (portfolio_projects, managed in admin) stays the source for
 * names, roles, hosts, locations, and descriptions. This map only pins the
 * approved presentation fields by slug (order, metric, artwork, links,
 * homepage featuring) so the go-live pages match the approved preview even
 * before supabase/dec31-portfolio-update.sql is run. That SQL writes the
 * same values into the database to keep admin in sync. A metric set to
 * null clears the database metric; a field left out keeps the database
 * value (for example Core & Center, Activated by Ajani, and Reset 713
 * artwork stays whatever image_url the admin already holds). Circle
 * artwork uses the transparent / square-cropped assets already in the
 * repo so every logo and flyer fills its circle edge to edge in
 * ProjectCard, with per-slug scale and position there.
 */
export interface Dec31Override {
  sortOrder: number
  metric: PortfolioMetric | null
  featuredOnHome: boolean
  imageUrl?: string
  imageKind?: 'logo' | 'flyer'
  externalUrl?: string
  externalLabel?: string
  instagramUrl?: string
  instagramLabel?: string
  excludeFromWork?: boolean
  roleLine?: string
  description?: string
}

export const DEC31_OVERRIDES: Record<string, Dec31Override> = {
  'southern-belle-beach-venue': {
    sortOrder: 1,
    metric: { value: '3', label: 'Tour bookings within one week of website launch' },
    featuredOnHome: true,
    imageUrl: '/images/dec31/partners/southern-belle-beach-venue.png',
    imageKind: 'logo',
    externalUrl: 'https://www.southernbellebeachvenue.com',
    externalLabel: 'Visit site',
  },
  'houston-holiday-pilates-experience': {
    sortOrder: 2,
    metric: { value: '48', label: 'Hours, every spot filled for this free experience' },
    featuredOnHome: true,
    imageUrl: '/portfolio/liv-xclusive-logo.jpg',
    imageKind: 'logo',
    instagramUrl: 'https://www.instagram.com/reel/Dgu96Cnx5wb/',
    instagramLabel: 'Watch the Recap',
  },
  'girls-girls-the-brand': {
    sortOrder: 3,
    metric: {
      value: '233%',
      label: 'Attendance growth in two months, from approximately 30 to 100 attendees',
      approximate: true,
    },
    featuredOnHome: true,
    imageUrl: '/portfolio/dec31/girls-girls-the-brand.jpg',
    imageKind: 'logo',
    instagramUrl: 'https://www.instagram.com/girlsgirls.thebrand/',
    instagramLabel: 'Instagram',
  },
  'breathe-and-bloom': {
    sortOrder: 4,
    metric: { value: '100%', label: 'Spots filled, sold-out paid experience' },
    featuredOnHome: false,
    imageUrl: '/portfolio/dec31/breathe-and-bloom.png',
    imageKind: 'flyer',
    instagramUrl: 'https://www.instagram.com/reel/DXJ-nCMjq2f/',
    instagramLabel: 'Watch the Recap',
  },
  'tight-squeeze-acai-bar': {
    sortOrder: 5,
    metric: null,
    featuredOnHome: false,
    imageUrl: '/images/dec31/partners/tight-squeeze.png',
    imageKind: 'logo',
  },
  'collective-realty-co': {
    sortOrder: 6,
    metric: null,
    featuredOnHome: false,
    imageUrl: '/images/dec31/partners/collective-realty-co.png',
    imageKind: 'logo',
  },
  'aligning-with-purpose': {
    sortOrder: 7,
    metric: null,
    featuredOnHome: false,
    imageUrl: '/portfolio/dec31/aligning-with-purpose.png',
    imageKind: 'flyer',
  },
  'branding-social-media-audit-workshop': {
    sortOrder: 8,
    metric: null,
    featuredOnHome: false,
    imageUrl: '/portfolio/dec31/branding-social-media-audit-workshop.jpg',
    imageKind: 'flyer',
  },
  'ladies-in-business': {
    sortOrder: 9,
    metric: null,
    featuredOnHome: false,
    imageUrl: '/portfolio/dec31/ladies-in-business.jpg',
    imageKind: 'flyer',
  },
  'nfl-hall-of-fame-college-career-event': {
    sortOrder: 10,
    metric: { value: '400+', label: 'Students in attendance' },
    featuredOnHome: true,
    imageUrl: '/portfolio/pro-football-hall-of-fame-logo.png',
    imageKind: 'logo',
  },
  'the-collective-holiday-affair': {
    sortOrder: 11,
    metric: null,
    featuredOnHome: false,
    imageUrl: '/portfolio/dec31/collective-holiday-affair.png',
    imageKind: 'flyer',
  },
  'core-and-center': { sortOrder: 12, metric: null, featuredOnHome: false },
  'activated-by-ajani': { sortOrder: 13, metric: null, featuredOnHome: false },
  'reset-713': { sortOrder: 14, metric: null, featuredOnHome: false },
  'open-tabs': {
    sortOrder: 15,
    metric: null,
    featuredOnHome: false,
    imageUrl: '/portfolio/dec31/open-tabs.png',
    imageKind: 'flyer',
    excludeFromWork: true,
    roleLine: 'Co-Founder · CTRL. ALT. CREATE.',
    description:
      'A CTRL. ALT. CREATE. coworking experience bringing creatives together to work, connect and build in community.',
  },
}

/**
 * Approved Dec 31 additions that may not exist in portfolio_projects yet.
 * Merged in only when the database has no row with the slug, so the
 * Experiences page shows all eight cards before the SQL insert runs.
 * Once the row exists in admin, the database copy wins for text fields.
 */
export const DEC31_ADDED_PROJECTS: PortfolioProject[] = [
  {
    slug: 'open-tabs',
    name: 'Open Tabs',
    categories: ['experiences'],
    role: 'Co-Founder',
    roleLine: 'Co-Founder · CTRL. ALT. CREATE.',
    description:
      'A CTRL. ALT. CREATE. coworking experience bringing creatives together to work, connect and build in community.',
    imageUrl: '/portfolio/dec31/open-tabs.png',
    imageAlt: 'Open Tabs event artwork',
    imageKind: 'flyer',
    featuredOnHome: false,
    featuredResult: false,
    sortOrder: 15,
    excludeFromWork: true,
  },
]

export function applyDec31Override(project: PortfolioProject): PortfolioProject {
  const override = DEC31_OVERRIDES[project.slug]
  if (!override) return project
  return {
    ...project,
    sortOrder: override.sortOrder,
    metric: override.metric ?? undefined,
    featuredOnHome: override.featuredOnHome,
    imageUrl: override.imageUrl ?? project.imageUrl,
    imageKind: override.imageKind ?? project.imageKind,
    externalUrl: override.externalUrl ?? project.externalUrl,
    externalLabel: override.externalLabel ?? project.externalLabel,
    instagramUrl: override.instagramUrl ?? project.instagramUrl,
    instagramLabel: override.instagramLabel ?? project.instagramLabel,
    excludeFromWork: override.excludeFromWork ?? project.excludeFromWork,
    roleLine: override.roleLine ?? project.roleLine,
    description: override.description ?? project.description,
  }
}
