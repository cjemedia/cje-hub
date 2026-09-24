// Admin: create + save the private strategy draft for a questionnaire
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { cleanInsights, cleanSections, generateToken, requireAdmin, signStrategyImages } from '@/lib/brand-strategy/server'
import { buildDefaultSections } from '@/lib/brand-strategy/sections'
import type { BrandStrategy, StrategyStatus } from '@/lib/brand-strategy/types'

// Creates the strategy if the submit step did not (e.g. older rows)
export async function POST(_request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()
  const { data: q } = await supabase
    .from('brand_questionnaires')
    .select('id, client_name, status')
    .eq('id', params.id)
    .maybeSingle()
  if (!q) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (q.status !== 'submitted') {
    return NextResponse.json({ error: 'The strategy opens after the client submits.' }, { status: 409 })
  }

  const { data: existing } = await supabase.from('brand_strategies').select('*').eq('questionnaire_id', q.id).maybeSingle()
  if (existing) return NextResponse.json(await signStrategyImages(existing as BrandStrategy))

  const { data, error } = await supabase
    .from('brand_strategies')
    .insert({
      questionnaire_id: q.id,
      status: 'draft',
      title: `${q.client_name} Brand Blueprint`,
      sections: buildDefaultSections(),
      insights: {},
    })
    .select('*')
    .single()
  if (error) {
    console.error('Brand strategy create error:', error)
    return NextResponse.json({ error: 'Failed to create strategy' }, { status: 500 })
  }
  return NextResponse.json(data)
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const supabase = createServiceClient()
    const { data: strategy } = await supabase
      .from('brand_strategies')
      .select('id, status, share_token, published_at, updated_at')
      .eq('questionnaire_id', params.id)
      .maybeSingle()
    if (!strategy) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    // Protect against two open tabs silently overwriting each other
    if (typeof body?.expected_updated_at === 'string' && body.expected_updated_at !== strategy.updated_at && body?.force !== true) {
      return NextResponse.json(
        { error: 'This strategy was changed in another tab or device. Reload to see the latest before saving.', conflict: true },
        { status: 409 }
      )
    }

    const now = new Date().toISOString()
    const update: Record<string, unknown> = { updated_at: now }
    if (body?.sections !== undefined) update.sections = cleanSections(body.sections)
    if (body?.insights !== undefined) update.insights = cleanInsights(body.insights)
    if (typeof body?.title === 'string') update.title = body.title.slice(0, 200)

    const statuses: StrategyStatus[] = ['draft', 'in_review', 'final']
    if (statuses.includes(body?.status)) {
      update.status = body.status
      if (body.status === 'final') {
        // Share link only exists once CJE manually marks it Final
        update.share_token = strategy.share_token || generateToken()
        update.published_at = strategy.published_at || now
      }
    }

    const { data, error } = await supabase
      .from('brand_strategies')
      .update(update)
      .eq('id', strategy.id)
      .select('status, share_token, published_at, updated_at')
      .single()
    if (error) {
      console.error('Brand strategy save error:', error)
      return NextResponse.json({ error: 'Failed to save' }, { status: 500 })
    }
    return NextResponse.json({ success: true, ...data })
  } catch (error) {
    console.error('Brand strategy save error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
