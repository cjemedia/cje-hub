import { createClient } from '@/lib/supabase/client'
import { fetchAllRows } from '@/lib/supabase/fetch-all-rows'
import {
  applyDec31Override,
  DEC31_ADDED_PROJECTS,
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
  instagram_url: string | null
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
    instagramUrl: row.instagram_url ?? undefined,
    imageUrl: row.image_url ?? undefined,
    imageAlt: row.image_alt ?? row.name,
    imageKind: row.image_kind === 'flyer' ? 'flyer' : 'logo',
    featuredOnHome: !!row.featured_on_home,
    featuredResult: !!row.featured_result,
    sortOrder: row.sort_order ?? 0,
  }
}

/**
 * Published portfolio projects, read with the browser client (client-facing
 * read standard). Returns an empty list when the table is missing or empty;
 * callers render nothing for an empty list. Never throws.
 */
export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  try {
    const supabase = createClient()
    const rows = await fetchAllRows<PortfolioRow>((from, to) =>
      supabase
        .from('portfolio_projects')
        .select('*')
        .eq('status', 'published')
        .order('sort_order', { ascending: true })
        .range(from, to)
    )
    const projects = rows.map(rowToProject)
    // Dec 31 approved additions (Open Tabs) appear even before the SQL
    // insert runs; once the row exists, the database copy is used.
    for (const added of DEC31_ADDED_PROJECTS) {
      if (!projects.some((p) => p.slug === added.slug)) projects.push(added)
    }
    return projects
      .map(applyDec31Override)
      .sort((a, b) => a.sortOrder - b.sortOrder)
  } catch {
    return []
  }
}
