// Shared dark-theme class names + helpers for the admin Brand Strategy screens
import type { FieldClasses } from './QuestionField'

export const adminInput =
  'w-full px-3 py-2.5 bg-[#0a0a0a] border border-[#333333] rounded-lg text-white text-[15px] leading-relaxed focus:outline-none focus:border-[#81D8D0] placeholder:text-[#666]'

export const adminFieldCls: FieldClasses = {
  input: adminInput,
  textarea: 'min-h-[96px] resize-y',
  chips: 'flex flex-wrap gap-2',
  chip: 'px-3 py-1.5 rounded-lg border border-[#333333] text-sm text-[#d4d4d4] hover:border-[#81D8D0] disabled:opacity-30 disabled:cursor-not-allowed text-left',
  chipOn: '!bg-[#81D8D0] !text-[#0a0a0a] !border-[#81D8D0] font-semibold',
  chipCount: 'text-xs text-[#a1a1a1] mt-2',
  scale: 'grid grid-cols-10 gap-1 max-w-md',
  scaleBtn: 'aspect-square rounded-md border border-[#333333] text-sm text-white hover:border-[#81D8D0]',
  scaleOn: '!bg-[#81D8D0] !text-[#0a0a0a] !border-[#81D8D0] font-bold',
  scaleLabels: 'flex justify-between max-w-md text-[11px] uppercase tracking-wider text-[#a1a1a1] mt-1',
  schedule: 'grid gap-2',
  scheduleRow: 'grid sm:grid-cols-[150px_1fr] gap-2 items-center text-sm text-[#d4d4d4]',
}

export const card = 'bg-[#1a1a1a] border border-[#333333] rounded-xl'
export const btnGhost =
  'inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-[#333333] text-white hover:border-[#81D8D0] transition-colors disabled:opacity-40'
export const btnPrimary =
  'inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-[#81D8D0] text-[#0a0a0a] hover:bg-[#81D8D0]/90 transition-colors disabled:opacity-40'
export const label = 'block text-[11px] uppercase tracking-wider text-[#a1a1a1] mb-1.5'

// Shrinks big photos in the browser so uploads stay under Vercel's body limit
export async function resizeImage(file: File, maxSide = 2000, quality = 0.85): Promise<File> {
  if (file.type === 'image/gif' || !file.type.startsWith('image/')) return file
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
    if (scale === 1 && file.size < 3.5 * 1024 * 1024) return file
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob: Blob | null = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', quality))
    if (!blob) return file
    return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' })
  } catch {
    return file
  }
}

export async function uploadImage(questionnaireId: string, file: File): Promise<{ path: string; url: string | null }> {
  const small = await resizeImage(file)
  const form = new FormData()
  form.append('file', small)
  const res = await fetch(`/api/admin/brand-strategy/${questionnaireId}/upload`, { method: 'POST', body: form })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Upload failed')
  return data
}
