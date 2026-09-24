// Admin: list + create brand questionnaires
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { generateToken, requireAdmin } from '@/lib/brand-strategy/server'
import { computeProgress, DEFAULT_TEMPLATE, sanitizeAnswers, TEMPLATES } from '@/lib/brand-strategy/questions'

export async function GET() {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('brand_questionnaires')
    .select('id, client_name, client_email, template, token, status, progress, sent_at, last_saved_at, submitted_at, created_at, brand_strategies(id, status, share_token)')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Brand questionnaire list error:', error)
    return NextResponse.json({ error: 'Failed to load questionnaires' }, { status: 500 })
  }
  return NextResponse.json(data || [])
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const clientName = typeof body?.client_name === 'string' ? body.client_name.trim().slice(0, 200) : ''
    const clientEmail = typeof body?.client_email === 'string' ? body.client_email.trim().slice(0, 200) : ''
    const template = typeof body?.template === 'string' && TEMPLATES[body.template] ? body.template : DEFAULT_TEMPLATE

    if (!clientName) {
      return NextResponse.json({ error: 'Client name is required.' }, { status: 400 })
    }

    // Start the pre-fill with the client's name so it shows in Full Name
    const answers = sanitizeAnswers(template, { full_name: clientName, ...(body?.answers || {}) })

    const supabase = createServiceClient()
    const { data, error } = await supabase
      .from('brand_questionnaires')
      .insert({
        client_name: clientName,
        client_email: clientEmail || null,
        template,
        token: generateToken(),
        status: 'draft',
        prefilled: answers,
        answers,
        progress: computeProgress(template, answers),
        created_by: admin.userId,
      })
      .select('id')
      .single()

    if (error) {
      console.error('Brand questionnaire create error:', error)
      return NextResponse.json({ error: 'Failed to create questionnaire' }, { status: 500 })
    }
    return NextResponse.json(data)
  } catch (error) {
    console.error('Brand questionnaire create error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
