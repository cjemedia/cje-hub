import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/resend'
import { createServiceClient } from '@/lib/supabase/service'
import { checkRateLimit } from '@/lib/rate-limit'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LENGTHS: Record<string, number> = {
  firstName: 100,
  lastName: 100,
  email: 254,
  phone: 40,
  instagram: 100,
  tiktok: 100,
  brandName: 200,
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function cleanField(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting (same pattern as app/api/contact/route.ts)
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

    // Honeypot spam trap: pretend success so bots learn nothing.
    if (cleanField(body.website)) {
      return NextResponse.json({ success: true })
    }

    const fields = {
      firstName: cleanField(body.firstName),
      lastName: cleanField(body.lastName),
      email: cleanField(body.email).toLowerCase(),
      phone: cleanField(body.phone),
      instagram: cleanField(body.instagram),
      tiktok: cleanField(body.tiktok),
      brandName: cleanField(body.brandName),
    }

    if (!fields.firstName || !fields.lastName || !fields.email) {
      return NextResponse.json(
        { error: 'First name, last name, and email are required.' },
        { status: 400 }
      )
    }
    if (!EMAIL_PATTERN.test(fields.email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }
    for (const [key, value] of Object.entries(fields)) {
      if (value.length > (MAX_LENGTHS[key] ?? 500)) {
        return NextResponse.json({ error: 'One of the fields is too long.' }, { status: 400 })
      }
    }

    // Save to Supabase with the service role client. If the table has not
    // been created yet (SQL not run), log and fall through to email so the
    // signup is never lost.
    let saved = false
    try {
      const supabase = createServiceClient()
      const { error } = await supabase.from('branding_lab_waitlist').insert({
        first_name: fields.firstName,
        last_name: fields.lastName,
        email: fields.email,
        phone: fields.phone || null,
        instagram: fields.instagram || null,
        tiktok: fields.tiktok || null,
        brand_name: fields.brandName || null,
        source: 'branding-lab-waitlist',
      })
      if (error) {
        console.error('Branding Lab waitlist insert failed:', error.message)
      } else {
        saved = true
      }
    } catch (error) {
      console.error('Branding Lab waitlist insert failed:', error)
    }

    // Email notification to Ciara J. (media@ciarajevans.com, same inbox as
    // the contact form). All user input is HTML-escaped.
    const rows: Array<[string, string]> = [
      ['Name', `${fields.firstName} ${fields.lastName}`],
      ['Email', fields.email],
    ]
    if (fields.phone) rows.push(['Phone', fields.phone])
    if (fields.brandName) rows.push(['Brand or business', fields.brandName])
    if (fields.instagram) rows.push(['Instagram', fields.instagram])
    if (fields.tiktok) rows.push(['TikTok', fields.tiktok])
    rows.push(['Saved to waitlist table', saved ? 'Yes' : 'No, email only. Run the waitlist SQL.'])

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light only">
  <meta name="supported-color-schemes" content="light only">
  <title>New Branding Lab Waitlist Signup</title>
</head>
<body style="background-color: #0a0a0a; margin: 0; padding: 40px 20px; font-family: Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #1a1a1a; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 40px;">
    <div style="text-align: center; margin-bottom: 32px;">
      <img src="https://ciarajevans.com/images/cje-logo.png" alt="The CJE Experience" width="240" height="auto" style="max-width: 240px; width: 240px; height: auto; display: block; margin: 0 auto 24px; border: 0; outline: none; text-decoration: none; filter: brightness(0) invert(1);" />
    </div>
    <div style="text-align: center; margin-bottom: 32px;">
      <h2 style="color: #ffffff; margin: 0 0 8px; font-size: 30px; font-weight: 700; text-align: center;">New Branding Lab Waitlist Signup</h2>
      <p style="color: rgba(255, 255, 255, 0.7); font-size: 16px; margin: 0; text-align: center;">
        Someone joined the waitlist for The Branding Lab.
      </p>
    </div>
    ${rows
      .map(
        ([label, value]) =>
          `<p style="color: #ffffff; line-height: 1.6; margin-bottom: 8px;"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`
      )
      .join('\n    ')}
  </div>
</body>
</html>
    `

    let emailed = false
    try {
      const result = await sendEmail({
        to: 'media@ciarajevans.com',
        subject: `New Branding Lab Waitlist Signup: ${`${fields.firstName} ${fields.lastName}`.replace(/[\r\n]+/g, ' ')}`,
        html: emailHtml,
        replyTo: fields.email,
      })
      emailed = Boolean(result.success)
      if (!emailed) {
        console.error(
          'Branding Lab waitlist email failed:',
          'error' in result ? result.error : 'unknown error'
        )
      }
    } catch (error) {
      console.error('Branding Lab waitlist email failed:', error)
    }

    // Success only when the signup landed somewhere durable: the table, the
    // inbox, or both.
    if (!saved && !emailed) {
      return NextResponse.json(
        { error: 'We could not save your signup. Please try again.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Branding Lab waitlist error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
