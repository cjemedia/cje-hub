export type PortfolioCategory = 'marketing' | 'experiences' | 'speaking'

export const CATEGORY_LABELS: Record<PortfolioCategory, string> = {
  marketing: 'Marketing & Brand Strategy',
  experiences: 'Event Experiences',
  speaking: 'Speaking & Hosting',
}

export const CATEGORY_CTAS: Record<PortfolioCategory, { label: string; href: string }> = {
  marketing: { label: "Let's Build Your Brand", href: '/booking?type=brand&inquiry=true' },
  experiences: { label: "Let's Create an Experience", href: '/booking?type=hosting&inquiry=true' },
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
  imageUrl?: string
  imageAlt: string
  imageKind: 'logo' | 'flyer'
  featuredOnHome: boolean
  featuredResult: boolean
  sortOrder: number
}

// Approved project information from the Website Revamp Prompt (Ciara, 2026-12-07).
// Only metrics provided and approved by Ciara appear here. Client logos and event
// flyers are supplied by Ciara through the admin; until then the UI renders a
// branded placeholder and the missing asset is flagged in REVAMP_NOTES.md.
export const PORTFOLIO_SEED: PortfolioProject[] = [
  {
    slug: 'southern-belle-beach-venue',
    name: 'Southern Belle Beach Venue',
    categories: ['marketing'],
    role: 'Website Designer & Developer',
    description:
      'Designed and developed a website for Southern Belle Beach Venue, creating a digital experience that showcases the venue and simplifies the inquiry and tour booking process.',
    metric: { value: '3', label: 'Tour bookings within one week of website launch' },
    externalUrl: 'https://www.southernbellebeachvenue.com',
    imageAlt: 'Southern Belle Beach Venue logo',
    imageKind: 'logo',
    featuredOnHome: true,
    featuredResult: true,
    sortOrder: 1,
  },
  {
    slug: 'girls-girls-the-brand',
    name: "Girls' Girls The Brand",
    categories: ['marketing'],
    role: 'Brand Manager',
    description:
      "Served as brand manager for Girls' Girls The Brand, featuring Lira Galore and Khloe Summer. Managed the brand's social media and brand presence and hosted its monthly Girls' Girls Walks, supporting digital visibility and in-person community growth.",
    metric: {
      value: '233%',
      label: 'Attendance growth in two months, from approximately 30 to 100 attendees',
      approximate: true,
    },
    imageAlt: "Girls' Girls The Brand logo",
    imageKind: 'logo',
    featuredOnHome: true,
    featuredResult: true,
    sortOrder: 2,
  },
  {
    slug: 'tight-squeeze-acai-bar',
    name: 'Tight Squeeze Acai Bar',
    categories: ['marketing'],
    role: 'Social Media Strategist',
    description:
      'Developed social media and marketing strategies focused on increasing brand visibility, strengthening audience engagement and creating lead generation opportunities.',
    imageAlt: 'Tight Squeeze Acai Bar logo',
    imageKind: 'logo',
    featuredOnHome: false,
    featuredResult: false,
    sortOrder: 3,
  },
  {
    slug: 'collective-realty-co',
    name: 'Collective Realty Co.',
    categories: ['marketing'],
    role: 'Social Media Strategist',
    description:
      'Developed strategic marketing initiatives focused on increasing brand awareness, strengthening digital visibility and supporting lead generation for the real estate brokerage.',
    imageAlt: 'Collective Realty Co. logo',
    imageKind: 'logo',
    featuredOnHome: false,
    featuredResult: false,
    sortOrder: 4,
  },
  {
    slug: 'houston-holiday-pilates-experience',
    name: 'Houston Holiday Pilates Experience',
    categories: ['experiences'],
    role: 'Event Experience Curator',
    host: 'Liv Xclusive',
    location: 'Aston Martin Houston',
    description:
      'Curated a holiday wellness experience bringing together Pilates, lifestyle brands, wellness vendors and community within a luxury automotive showroom. Supported creative direction, brand partnerships, guest experience and on-site event execution.',
    imageAlt: 'Houston Holiday Pilates Experience event flyer',
    imageKind: 'flyer',
    featuredOnHome: true,
    featuredResult: false,
    sortOrder: 5,
  },
  {
    slug: 'breathe-and-bloom',
    name: 'Breathe & Bloom',
    categories: ['experiences'],
    role: 'Event Experience Curator',
    host: 'CJE Experiences',
    location: 'BMW',
    description:
      'Conceptualized and curated a wellness-centered experience designed to bring women together through intentionality, connection and community within an elevated environment.',
    imageAlt: 'Breathe & Bloom event flyer',
    imageKind: 'flyer',
    featuredOnHome: false,
    featuredResult: false,
    sortOrder: 6,
  },
  {
    slug: 'aligning-with-purpose',
    name: 'Aligning with Purpose',
    categories: ['experiences', 'speaking'],
    role: 'Event Experience Curator · Panel Moderator',
    host: 'CJE Experiences',
    location: 'The Brew',
    description:
      'Curated a purpose-driven experience centered around meaningful conversations, personal growth, real resources and community connection, and moderated the panel discussion guiding the conversation.',
    imageAlt: 'Aligning with Purpose event flyer',
    imageKind: 'flyer',
    featuredOnHome: false,
    featuredResult: false,
    sortOrder: 7,
  },
  {
    slug: 'branding-social-media-audit-workshop',
    name: 'Branding & Social Media Audit Workshop',
    categories: ['speaking'],
    role: 'Workshop Facilitator',
    location: 'Cook Chill Houston',
    description:
      'Hosted an interactive workshop helping attendees evaluate their digital presence, identify branding and social media opportunities and develop more intentional strategies for communicating their value online.',
    imageAlt: 'Branding & Social Media Audit Workshop flyer',
    imageKind: 'flyer',
    featuredOnHome: false,
    featuredResult: false,
    sortOrder: 8,
  },
  {
    slug: 'ladies-in-business',
    name: 'Ladies in Business',
    categories: ['speaking'],
    role: 'Workshop Facilitator',
    location: 'Chicago, Illinois',
    description:
      'Led a niche branding workshop designed to help women in business identify their target audience, clarify their positioning and develop a more intentional approach to building their brands.',
    imageAlt: 'Ladies in Business event flyer',
    imageKind: 'flyer',
    featuredOnHome: false,
    featuredResult: false,
    sortOrder: 9,
  },
  {
    slug: 'nfl-hall-of-fame-college-career-event',
    name: 'NFL Hall of Fame College & Career Event',
    categories: ['speaking'],
    role: 'Guest Speaker',
    description:
      'Spoke at a college and career-focused event, engaging students in conversations supporting their educational and professional development.',
    imageAlt: 'NFL Hall of Fame College & Career Event logo',
    imageKind: 'logo',
    featuredOnHome: true,
    featuredResult: false,
    sortOrder: 10,
  },
]

