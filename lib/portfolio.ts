import { createClient } from '@/lib/supabase/server'
import {
  PORTFOLIO_SEED,
  type PortfolioCategory,
  type PortfolioProject,
} from '@/lib/portfolio-data'

export * from '@/lib/portfolio-data'

interface PortfolioRow {
  slug: string
  name: string
  categories: string[] | null
  role: string
  host: string | null
  location: string | null
  description: string
  metric_value: string | null
  metric_label: string | null
  metric_approximate: boolean | null
  external_url: string | null
  image_url: string | null
  image_alt: string | null
  image_kind: string | null
  featured_on_home: boolean | null
  featured_result: boolean | null
  sort_order: number | null
}

function rowToProject(row: PortfolioRow): PortfolioProject {
  return {
    slug: row.slug,
    name: row.name,
    categories: (row.categories ?? []).filter((c): c is PortfolioCategory =>
      ['marketing', 'experiences', 'speaking'].includes(c)
    ),
    role: row.role,
    host: row.host ?? undefined,
    location: row.location ?? undefined,
    description: row.description,
    metric:
      row.metric_value && row.metric_label
        ? { value: row.metric_value, label: row.metric_label, approximate: !!row.metric_approximate }
        : undefined,
    externalUrl: row.external_url ?? undefined,
    imageUrl: row.image_url ?? undefined,
    imageAlt: row.image_alt ?? row.name,
    imageKind: row.image_kind === 'flyer' ? 'flyer' : 'logo',
    featuredOnHome: !!row.featured_on_home,
    featuredResult: !!row.featured_result,
    sortOrder: row.sort_order ?? 0,
  }
}

/**
 * Published portfolio projects. Reads the admin-managed `portfolio_projects`
 * table when it exists; falls back to the approved seed so the site renders
 * before the migration is applied. Never throws.
 */
export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true })
    if (error || !data || data.length === 0) return PORTFOLIO_SEED
    return (data as PortfolioRow[]).map(rowToProject)
  } catch {
    return PORTFOLIO_SEED
  }
}
