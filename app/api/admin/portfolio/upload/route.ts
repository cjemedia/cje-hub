// Admin: portfolio image upload to the existing public event-images bucket.
// Service role client only, after the shared admin auth check.
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { requireAdmin } from '@/lib/brand-strategy/server'

const MAX_BYTES = 10 * 1024 * 1024

export async function POST(request: NextRequest) {
  const admin = await requireAdmin()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const file = formData.get('file')
    const slugRaw = formData.get('slug')
    const slug = typeof slugRaw === 'string' ? slugRaw.replace(/[^a-z0-9-]/gi, '').slice(0, 100) : ''

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
    }
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Only image files are allowed.' }, { status: 400 })
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image must be 10 MB or smaller.' }, { status: 400 })
    }

    const ext = (file.name.split('.').pop() ?? 'png').replace(/[^a-z0-9]/gi, '').slice(0, 10) || 'png'
    const path = `portfolio/${slug || 'project'}-${Date.now()}.${ext}`

    const supabase = createServiceClient()
    const { error } = await supabase.storage.from('event-images').upload(path, file, {
      upsert: true,
      contentType: file.type,
    })
    if (error) {
      console.error('Portfolio upload error:', error)
      return NextResponse.json({ error: 'Image upload failed' }, { status: 500 })
    }
    const { data } = supabase.storage.from('event-images').getPublicUrl(path)
    return NextResponse.json({ url: data.publicUrl })
  } catch (error) {
    console.error('Portfolio upload error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
