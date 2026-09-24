'use client'

import { useState } from 'react'
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Trash2, X } from 'lucide-react'
import { adminInput, btnGhost, label, uploadImage } from '@/components/brand-strategy/admin-ui'
import { newId } from '@/lib/brand-strategy/sections'
import type { MoodImage, PaletteColor, Pillar, StrategySection } from '@/lib/brand-strategy/types'

type Props = {
  section: StrategySection
  questionnaireId: string
  onChange: (s: StrategySection) => void
}

const HEX_RE = /^#[0-9a-fA-F]{6}$/

function move<T>(arr: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir
  if (j < 0 || j >= arr.length) return arr
  const copy = [...arr]
  ;[copy[i], copy[j]] = [copy[j], copy[i]]
  return copy
}

// ---------- Palette ----------
function PaletteEditor({ colors, onChange }: { colors: PaletteColor[]; onChange: (c: PaletteColor[]) => void }) {
  const update = (i: number, patch: Partial<PaletteColor>) => onChange(colors.map((c, j) => (j === i ? { ...c, ...patch } : c)))
  return (
    <div className="space-y-3">
      <p className="text-xs text-[#a1a1a1]">Order = hierarchy. The first color gets the most space in the blueprint bar.</p>
      {colors.map((c, i) => {
        const valid = HEX_RE.test(c.hex)
        return (
          <div key={c.id} className="grid grid-cols-[56px_1fr] gap-3 p-3 rounded-lg border border-[#333333] bg-[#0a0a0a]">
            <div className="space-y-2">
              <input
                type="color"
                value={valid ? c.hex : '#ffffff'}
                onChange={(e) => update(i, { hex: e.target.value.toUpperCase() })}
                className="w-14 h-14 rounded-md border border-[#333333] bg-transparent cursor-pointer"
                aria-label="Pick color"
              />
              <div className="flex gap-1">
                <button type="button" onClick={() => onChange(move(colors, i, -1))} className="text-[#a1a1a1] hover:text-white" aria-label="Move up"><ArrowUp size={14} /></button>
                <button type="button" onClick={() => onChange(move(colors, i, 1))} className="text-[#a1a1a1] hover:text-white" aria-label="Move down"><ArrowDown size={14} /></button>
                <button type="button" onClick={() => onChange(colors.filter((_, j) => j !== i))} className="text-[#a1a1a1] hover:text-red-400 ml-auto" aria-label="Remove"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-2">
              <div>
                <span className={label}>Name</span>
                <input className={adminInput} value={c.name} placeholder="Sage" onChange={(e) => update(i, { name: e.target.value })} />
              </div>
              <div>
                <span className={label}>HEX</span>
                <input
                  className={`${adminInput} ${c.hex && !valid ? '!border-red-500' : ''}`}
                  value={c.hex}
                  placeholder="#9CAF88"
                  onChange={(e) => {
                    const v = e.target.value.trim()
                    update(i, { hex: v && !v.startsWith('#') ? `#${v}` : v })
                  }}
                />
              </div>
              <div>
                <span className={label}>Role</span>
                <input className={adminInput} value={c.role} placeholder="Primary" list="palette-roles" onChange={(e) => update(i, { role: e.target.value })} />
              </div>
              <div className="sm:col-span-3">
                <span className={label}>Usage guidance</span>
                <input className={adminInput} value={c.usage} placeholder="Backgrounds, story covers, highlight covers" onChange={(e) => update(i, { usage: e.target.value })} />
              </div>
            </div>
          </div>
        )
      })}
      <datalist id="palette-roles">
        <option value="Primary" />
        <option value="Secondary" />
        <option value="Background" />
        <option value="Neutral" />
        <option value="Text" />
        <option value="Accent" />
      </datalist>
      <button type="button" className={btnGhost} onClick={() => onChange([...colors, { id: newId(), name: '', hex: '', role: '', usage: '' }])}>
        <Plus size={14} /> Add color
      </button>
    </div>
  )
}

// ---------- Images (mood board + screenshots) ----------
export function ImageGrid({ images, questionnaireId, onChange }: { images: MoodImage[]; questionnaireId: string; onChange: (i: MoodImage[]) => void }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const onFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setBusy(true)
    setErr('')
    const added: MoodImage[] = []
    for (const f of Array.from(files)) {
      try {
        const { path, url } = await uploadImage(questionnaireId, f)
        added.push({ id: newId(), path, caption: '', url: url || undefined })
      } catch (e) {
        setErr(e instanceof Error ? e.message : 'Upload failed')
      }
    }
    onChange([...images, ...added])
    setBusy(false)
  }

  return (
    <div className="space-y-3">
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <div key={img.id} className="rounded-lg border border-[#333333] bg-[#0a0a0a] overflow-hidden">
              <div className="relative aspect-[4/5] bg-[#111]">
                {img.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img.url} alt={img.caption || ''} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-xs text-[#666]">Saved</div>
                )}
                <button
                  type="button"
                  onClick={() => onChange(images.filter((_, j) => j !== i))}
                  className="absolute top-2 right-2 bg-black/70 rounded-full p-1 text-white hover:text-red-300"
                  aria-label="Remove image"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="p-2 flex gap-1 items-center">
                <input
                  className={`${adminInput} !py-1.5 !text-sm`}
                  value={img.caption}
                  placeholder="Caption (optional)"
                  onChange={(e) => onChange(images.map((m, j) => (j === i ? { ...m, caption: e.target.value } : m)))}
                />
                <button type="button" onClick={() => onChange(move(images, i, -1))} className="text-[#a1a1a1] hover:text-white" aria-label="Move earlier"><ArrowUp size={14} /></button>
                <button type="button" onClick={() => onChange(move(images, i, 1))} className="text-[#a1a1a1] hover:text-white" aria-label="Move later"><ArrowDown size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <label className={`${btnGhost} cursor-pointer w-fit`}>
        {busy ? <Loader2 size={14} className="animate-spin" /> : <ImagePlus size={14} />}
        {busy ? 'Uploading…' : 'Upload images'}
        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple className="hidden" disabled={busy} onChange={(e) => { onFiles(e.target.files); e.target.value = '' }} />
      </label>
      {err && <p className="text-xs text-red-400">{err}</p>}
    </div>
  )
}

// ---------- Keywords ----------
function KeywordEditor({ keywords, onChange }: { keywords: string[]; onChange: (k: string[]) => void }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    const parts = draft.split(',').map((p) => p.trim()).filter(Boolean).filter((p) => !keywords.includes(p))
    if (parts.length) onChange([...keywords, ...parts])
    setDraft('')
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {keywords.map((k) => (
          <span key={k} className="inline-flex items-center gap-1 pl-3 pr-2 py-1 rounded-full bg-[#81D8D0]/15 text-[#81D8D0] text-sm">
            {k}
            <button type="button" onClick={() => onChange(keywords.filter((x) => x !== k))} aria-label={`Remove ${k}`}><X size={13} /></button>
          </span>
        ))}
      </div>
      <input
        className={adminInput}
        value={draft}
        placeholder="Type a keyword and press Enter (commas add several)"
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add() } }}
        onBlur={add}
      />
    </div>
  )
}

// ---------- Pillars ----------
function PillarEditor({ pillars, onChange }: { pillars: Pillar[]; onChange: (p: Pillar[]) => void }) {
  const update = (i: number, patch: Partial<Pillar>) => onChange(pillars.map((p, j) => (j === i ? { ...p, ...patch } : p)))
  return (
    <div className="space-y-3">
      {pillars.map((p, i) => (
        <div key={p.id} className="p-3 rounded-lg border border-[#333333] bg-[#0a0a0a] space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[#81D8D0] font-semibold text-sm w-6">{String(i + 1).padStart(2, '0')}</span>
            <input className={adminInput} value={p.title} placeholder="Pillar name" onChange={(e) => update(i, { title: e.target.value })} />
            <button type="button" onClick={() => onChange(move(pillars, i, -1))} className="text-[#a1a1a1] hover:text-white" aria-label="Move up"><ArrowUp size={14} /></button>
            <button type="button" onClick={() => onChange(move(pillars, i, 1))} className="text-[#a1a1a1] hover:text-white" aria-label="Move down"><ArrowDown size={14} /></button>
            <button type="button" onClick={() => onChange(pillars.filter((_, j) => j !== i))} className="text-[#a1a1a1] hover:text-red-400" aria-label="Remove"><Trash2 size={14} /></button>
          </div>
          <textarea className={`${adminInput} min-h-[70px]`} value={p.description} placeholder="What this pillar covers and why" onChange={(e) => update(i, { description: e.target.value })} />
          <textarea className={`${adminInput} min-h-[70px]`} value={p.examples} placeholder="Post ideas, one per line" onChange={(e) => update(i, { examples: e.target.value })} />
        </div>
      ))}
      <button type="button" className={btnGhost} onClick={() => onChange([...pillars, { id: newId(), title: '', description: '', examples: '' }])}>
        <Plus size={14} /> Add pillar
      </button>
    </div>
  )
}

// ---------- Main ----------
export default function SectionEditor({ section, questionnaireId, onChange }: Props) {
  const set = (patch: Partial<StrategySection>) => onChange({ ...section, ...patch })

  return (
    <div className="space-y-5">
      {section.kind === 'palette' && <PaletteEditor colors={section.colors || []} onChange={(colors) => set({ colors })} />}

      {section.kind === 'moodboard' && (
        <>
          <ImageGrid images={section.images || []} questionnaireId={questionnaireId} onChange={(images) => set({ images })} />
          <div>
            <span className={label}>Pinterest boards / inspiration links (one per line)</span>
            <textarea className={`${adminInput} min-h-[70px]`} value={section.links || ''} onChange={(e) => set({ links: e.target.value })} />
          </div>
        </>
      )}

      {section.kind === 'keywords' && <KeywordEditor keywords={section.keywords || []} onChange={(keywords) => set({ keywords })} />}

      {section.kind === 'pillars' && <PillarEditor pillars={section.pillars || []} onChange={(pillars) => set({ pillars })} />}

      {section.kind === 'roadmap' && (
        <div className="grid md:grid-cols-3 gap-3">
          {(['d30', 'd60', 'd90'] as const).map((k) => (
            <div key={k}>
              <span className={label}>{k.slice(1)} days</span>
              <textarea
                className={`${adminInput} min-h-[180px]`}
                value={section.roadmap?.[k] || ''}
                placeholder="One action per line"
                onChange={(e) => set({ roadmap: { d30: '', d60: '', d90: '', ...section.roadmap, [k]: e.target.value } })}
              />
            </div>
          ))}
        </div>
      )}

      <div>
        <span className={label}>{section.kind === 'text' ? 'Strategy' : 'Notes shown under this section (optional)'}</span>
        <textarea
          className={`${adminInput} ${section.kind === 'text' ? 'min-h-[260px]' : 'min-h-[110px]'}`}
          value={section.body}
          onChange={(e) => set({ body: e.target.value })}
          placeholder={'Write in paragraphs.\n- Start a line with a dash for bullets\n## Small heading\n> Pull quote'}
        />
        <p className="text-[11px] text-[#666] mt-1">Blank line = new paragraph. &quot;- &quot; = bullet. &quot;## &quot; = small heading. &quot;&gt; &quot; = pull quote.</p>
      </div>
    </div>
  )
}
