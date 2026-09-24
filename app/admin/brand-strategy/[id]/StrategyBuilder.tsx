'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowUp, BarChart3, Check, Copy, Eye, EyeOff, ExternalLink, Plus, Trash2, CornerDownRight } from 'lucide-react'
import { adminInput, btnGhost, btnPrimary, card, label } from '@/components/brand-strategy/admin-ui'
import { formatAnswer, getQuestionMap } from '@/lib/brand-strategy/questions'
import { newId, sectionHasContent, templateFor } from '@/lib/brand-strategy/sections'
import type { BrandQuestionnaire, BrandStrategy, Insights, SectionKind, StrategySection, StrategyStatus } from '@/lib/brand-strategy/types'
import SectionEditor from './SectionEditor'
import InsightsPanel from './InsightsPanel'

type Props = {
  questionnaire: BrandQuestionnaire
  initial: BrandStrategy
  onChange: (s: BrandStrategy) => void
}

const INSIGHTS = '__insights'
// Sections where the analytics panel is shown in the client input column
const INSIGHT_SECTIONS = ['audience', 'instagram', 'tiktok', 'content_recs', 'pillars']

const STATUS_STEPS: { key: StrategyStatus; label: string }[] = [
  { key: 'draft', label: 'Draft' },
  { key: 'in_review', label: 'In Review' },
  { key: 'final', label: 'Final' },
]

const KIND_LABELS: Record<SectionKind, string> = {
  text: 'Text',
  palette: 'Color palette',
  moodboard: 'Mood board',
  keywords: 'Keywords',
  pillars: 'Pillars',
  roadmap: '30/60/90 plan',
}

function insightRows(i: Insights) {
  return ([
    ['Platforms', i.platform_notes],
    ['Followers', i.follower_counts],
    ['Age ranges', i.age_ranges],
    ['Gender', i.gender_split],
    ['Top locations', i.top_locations],
    ['Most active times', i.active_times],
    ['Top performing content', i.top_content],
    ['Other notes', i.other_notes],
  ] as const).filter(([, v]) => (v || '').trim())
}

export default function StrategyBuilder({ questionnaire, initial, onChange }: Props) {
  const [sections, setSections] = useState<StrategySection[]>(initial.sections || [])
  const [insights, setInsights] = useState<Insights>(initial.insights || {})
  const [title, setTitle] = useState(initial.title || '')
  const [status, setStatus] = useState<StrategyStatus>(initial.status)
  const [shareToken, setShareToken] = useState(initial.share_token)
  const [selected, setSelected] = useState<string>(initial.sections?.[0]?.id || INSIGHTS)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error' | 'conflict'>('idle')
  const [copied, setCopied] = useState(false)
  const [newKind, setNewKind] = useState<SectionKind>('text')

  const updatedAt = useRef(initial.updated_at)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dirty = useRef(false)
  const latest = useRef({ sections, insights, title })
  latest.current = { sections, insights, title }
  // Refs so save() keeps a stable identity across parent re-renders
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const baseRef = useRef(initial)

  const answers = questionnaire.submitted_answers || questionnaire.answers || {}
  const qMap = useMemo(() => getQuestionMap(questionnaire.template), [questionnaire.template])

  const save = useCallback(async (force = false) => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null }
    if (!dirty.current && !force) return
    dirty.current = false
    setSaveState('saving')
    try {
      const res = await fetch(`/api/admin/brand-strategy/${questionnaire.id}/strategy`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...latest.current, expected_updated_at: updatedAt.current, force }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.status === 409 && data.conflict) { dirty.current = true; setSaveState('conflict'); return }
      if (!res.ok) throw new Error()
      updatedAt.current = data.updated_at
      setSaveState('saved')
      onChangeRef.current({ ...baseRef.current, ...latest.current, status: data.status, share_token: data.share_token, updated_at: data.updated_at })
    } catch {
      dirty.current = true
      setSaveState('error')
    }
  }, [questionnaire.id])

  const queue = useCallback(() => {
    dirty.current = true
    setSaveState('idle')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => save(), 1500)
  }, [save])

  // Flush pending edits when leaving
  useEffect(() => {
    const beforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty.current) { save(); e.preventDefault(); e.returnValue = '' }
    }
    window.addEventListener('beforeunload', beforeUnload)
    return () => { window.removeEventListener('beforeunload', beforeUnload); if (dirty.current) save() }
  }, [save])

  const updateSection = (s: StrategySection) => { setSections((prev) => prev.map((x) => (x.id === s.id ? s : x))); queue() }
  const moveSection = (i: number, dir: -1 | 1) => {
    setSections((prev) => {
      const j = i + dir
      if (j < 0 || j >= prev.length) return prev
      const copy = [...prev]
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
      return copy
    })
    queue()
  }
  const toggleVisible = (id: string) => { setSections((prev) => prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s))); queue() }
  const deleteSection = (s: StrategySection) => {
    const msg = sectionHasContent(s)
      ? `Delete "${s.title}" and everything written in it? This cannot be undone. (Tip: use the eye icon to hide it from the blueprint instead.)`
      : `Delete "${s.title}"?`
    if (!confirm(msg)) return
    setSections((prev) => prev.filter((x) => x.id !== s.id))
    if (selected === s.id) setSelected(sections[0]?.id || INSIGHTS)
    queue()
  }
  const addSection = () => {
    const s: StrategySection = { id: newId(), key: `custom-${newId()}`, title: 'New Section', kind: newKind, visible: true, body: '' }
    if (newKind === 'palette') s.colors = []
    if (newKind === 'moodboard') { s.images = []; s.links = '' }
    if (newKind === 'keywords') s.keywords = []
    if (newKind === 'pillars') s.pillars = []
    if (newKind === 'roadmap') s.roadmap = { d30: '', d60: '', d90: '' }
    setSections((prev) => [...prev, s])
    setSelected(s.id)
    queue()
  }

  const changeStatus = async (next: StrategyStatus) => {
    if (next === status) return
    if (next === 'final' && !confirm('Mark as Final? This creates the private Blueprint link for the client. Nothing is sent automatically. You share the link when you are ready.')) return
    if (status === 'final' && !confirm('Move out of Final? The client Blueprint link stops working until you mark it Final again.')) return
    await save()
    const res = await fetch(`/api/admin/brand-strategy/${questionnaire.id}/strategy`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next }),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok) {
      setStatus(data.status)
      setShareToken(data.share_token)
      updatedAt.current = data.updated_at
      onChangeRef.current({ ...baseRef.current, ...latest.current, status: data.status, share_token: data.share_token, updated_at: data.updated_at })
    }
  }

  const shareUrl = shareToken && typeof window !== 'undefined' ? `${window.location.origin}/brand-strategy/blueprint/${shareToken}` : ''
  const copyShare = async () => { await navigator.clipboard.writeText(shareUrl); setCopied(true); setTimeout(() => setCopied(false), 2000) }

  const current = sections.find((s) => s.id === selected)
  const tpl = current ? templateFor(current.key) : undefined
  const sources = tpl?.sources || []

  const addClientWords = (text: string) => {
    if (!current) return
    const body = current.body.trim() ? `${current.body.trim()}\n\n${text}` : text
    updateSection({ ...current, body })
  }

  const saveLabel = {
    idle: '',
    saving: 'Saving…',
    saved: 'All changes saved',
    error: 'Save failed. Will retry on next edit.',
    conflict: '',
  }[saveState]

  return (
    <div className="space-y-4">
      {/* Status + title bar */}
      <div className={`${card} p-4 space-y-4`}>
        <div className="flex flex-col lg:flex-row lg:items-end gap-4">
          <div className="flex-1">
            <span className={label}>Blueprint title</span>
            <input className={adminInput} value={title} onChange={(e) => { setTitle(e.target.value); queue() }} placeholder={`${questionnaire.client_name} Brand Blueprint`} />
          </div>
          <div>
            <span className={label}>Status</span>
            <div className="flex rounded-lg border border-[#333333] overflow-hidden">
              {STATUS_STEPS.map((s, i) => (
                <button
                  key={s.key}
                  onClick={() => changeStatus(s.key)}
                  className={`px-4 py-2.5 text-sm font-medium transition-colors ${i > 0 ? 'border-l border-[#333333]' : ''} ${
                    status === s.key ? 'bg-[#81D8D0] text-[#0a0a0a]' : 'text-[#a1a1a1] hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <Link href={`/admin/brand-strategy/${questionnaire.id}/preview`} className={btnGhost} onClick={() => save()}>
            <Eye size={14} /> Preview
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          {status !== 'final' ? (
            <span className="px-2.5 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-xs font-semibold tracking-wider uppercase">
              Private draft. Not visible to the client.
            </span>
          ) : (
            <>
              <span className="px-2.5 py-1 rounded-md bg-[#81D8D0]/10 border border-[#81D8D0]/40 text-[#81D8D0] text-xs font-semibold tracking-wider uppercase">
                Final. Link is live
              </span>
              <button onClick={copyShare} className={btnPrimary}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy Blueprint link'}
              </button>
              <a href={shareUrl} target="_blank" rel="noopener noreferrer" className={btnGhost}><ExternalLink size={14} /> Open</a>
            </>
          )}
          <span className={`ml-auto text-xs ${saveState === 'error' ? 'text-red-400' : 'text-[#81D8D0]'}`}>{saveLabel}</span>
        </div>

        {saveState === 'conflict' && (
          <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 text-sm text-red-200 flex flex-wrap items-center gap-3">
            This strategy was changed in another tab or device. Your latest edits are not saved yet.
            <button className={btnGhost} onClick={() => window.location.reload()}>Reload latest (lose my edits)</button>
            <button className={btnGhost} onClick={() => { if (confirm('Replace the other version with what is on this screen?')) save(true) }}>Keep mine</button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-4 items-start">
        {/* Section rail */}
        <div className={`${card} p-2 lg:sticky lg:top-4`}>
          <select
            className={`${adminInput} lg:hidden mb-2`}
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            {sections.map((s, i) => <option key={s.id} value={s.id}>{String(i + 1).padStart(2, '0')} {s.title}{s.visible ? '' : ' (hidden)'}</option>)}
            <option value={INSIGHTS}>Analytics & Insights</option>
          </select>
          <ul className="hidden lg:block max-h-[70vh] overflow-y-auto">
            {sections.map((s, i) => (
              <li key={s.id} className="group flex items-center">
                <button
                  onClick={() => setSelected(s.id)}
                  className={`flex-1 min-w-0 text-left px-2.5 py-2 rounded-md text-sm flex items-center gap-2 ${
                    selected === s.id ? 'bg-[#81D8D0]/10 text-[#81D8D0]' : 'text-[#d4d4d4] hover:bg-white/5'
                  } ${s.visible ? '' : 'opacity-40'}`}
                >
                  <span className="text-[11px] text-[#666] w-5">{String(i + 1).padStart(2, '0')}</span>
                  <span className="truncate">{s.title}</span>
                  {sectionHasContent(s) && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#81D8D0] flex-shrink-0" title="Has content" />}
                </button>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => moveSection(i, -1)} className="p-1 text-[#a1a1a1] hover:text-white" aria-label="Move up"><ArrowUp size={13} /></button>
                  <button onClick={() => moveSection(i, 1)} className="p-1 text-[#a1a1a1] hover:text-white" aria-label="Move down"><ArrowDown size={13} /></button>
                </div>
              </li>
            ))}
            <li className="border-t border-[#333333] mt-2 pt-2">
              <button
                onClick={() => setSelected(INSIGHTS)}
                className={`w-full text-left px-2.5 py-2 rounded-md text-sm flex items-center gap-2 ${selected === INSIGHTS ? 'bg-[#81D8D0]/10 text-[#81D8D0]' : 'text-[#d4d4d4] hover:bg-white/5'}`}
              >
                <BarChart3 size={14} /> Analytics & Insights
              </button>
            </li>
          </ul>
          <div className="border-t border-[#333333] mt-2 pt-3 px-1 space-y-2">
            <select className={`${adminInput} !py-2 !text-sm`} value={newKind} onChange={(e) => setNewKind(e.target.value as SectionKind)} aria-label="New section type">
              {Object.entries(KIND_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <button onClick={addSection} className={`${btnGhost} w-full justify-center`}><Plus size={14} /> Add section</button>
          </div>
        </div>

        {/* Workspace */}
        {selected === INSIGHTS ? (
          <InsightsPanel questionnaireId={questionnaire.id} insights={insights} onChange={(i) => { setInsights(i); queue() }} />
        ) : current ? (
          <div className="grid xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 items-start">
            {/* CLIENT INPUT */}
            <div className={`${card} p-4 space-y-4`}>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a1a1a1]">Client Input</span>
                <span className="text-[11px] text-[#666]">Unchanged original</span>
              </div>
              {sources.length === 0 && <p className="text-sm text-[#666]">Custom section. See the Client Input tab for all answers.</p>}
              {sources.map((id) => {
                const q = qMap[id]
                if (!q) return null
                const text = formatAnswer(q, answers[id], answers)
                return (
                  <div key={id} className="border-l-2 border-[#333333] pl-3">
                    <p className="text-xs text-[#a1a1a1] mb-1">{q.label}</p>
                    {text ? (
                      <>
                        <p className="text-[15px] leading-relaxed text-white whitespace-pre-wrap">{text}</p>
                        <button onClick={() => addClientWords(text)} className="mt-1 inline-flex items-center gap-1 text-xs text-[#81D8D0]/80 hover:text-[#81D8D0]">
                          <CornerDownRight size={12} /> Add to strategy text
                        </button>
                      </>
                    ) : (
                      <p className="text-sm italic text-[#555]">No answer</p>
                    )}
                  </div>
                )
              })}
              {INSIGHT_SECTIONS.includes(current.key) && insightRows(insights).length > 0 && (
                <div className="pt-3 border-t border-[#333333] space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a1a1a1]">Analytics you entered</span>
                  {insightRows(insights).map(([k, v]) => (
                    <div key={k}>
                      <p className="text-xs text-[#a1a1a1]">{k}</p>
                      <p className="text-sm text-white whitespace-pre-wrap">{v}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CJE STRATEGY */}
            <div className={`${card} p-4 space-y-4`}>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#81D8D0]">CJE Strategy</span>
                <span className="text-[11px] text-[#666]">{KIND_LABELS[current.kind]}</span>
                <div className="ml-auto flex gap-1">
                  <button
                    onClick={() => toggleVisible(current.id)}
                    className={btnGhost}
                    title={current.visible ? 'Showing in blueprint. Click to hide.' : 'Hidden from blueprint. Click to show.'}
                  >
                    {current.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                    {current.visible ? 'Shown' : 'Hidden'}
                  </button>
                  <button onClick={() => deleteSection(current)} className={`${btnGhost} hover:!border-red-500 hover:!text-red-300`} aria-label="Delete section">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div>
                <span className={label}>Section title</span>
                <input className={adminInput} value={current.title} onChange={(e) => updateSection({ ...current, title: e.target.value })} />
              </div>
              {tpl?.guidance && <p className="text-xs text-[#a1a1a1] italic">{tpl.guidance}</p>}
              <SectionEditor key={current.id} section={current} questionnaireId={questionnaire.id} onChange={updateSection} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-[#a1a1a1]">Pick a section.</p>
        )}
      </div>
    </div>
  )
}
