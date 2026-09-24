'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Check, Copy, ExternalLink, Trash2, Eye } from 'lucide-react'
import type { BrandQuestionnaire, BrandStrategy } from '@/lib/brand-strategy/types'
import { btnGhost, btnPrimary, card } from '@/components/brand-strategy/admin-ui'
import PrefillTab from './PrefillTab'
import ClientInputTab from './ClientInputTab'
import StrategyBuilder from './StrategyBuilder'

type Tab = 'questionnaire' | 'strategy'

const Q_LABEL: Record<BrandQuestionnaire['status'], string> = {
  draft: 'Pre-fill in progress',
  sent: 'Sent to client',
  in_progress: 'Client working on it',
  submitted: 'Submitted',
}

export default function BrandStrategyWorkspacePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [q, setQ] = useState<BrandQuestionnaire | null>(null)
  const [strategy, setStrategy] = useState<BrandStrategy | null>(null)
  const [tab, setTab] = useState<Tab>('questionnaire')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/brand-strategy/${params.id}`)
    const data = await res.json().catch(() => ({}))
    if (!res.ok) { setError(data.error || 'Failed to load'); setLoading(false); return }
    setQ(data.questionnaire)
    setStrategy(data.strategy)
    if (data.questionnaire?.status === 'submitted') setTab((t) => (t === 'questionnaire' && data.strategy ? 'strategy' : t))
    setLoading(false)
  }, [params.id])

  useEffect(() => { load() }, [load])

  const clientLink = q && typeof window !== 'undefined' ? `${window.location.origin}/brand-strategy/q/${q.token}` : ''

  const copyLink = async () => {
    if (!q) return
    await navigator.clipboard.writeText(clientLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    // First copy counts as "sent" so the status reflects reality
    if (q.status === 'draft') {
      await fetch(`/api/admin/brand-strategy/${q.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mark_sent: true }),
      })
      setQ({ ...q, status: 'sent', sent_at: new Date().toISOString() })
    }
  }

  const openStrategy = async () => {
    if (!q) return
    if (!strategy) {
      const res = await fetch(`/api/admin/brand-strategy/${q.id}/strategy`, { method: 'POST' })
      if (res.ok) setStrategy(await res.json())
    }
    setTab('strategy')
  }

  const reopen = async () => {
    if (!q) return
    if (!confirm('Reopen this questionnaire so the client can edit and resubmit? Their current submitted answers stay in the Client Input column until they submit again.')) return
    await fetch(`/api/admin/brand-strategy/${q.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reopen: true }),
    })
    load()
  }

  const remove = async () => {
    if (!q) return
    if (!confirm(`Delete ${q.client_name}'s questionnaire, strategy and uploaded images? This cannot be undone.`)) return
    const res = await fetch(`/api/admin/brand-strategy/${q.id}`, { method: 'DELETE' })
    if (res.ok) router.push('/admin/brand-strategy')
  }

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] p-8 text-[#a1a1a1] text-sm">Loading…</div>
  if (error || !q) return <div className="min-h-screen bg-[#0a0a0a] p-8 text-red-300 text-sm">{error || 'Not found'}</div>

  const submitted = q.status === 'submitted'

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-4 md:p-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-6">
        <Link href="/admin/brand-strategy" className="inline-flex items-center gap-2 text-sm text-[#a1a1a1] hover:text-white">
          <ArrowLeft size={16} />
          Brand Strategy
        </Link>

        <div className={`${card} p-5 flex flex-col lg:flex-row lg:items-center gap-4`}>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl lg:text-3xl font-semibold text-white">{q.client_name}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#a1a1a1] mt-1">
              <span className="text-[#81D8D0]">{Q_LABEL[q.status]}</span>
              <span>{q.progress}% answered</span>
              {q.client_email && <span>{q.client_email}</span>}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {!submitted && (
              <>
                <button onClick={copyLink} className={btnPrimary}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Link copied' : 'Copy client link'}
                </button>
                <a href={clientLink} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                  <ExternalLink size={14} />
                  View as client
                </a>
              </>
            )}
            {submitted && (
              <>
                <Link href={`/admin/brand-strategy/${q.id}/preview`} className={btnGhost}>
                  <Eye size={14} />
                  Preview Blueprint
                </Link>
                <button onClick={reopen} className={btnGhost}>Reopen for client</button>
              </>
            )}
            <button onClick={remove} className={`${btnGhost} hover:!border-red-500 hover:!text-red-300`} aria-label="Delete">
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {!submitted && q.status !== 'draft' && (
          <p className="text-sm text-yellow-300/90 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-3">
            The client has the link. Changes you make here show up in their form the next time they load the page. Avoid editing while they are actively filling it out, or their next autosave may replace your change.
          </p>
        )}

        <div className="flex gap-1 border-b border-[#333333]">
          {(['questionnaire', 'strategy'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => (t === 'strategy' ? openStrategy() : setTab(t))}
              disabled={t === 'strategy' && !submitted}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                tab === t ? 'border-[#81D8D0] text-[#81D8D0]' : 'border-transparent text-[#a1a1a1] hover:text-white'
              }`}
              title={t === 'strategy' && !submitted ? 'Opens after the client submits' : undefined}
            >
              {t === 'questionnaire' ? (submitted ? 'Client Input' : 'Pre-fill Questionnaire') : 'Strategy Builder'}
            </button>
          ))}
        </div>

        {tab === 'questionnaire' && !submitted && <PrefillTab questionnaire={q} onSaved={(answers, progress) => setQ({ ...q, answers, progress })} />}
        {tab === 'questionnaire' && submitted && <ClientInputTab questionnaire={q} />}
        {tab === 'strategy' && strategy && (
          <StrategyBuilder questionnaire={q} initial={strategy} onChange={setStrategy} />
        )}
      </div>
    </div>
  )
}
