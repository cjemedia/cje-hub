// Admin: upload a mood board image or analytics screenshot to the private bucket
import { NextRequest, NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { createServiceClient } from '@/lib/supabase/service'
import { BUCKET, requireAdmin } from '@/lib/brand-strategy/server'

// Vercel caps request bodies at ~4.5MB. The browser resizes images before upload.
const MAX_BYTES = 4 * 1024 * 1024
const TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const form = await request.formData()
    const file = form.get('file')
    if (!(file instanceof File)) return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })

    const ext = TYPES[file.type]
    if (!ext) return NextResponse.json({ error: 'Please upload a JPG, PNG, WEBP or GIF.' }, { status: 400 })
    if (file.size > MAX_BYTES) return NextResponse.json({ error: 'Images must be under 4MB.' }, { status: 400 })

    const supabase = createServiceClient()
    const { data: q } = await supabase.from('brand_questionnaires').select('id').eq('id', params.id).maybeSingle()
    if (!q) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const path = `${params.id}/${randomUUID()}.${ext}`
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type, upsert: false })
    if (error) {
      console.error('Brand strategy upload error:', error)
      return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
    }

    const { data: signed } = await supabase.storage.from(BUCKET).createSignedUrl(path, 60 * 60 * 6)
    return NextResponse.json({ path, url: signed?.signedUrl || null })
  } catch (error) {
    console.error('Brand strategy upload error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
