// Admin: read / update pre-fill / delete one questionnaire
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { requireAdmin, signStrategyImages } from '@/lib/brand-strategy/server'
import { computeProgress, sanitizeAnswers } from '@/lib/brand-strategy/questions'
import type { BrandStrategy } from '@/lib/brand-strategy/types'

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()
  const { data: questionnaire } = await supabase
    .from('brand_questionnaires')
    .select('*')
    .eq('id', params.id)
    .maybeSingle()
  if (!questionnaire) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { data: strategy } = await supabase
    .from('brand_strategies')
    .select('*')
    .eq('questionnaire_id', params.id)
    .maybeSingle()

  return NextResponse.json({
    questionnaire,
    strategy: strategy ? await signStrategyImages(strategy as BrandStrategy) : null,
  })
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const supabase = createServiceClient()
    const { data: q } = await supabase
      .from('brand_questionnaires')
      .select('id, template, status, sent_at')
      .eq('id', params.id)
      .maybeSingle()
    if (!q) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const now = new Date().toISOString()
    const update: Record<string, unknown> = { updated_at: now }

    if (typeof body?.client_name === 'string' && body.client_name.trim()) update.client_name = body.client_name.trim().slice(0, 200)
    if (typeof body?.client_email === 'string') update.client_email = body.client_email.trim().slice(0, 200) || null

    if (body?.answers !== undefined) {
      // The client's submitted input stays unchanged, so pre-fill is locked after submission
      if (q.status === 'submitted') {
        return NextResponse.json({ error: 'This questionnaire was submitted. Client input is locked.' }, { status: 409 })
      }
      const answers = sanitizeAnswers(q.template, body.answers)
      update.answers = answers
      update.progress = computeProgress(q.template, answers)
      // Anything CJE fills before the client starts counts as pre-fill
      if (q.status === 'draft' || q.status === 'sent') update.prefilled = answers
    }

    if (body?.mark_sent === true && q.status === 'draft') {
      update.status = 'sent'
      update.sent_at = q.sent_at || now
    }

    // Lets CJE reopen a submitted questionnaire so the client can make changes.
    // The frozen submitted_answers copy is kept until they submit again.
    if (body?.reopen === true && q.status === 'submitted') {
      update.status = 'in_progress'
    }

    const { error } = await supabase.from('brand_questionnaires').update(update).eq('id', params.id)
    if (error) {
      console.error('Brand questionnaire update error:', error)
      return NextResponse.json({ error: 'Failed to save' }, { status: 500 })
    }
    return NextResponse.json({ success: true, saved_at: now })
  } catch (error) {
    console.error('Brand questionnaire update error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()

  // Remove uploaded images for this client
  const { data: files } = await supabase.storage.from('brand-strategy').list(params.id, { limit: 1000 })
  if (files && files.length > 0) {
    await supabase.storage.from('brand-strategy').remove(files.map((f) => `${params.id}/${f.name}`))
  }

  const { error } = await supabase.from('brand_questionnaires').delete().eq('id', params.id)
  if (error) {
    console.error('Brand questionnaire delete error:', error)
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
  return NextResponse.json({ success: true })
}
