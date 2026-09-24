// Public submit endpoint. Freezes the client's answers and opens a private strategy draft.
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { checkRateLimit } from '@/lib/rate-limit'
import { sendEmail } from '@/lib/resend'
import { isValidToken } from '@/lib/brand-strategy/server'
import { computeProgress, missingRequired, sanitizeAnswers } from '@/lib/brand-strategy/questions'
import { buildDefaultSections } from '@/lib/brand-strategy/sections'

export async function POST(request: NextRequest, { params }: { params: { token: string } }) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || request.headers.get('x-real-ip') || 'unknown'
    if (!checkRateLimit(`bsq-submit:${ip}`, 10, 60000)) {
      return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 })
    }
    if (!isValidToken(params.token)) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const supabase = createServiceClient()
    const { data: q } = await supabase
      .from('brand_questionnaires')
      .select('id, client_name, template, status, first_opened_at')
      .eq('token', params.token)
      .maybeSingle()

    if (!q) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (q.status === 'submitted') {
      return NextResponse.json({ error: 'This questionnaire has already been submitted.' }, { status: 409 })
    }

    const body = await request.json()
    const answers = sanitizeAnswers(q.template, body?.answers)
    const missing = missingRequired(q.template, answers)
    if (missing.length > 0) {
      return NextResponse.json(
        { error: 'Please answer the required questions.', missing: missing.map((m) => m.question.id) },
        { status: 400 }
      )
    }

    const now = new Date().toISOString()
    const { error } = await supabase
      .from('brand_questionnaires')
      .update({
        answers,
        submitted_answers: answers, // frozen original, never edited again
        progress: computeProgress(q.template, answers),
        status: 'submitted',
        first_opened_at: q.first_opened_at || now,
        submitted_at: now,
        last_saved_at: now,
        updated_at: now,
      })
      .eq('id', q.id)
      .neq('status', 'submitted')

    if (error) {
      console.error('Questionnaire submit error:', error)
      return NextResponse.json({ error: 'Could not submit. Please try again.' }, { status: 500 })
    }

    // Private draft for CJE Media. Never client-facing until marked Final.
    const { data: existing } = await supabase
      .from('brand_strategies')
      .select('id')
      .eq('questionnaire_id', q.id)
      .maybeSingle()
    if (!existing) {
      await supabase.from('brand_strategies').insert({
        questionnaire_id: q.id,
        status: 'draft',
        title: `${q.client_name} Brand Blueprint`,
        sections: buildDefaultSections(),
        insights: {},
      })
    }

    try {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ciarajevans.com'
      const safeName = q.client_name.replace(/[<>&"]/g, '')
      await sendEmail({
        to: 'media@ciarajevans.com',
        subject: `Brand Questionnaire Submitted - ${q.client_name}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px;">
            <h2>Brand Questionnaire Submitted</h2>
            <p><strong>Client:</strong> ${safeName}</p>
            <p>Their answers are saved and a private strategy draft is ready in the Strategy Builder.</p>
            <p><a href="${siteUrl}/admin/brand-strategy/${q.id}">Open in CJE Hub</a></p>
          </div>
        `,
      })
    } catch (emailError) {
      console.error('Questionnaire submit email failed:', emailError)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Questionnaire submit error:', error)
    return NextResponse.json({ error: 'Could not submit. Please try again.' }, { status: 500 })
  }
}
