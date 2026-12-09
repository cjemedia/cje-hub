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
  host?: string
  location?: string
  description: string
  metric?: PortfolioMetric
  externalUrl?: string
  instagramUrl?: string
  imageUrl?: string
  imageAlt: string
  imageKind: 'logo' | 'flyer'
  featuredOnHome: boolean
  featuredResult: boolean
  sortOrder: number
}
