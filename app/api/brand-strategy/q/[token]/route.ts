// Public autosave endpoint for a client's private questionnaire link
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { checkRateLimit } from '@/lib/rate-limit'
import { isValidToken } from '@/lib/brand-strategy/server'
import { computeProgress, getSections, sanitizeAnswers } from '@/lib/brand-strategy/questions'

export async function PATCH(request: NextRequest, { params }: { params: { token: string } }) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || request.headers.get('x-real-ip') || 'unknown'
    // Autosave fires often; allow plenty but stop abuse
    if (!checkRateLimit(`bsq:${ip}`, 120, 60000)) {
      return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 })
    }
    if (!isValidToken(params.token)) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const supabase = createServiceClient()
    const { data: q } = await supabase
      .from('brand_questionnaires')
      .select('id, template, status, first_opened_at')
      .eq('token', params.token)
      .maybeSingle()

    if (!q) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (q.status === 'submitted') {
      return NextResponse.json({ error: 'This questionnaire has already been submitted.' }, { status: 409 })
    }

    const body = await request.json()
    const answers = sanitizeAnswers(q.template, body?.answers)
    const sectionCount = getSections(q.template).length
    const current = Number.isInteger(body?.current_section)
      ? Math.max(0, Math.min(sectionCount - 1, body.current_section))
      : 0
    const now = new Date().toISOString()

    const { error } = await supabase
      .from('brand_questionnaires')
      .update({
        answers,
        progress: computeProgress(q.template, answers),
        current_section: current,
        status: 'in_progress',
        first_opened_at: q.first_opened_at || now,
        last_saved_at: now,
        updated_at: now,
      })
      .eq('id', q.id)

    if (error) {
      console.error('Questionnaire autosave error:', error)
      return NextResponse.json({ error: 'Could not save.' }, { status: 500 })
    }
    return NextResponse.json({ success: true, saved_at: now })
  } catch (error) {
    console.error('Questionnaire autosave error:', error)
    return NextResponse.json({ error: 'Could not save.' }, { status: 500 })
  }
}
