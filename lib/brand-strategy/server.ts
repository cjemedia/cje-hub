// Server-only helpers for the Brand Strategy module
import { randomBytes } from 'crypto'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import type { BrandStrategy, Insights, MoodImage, StrategySection } from './types'

export const BUCKET = 'brand-strategy'

// 48 hex chars = 192 bits. Unguessable, safe in a URL.
export function generateToken(): string {
  return randomBytes(24).toString('hex')
}

export function isValidToken(token: unknown): token is string {
  return typeof token === 'string' && /^[a-f0-9]{32,128}$/.test(token)
}

// API routes are not covered by middleware, so every admin route calls this.
export async function requireAdmin(): Promise<{ userId: string } | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data: profile } = await supabase.from('users').select('role').eq('id', user.id).maybeSingle()
  if (profile?.role !== 'admin') return null
  return { userId: user.id }
}

async function signPaths(paths: string[], expiresIn: number): Promise<Record<string, string>> {
  if (paths.length === 0) return {}
  const supabase = createServiceClient()
  const { data } = await supabase.storage.from(BUCKET).createSignedUrls(paths, expiresIn)
  const map: Record<string, string> = {}
  for (const row of data || []) if (row.path && row.signedUrl) map[row.path] = row.signedUrl
  return map
}

function withUrls(images: MoodImage[] | undefined, map: Record<string, string>): MoodImage[] | undefined {
  if (!images) return images
  return images.map((img) => ({ ...img, url: map[img.path] }))
}

// Adds short-lived signed URLs to every stored image before sending to the browser.
export async function signStrategyImages(strategy: BrandStrategy, expiresIn = 60 * 60 * 6): Promise<BrandStrategy> {
  const paths = [
    ...strategy.sections.flatMap((s) => (s.images || []).map((i) => i.path)),
    ...(strategy.insights?.screenshots || []).map((i) => i.path),
  ]
  const map = await signPaths(paths, expiresIn)
  return {
    ...strategy,
    sections: strategy.sections.map((s) => ({ ...s, images: withUrls(s.images, map) })),
    insights: { ...strategy.insights, screenshots: withUrls(strategy.insights?.screenshots, map) },
  }
}

// Strip signed URLs + unknown keys before saving so they are never persisted.
function cleanImages(images: unknown): MoodImage[] {
  if (!Array.isArray(images)) return []
  return images
    .filter((i) => i && typeof i.path === 'string' && typeof i.id === 'string')
    .map((i) => ({ id: String(i.id), path: String(i.path), caption: typeof i.caption === 'string' ? i.caption.slice(0, 500) : '' }))
}

const str = (v: unknown, max = 20000) => (typeof v === 'string' ? v.slice(0, max) : '')

export function cleanSections(input: unknown): StrategySection[] {
  if (!Array.isArray(input)) return []
  return input.slice(0, 60).map((raw) => {
    const s = raw as Record<string, unknown>
    const kind = ['text', 'palette', 'moodboard', 'keywords', 'pillars', 'roadmap'].includes(s.kind as string)
      ? (s.kind as StrategySection['kind'])
      : 'text'
    const out: StrategySection = {
      id: str(s.id, 40),
      key: str(s.key, 60),
      title: str(s.title, 200),
      kind,
      visible: s.visible !== false,
      body: str(s.body),
    }
    if (kind === 'palette') {
      out.colors = (Array.isArray(s.colors) ? s.colors : []).slice(0, 12).map((c: Record<string, unknown>) => ({
        id: str(c.id, 40), name: str(c.name, 100), hex: str(c.hex, 9), role: str(c.role, 100), usage: str(c.usage, 1000),
      }))
    }
    if (kind === 'moodboard') { out.images = cleanImages(s.images); out.links = str(s.links, 5000) }
    if (kind === 'keywords') out.keywords = (Array.isArray(s.keywords) ? s.keywords : []).filter((k) => typeof k === 'string').slice(0, 40).map((k) => (k as string).slice(0, 60))
    if (kind === 'pillars') {
      out.pillars = (Array.isArray(s.pillars) ? s.pillars : []).slice(0, 10).map((p: Record<string, unknown>) => ({
        id: str(p.id, 40), title: str(p.title, 200), description: str(p.description, 3000), examples: str(p.examples, 3000),
      }))
    }
    if (kind === 'roadmap') {
      const r = (s.roadmap || {}) as Record<string, unknown>
      out.roadmap = { d30: str(r.d30, 5000), d60: str(r.d60, 5000), d90: str(r.d90, 5000) }
    }
    return out
  })
}

export function cleanInsights(input: unknown): Insights {
  const i = (input || {}) as Record<string, unknown>
  return {
    platform_notes: str(i.platform_notes, 5000),
    follower_counts: str(i.follower_counts, 1000),
    age_ranges: str(i.age_ranges, 2000),
    gender_split: str(i.gender_split, 1000),
    top_locations: str(i.top_locations, 2000),
    active_times: str(i.active_times, 2000),
    top_content: str(i.top_content, 5000),
    other_notes: str(i.other_notes, 5000),
    screenshots: cleanImages(i.screenshots),
  }
}
