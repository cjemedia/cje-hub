// ============================================================
// Strategy Builder: default section list
// `sources` = questionnaire answers shown in the CLIENT INPUT column
// ============================================================

import type { SectionKind, StrategySection } from './types'

export type SectionTemplate = {
  key: string
  title: string
  kind: SectionKind
  sources: string[]
  guidance: string // shown to Ciara J. in the editor only, never in the blueprint
}

export const SECTION_TEMPLATES: SectionTemplate[] = [
  { key: 'overview', title: 'Brand Overview', kind: 'text', sources: ['full_name', 'brand_name', 'brokerage', 'years_in_industry', 'business_stage'], guidance: 'Who they are, where the business is today, and what this strategy sets out to do.' },
  { key: 'story', title: 'Brand Story', kind: 'text', sources: ['journey', 'years_in_industry', 'enjoy_most'], guidance: 'Turn their journey into a story people remember and repeat.' },
  { key: 'positioning', title: 'Brand Positioning', kind: 'text', sources: ['known_for', 'services', 'realtor_when', 'themes_values'], guidance: 'Positioning statement: who they serve, what they are known for, and why them.' },
  { key: 'niche', title: 'Niche / Market Position', kind: 'text', sources: ['known_for', 'services', 'market_areas', 'lead_sources'], guidance: 'Niche recommendation and where they sit in the local market.' },
  { key: 'audience', title: 'Ideal Audience', kind: 'text', sources: ['dream_client', 'life_stages', 'client_fears'], guidance: 'Audience profile built from what the client shared plus any analytics you entered.' },
  { key: 'geo', title: 'Geographic Market', kind: 'text', sources: ['market_areas'], guidance: 'Primary and secondary areas, plus local marketing opportunities.' },
  { key: 'personality', title: 'Brand Personality', kind: 'text', sources: ['themes_values', 'lifestyle', 'enjoy_most'], guidance: 'Traits, energy and how the brand should feel.' },
  { key: 'keywords', title: 'Brand Keywords', kind: 'keywords', sources: ['themes_values', 'lifestyle', 'known_for'], guidance: 'Words the brand should own. Press Enter to add each one.' },
  { key: 'voice', title: 'Brand Voice', kind: 'text', sources: ['themes_values', 'lifestyle', 'inspiration'], guidance: 'How the brand sounds. Try "We are / We are not" bullets.' },
  { key: 'messaging', title: 'Brand Messaging', kind: 'text', sources: ['realtor_when', 'client_fears', 'themes_values'], guidance: 'Tagline options, bio, elevator pitch and key messages.' },
  { key: 'visual', title: 'Visual Direction', kind: 'text', sources: ['has_logo', 'has_website', 'colors_like', 'inspiration', 'pinterest'], guidance: 'Logo direction, photography style, typography feel, website next steps.' },
  { key: 'palette', title: 'Color Palette', kind: 'palette', sources: ['colors_like', 'inspiration'], guidance: '5 to 6 colors with HEX codes, role in the hierarchy and how to use each.' },
  { key: 'moodboard', title: 'Mood Board', kind: 'moodboard', sources: ['inspiration', 'pinterest', 'lifestyle'], guidance: 'Upload images and add Pinterest or inspiration links.' },
  { key: 'pillars', title: 'Content Pillars', kind: 'pillars', sources: ['known_for', 'themes_values', 'share_online', 'enjoy_creating'], guidance: '3 to 5 pillars, each with a description and example posts.' },
  { key: 'content_recs', title: 'Content Recommendations', kind: 'text', sources: ['enjoy_creating', 'not_enjoy_creating', 'blockers', 'skills_to_learn', 'camera_comfort'], guidance: 'Formats, batching workflow and fixes for what blocks consistency.' },
  { key: 'instagram', title: 'Instagram Strategy', kind: 'text', sources: ['instagram', 'posting_now', 'posting_goal', 'share_online'], guidance: 'Profile, grid, Stories and Reels plan with weekly cadence.' },
  { key: 'tiktok', title: 'TikTok Strategy', kind: 'text', sources: ['tiktok', 'posting_goal', 'camera_comfort', 'skills_to_learn'], guidance: 'Series ideas, hooks, cadence and CapCut workflow.' },
  { key: 'marketing', title: 'Marketing Strategy', kind: 'text', sources: ['marketing_now', 'has_crm', 'lead_sources', 'do_more'], guidance: 'Email, CRM, referral and offline marketing plan.' },
  { key: 'networking', title: 'Networking & Visibility Strategy', kind: 'text', sources: ['networking_hard', 'networking_enjoy', 'intro_confidence', 'room_confidence', 'communities'], guidance: 'Rooms to be in, introduction script and a confidence plan.' },
  { key: 'roadmap', title: '30 / 60 / 90 Day Action Plan', kind: 'roadmap', sources: ['top_goals', 'amazing_year', 'where_stuck'], guidance: 'One line per action. Lines become checklist items in the blueprint.' },
  { key: 'additional', title: 'Additional CJE Media Recommendations', kind: 'text', sources: ['support_top3', 'support_type', 'win', 'anything_else'], guidance: 'Next steps, support options and anything else.' },
]

export function templateFor(key: string): SectionTemplate | undefined {
  return SECTION_TEMPLATES.find((t) => t.key === key)
}

export function newId(): string {
  // Short random id for sections, colors, images, pillars (not security sensitive)
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
}

export function buildDefaultSections(): StrategySection[] {
  return SECTION_TEMPLATES.map((t) => {
    const base: StrategySection = { id: newId(), key: t.key, title: t.title, kind: t.kind, visible: true, body: '' }
    if (t.kind === 'palette') base.colors = []
    if (t.kind === 'moodboard') { base.images = []; base.links = '' }
    if (t.kind === 'keywords') base.keywords = []
    if (t.kind === 'pillars') base.pillars = []
    if (t.kind === 'roadmap') base.roadmap = { d30: '', d60: '', d90: '' }
    return base
  })
}

// True when a section has anything worth showing in the blueprint
export function sectionHasContent(s: StrategySection): boolean {
  if (s.body.trim()) return true
  if (s.colors?.some((c) => c.hex.trim())) return true
  if (s.images?.length) return true
  if (s.links?.trim()) return true
  if (s.keywords?.length) return true
  if (s.pillars?.some((p) => p.title.trim() || p.description.trim())) return true
  if (s.roadmap && (s.roadmap.d30.trim() || s.roadmap.d60.trim() || s.roadmap.d90.trim())) return true
  return false
}
