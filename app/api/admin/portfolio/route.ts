// Admin: portfolio project list + create + update + delete.
// Service role client only, after the shared admin auth check.
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { fetchAllRows } from '@/lib/supabase/fetch-all-rows'
import { requireAdmin } from '@/lib/brand-strategy/server'

const CATEGORIES = ['marketing', 'experiences', 'speaking']
const STATUSES = ['draft', 'published', 'archived']
const IMAGE_KINDS = ['logo', 'flyer']

function text(value: unknown, max = 2000): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function nullableText(value: unknown, max = 2000): string | null {
  const v = text(value, max)
  return v ? v : null
}

function sanitizePayload(body: Record<string, unknown>) {
  const name = text(body.name, 200)
  const categories = Array.isArray(body.categories)
    ? body.categories.filter((c): c is string => typeof c === 'string' && CATEGORIES.includes(c))
    : []
  return {
    slug: text(body.slug, 200),
    name,
    categories,
    role: text(body.role, 200),
    host: nullableText(body.host, 200),
    location: nullableText(body.location, 200),
    description: text(body.description, 4000),
    metric_value: nullableText(body.metric_value, 100),
    metric_label: nullableText(body.metric_label, 300),
    metric_approximate: body.metric_approximate === true,
    external_url: nullableText(body.external_url, 500),
    instagram_url: nullableText(body.instagram_url, 500),
    image_url: nullableText(body.image_url, 1000),
    image_alt: text(body.image_alt, 300) || name,
    image_kind: IMAGE_KINDS.includes(body.image_kind as string) ? (body.image_kind as string) : 'logo',
    featured_on_home: body.featured_on_home === true,
    featured_result: body.featured_result === true,
    sort_order: Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0,
    status: STATUSES.includes(body.status as string) ? (body.status as string) : 'draft',
    updated_at: new Date().toISOString(),
  }
}

export async function GET() {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const supabase = createServiceClient()
    const rows = await fetchAllRows<Record<string, unknown>>((from, to) =>
      supabase
        .from('portfolio_projects')
        .select('*')
        .order('sort_order', { ascending: true })
        .range(from, to)
    )
    return NextResponse.json(rows)
  } catch (error) {
    console.error('Portfolio list error:', error)
    return NextResponse.json(
      { error: 'Portfolio table not found yet. Run supabase/portfolio-projects-migration.sql in the Supabase SQL editor first.' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = (await request.json()) as Record<string, unknown>
    const payload = sanitizePayload(body)
    if (!payload.name || !payload.slug) {
      return NextResponse.json({ error: 'Project name and slug are required.' }, { status: 400 })
    }
    const supabase = createServiceClient()
    const { data, error } = await supabase.from('portfolio_projects').insert(payload).select('id').single()
    if (error) {
      console.error('Portfolio create error:', error)
      return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
    }
    return NextResponse.json(data)
  } catch (error) {
    console.error('Portfolio create error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = (await request.json()) as Record<string, unknown>
    const id = text(body.id, 100)
    if (!id) return NextResponse.json({ error: 'Project id is required.' }, { status: 400 })
    const payload = sanitizePayload(body)
    if (!payload.name || !payload.slug) {
      return NextResponse.json({ error: 'Project name and slug are required.' }, { status: 400 })
    }
    const supabase = createServiceClient()
    const { error } = await supabase.from('portfolio_projects').update(payload).eq('id', id)
    if (error) {
      console.error('Portfolio update error:', error)
      return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
    }
    return NextResponse.json({ id })
  } catch (error) {
    console.error('Portfolio update error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const id = request.nextUrl.searchParams.get('id') ?? ''
  if (!id) return NextResponse.json({ error: 'Project id is required.' }, { status: 400 })

  const supabase = createServiceClient()
  const { error } = await supabase.from('portfolio_projects').delete().eq('id', id)
  if (error) {
    console.error('Portfolio delete error:', error)
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
  return NextResponse.json({ id })
}
