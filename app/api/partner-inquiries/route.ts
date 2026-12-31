import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/resend'
import { createServiceClient } from '@/lib/supabase/service'
import { checkRateLimit } from '@/lib/rate-limit'

const PARTNER_LABELS: Record<string, string> = {
  experiences: 'CJE Experiences',
  ctrl: 'CTRL. ALT. CREATE.',
  both: 'Both',
}

const ALLOWED_INTERESTS = [
  'Sponsor financially',
  'Host an event at our space',
  'Provide a venue',
  'In-kind support',
  'Vendor / pop-up',
  'Other',
]

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function cleanString(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting, same pattern as app/api/contact.
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown'
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
    }

    // Honeypot spam trap: pretend success, store and send nothing.
    if (body.website) {
      return NextResponse.json({ success: true })
    }

    const partnerWith = cleanString(body.partnerWith, 20)
    const name = cleanString(body.name, 200)
    const organization = cleanString(body.organization, 200)
    const email = cleanString(body.email, 320)
    const phone = cleanString(body.phone, 50)
    const message = cleanString(body.message, 5000)
    const interests = Array.isArray(body.interests)
      ? [...new Set(body.interests.slice(0, 20))].filter(
          (item: unknown): item is string =>
            typeof item === 'string' && ALLOWED_INTERESTS.includes(item)
        )
      : []

    if (!Object.prototype.hasOwnProperty.call(PARTNER_LABELS, partnerWith)) {
      return NextResponse.json(
        { error: 'Tell us who you want to partner with.' },
        { status: 400 }
      )
    }
    if (interests.length === 0) {
      return NextResponse.json(
        { error: 'Tell us how you want to partner. Pick at least one option.' },
        { status: 400 }
      )
    }
    if (!name || !organization || !email) {
      return NextResponse.json(
        { error: 'Name, organization, and email are required.' },
        { status: 400 }
      )
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
    }

    const partnerLabel = PARTNER_LABELS[partnerWith]
    const interestsText = interests.join(', ')

    // Best effort insert with the service role client. If the
    // partner_inquiries table has not been created yet (see
    // supabase/dec31-partner-inquiries.sql), the email below is the
    // fallback record, so a failed insert never blocks the inquiry.
    let stored = false
    try {
      const supabase = createServiceClient()
      const { error } = await supabase.from('partner_inquiries').insert({
        partner_with: partnerWith,
        interests,
        name,
        organization,
        email,
        phone: phone || null,
        message: message || null,
      })
      if (error) {
        console.error('Partner inquiry insert failed, email fallback only:', error.message)
      } else {
        stored = true
      }
    } catch (insertError) {
      console.error('Partner inquiry insert failed, email fallback only:', insertError)
    }

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light only">
  <meta name="supported-color-schemes" content="light only">
  <title>New Partner Inquiry</title>
</head>
<body style="background-color: #0a0a0a; margin: 0; padding: 40px 20px; font-family: Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #1a1a1a; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 40px;">
    <div style="text-align: center; margin-bottom: 32px;">
      <img src="https://ciarajevans.com/images/cje-logo.png" alt="The CJE Experience" width="240" height="auto" style="max-width: 240px; width: 240px; height: auto; display: block; margin: 0 auto 24px; border: 0; outline: none; text-decoration: none; filter: brightness(0) invert(1);" />
    </div>
    <div style="text-align: center; margin-bottom: 32px;">
      <h2 style="color: #ffffff; margin: 0 0 8px; font-size: 30px; font-weight: 700; text-align: center;">New Partner Inquiry</h2>
      <p style="color: rgba(255, 255, 255, 0.7); font-size: 16px; margin: 0; text-align: center;">
        ${escapeHtml(partnerLabel)}
      </p>
    </div>
    <p style="color: #ffffff; line-height: 1.6; margin-bottom: 8px;"><strong>Partnering with:</strong> ${escapeHtml(partnerLabel)}</p>
    <p style="color: #ffffff; line-height: 1.6; margin-bottom: 8px;"><strong>Interested in:</strong> ${escapeHtml(interestsText)}</p>
    <p style="color: #ffffff; line-height: 1.6; margin-bottom: 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p style="color: #ffffff; line-height: 1.6; margin-bottom: 8px;"><strong>Organization:</strong> ${escapeHtml(organization)}</p>
    <p style="color: #ffffff; line-height: 1.6; margin-bottom: 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${phone ? `<p style="color: #ffffff; line-height: 1.6; margin-bottom: 8px;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
    ${
      message
        ? `<p style="color: #ffffff; margin-top: 24px; font-weight: 500; margin-bottom: 8px;"><strong>Message:</strong></p>
    <div style="background-color: #0a0a0a; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 8px; padding: 20px; margin: 16px 0;">
      <p style="color: #ffffff; margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
    </div>`
        : ''
    }
  </div>
</body>
</html>
    `

    const subjectOrganization = organization.replace(/[\r\n]+/g, ' ')
    const result = await sendEmail({
      to: 'media@ciarajevans.com',
      replyTo: email,
      subject: `New Partner Inquiry from ${subjectOrganization} (${partnerLabel})`,
      html: emailHtml,
    })

    if (!result.success) {
      console.error('Partner inquiry email failed:', 'error' in result ? result.error : 'unknown error')
    }
    if (!result.success && !stored) {
      return NextResponse.json(
        { error: 'Failed to send your inquiry. Please try again.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Partner inquiry error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
