'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Compass, Copy, Check, Plus, ExternalLink } from 'lucide-react'

type Row = {
  id: string
  client_name: string
  client_email: string | null
  token: string
  status: 'draft' | 'sent' | 'in_progress' | 'submitted'
  progress: number
  sent_at: string | null
  last_saved_at: string | null
  submitted_at: string | null
  created_at: string
  brand_strategies: { id: string; status: 'draft' | 'in_review' | 'final'; share_token: string | null }[] | { id: string; status: 'draft' | 'in_review' | 'final'; share_token: string | null } | null
}

const Q_STATUS: Record<Row['status'], { label: string; cls: string }> = {
  draft: { label: 'Pre-fill in progress', cls: 'bg-white/5 text-[#a1a1a1] border-[#333333]' },
  sent: { label: 'Sent', cls: 'bg-blue-500/10 text-blue-300 border-blue-500/30' },
  in_progress: { label: 'Client working', cls: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30' },
  submitted: { label: 'Submitted', cls: 'bg-[#81D8D0]/10 text-[#81D8D0] border-[#81D8D0]/30' },
}
const S_STATUS: Record<string, string> = { draft: 'Strategy: Draft', in_review: 'Strategy: In Review', final: 'Strategy: Final' }

function fmt(d: string | null) {
  return d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''
}

export default function BrandStrategyListPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/brand-strategy')
      .then(async (r) => {
        if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Failed to load')
        return r.json()
      })
      .then((d) => setRows(d))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const copyLink = async (row: Row) => {
    await navigator.clipboard.writeText(`${window.location.origin}/brand-strategy/q/${row.token}`)
    setCopied(row.id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-4 md:p-8 overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-1 w-1 rounded-full bg-[#81D8D0]" />
              <span className="text-[#81D8D0] text-sm font-medium uppercase tracking-wider">Admin</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-semibold text-white">Brand Strategy</h1>
            <p className="text-[#a1a1a1] text-base">Client questionnaires and private strategy drafts.</p>
          </div>
          <Link
            href="/admin/brand-strategy/new"
            className="flex items-center justify-center gap-2 bg-[#81D8D0] text-[#0a0a0a] text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-[#81D8D0]/90 transition-colors self-start whitespace-nowrap"
          >
            <Plus size={16} />
            New Questionnaire
          </Link>
        </div>

        {error && <div className="p-4 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 text-sm">{error}</div>}

        {loading ? (
          <p className="text-[#a1a1a1] text-sm">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="bg-[#1a1a1a] border border-[#333333] rounded-xl p-10 text-center">
            <Compass className="mx-auto text-[#81D8D0] mb-3" size={32} />
            <p className="text-white font-medium">No questionnaires yet</p>
            <p className="text-[#a1a1a1] text-sm mt-1">Create one, pre-fill what you know, then send the private link.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {rows.map((row) => {
              const strat = Array.isArray(row.brand_strategies) ? row.brand_strategies[0] : row.brand_strategies
              const st = Q_STATUS[row.status]
              return (
                <div key={row.id} className="bg-[#1a1a1a] border border-[#333333] rounded-xl p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-4">
                  <Link href={`/admin/brand-strategy/${row.id}`} className="flex-1 min-w-0 group">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-white font-semibold text-base group-hover:text-[#81D8D0] transition-colors">{row.client_name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${st.cls}`}>{st.label}</span>
                      {strat && <span className="text-xs px-2 py-0.5 rounded-full border border-[#333333] text-[#a1a1a1]">{S_STATUS[strat.status]}</span>}
                    </div>
                    <div className="text-[#a1a1a1] text-xs mt-1 flex flex-wrap gap-x-4 gap-y-1">
                      {row.client_email && <span>{row.client_email}</span>}
                      <span>Created {fmt(row.created_at)}</span>
                      {row.submitted_at ? <span>Submitted {fmt(row.submitted_at)}</span> : row.last_saved_at ? <span>Last client save {fmt(row.last_saved_at)}</span> : null}
                    </div>
                    <div className="mt-3 h-1.5 bg-white/5 rounded-full overflow-hidden max-w-sm">
                      <div className="h-full bg-[#81D8D0]" style={{ width: `${row.progress}%` }} />
                    </div>
                    <span className="text-[#a1a1a1] text-xs">{row.progress}% answered</span>
                  </Link>
                  <div className="flex gap-2 flex-wrap">
                    {row.status !== 'submitted' && (
                      <button
                        onClick={() => copyLink(row)}
                        className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-[#333333] text-white hover:border-[#81D8D0] transition-colors"
                      >
                        {copied === row.id ? <Check size={14} className="text-[#81D8D0]" /> : <Copy size={14} />}
                        {copied === row.id ? 'Copied' : 'Copy client link'}
                      </button>
                    )}
                    {strat?.status === 'final' && strat.share_token && (
                      <a
                        href={`/brand-strategy/blueprint/${strat.share_token}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg border border-[#81D8D0]/40 text-[#81D8D0] hover:bg-[#81D8D0]/10 transition-colors"
                      >
                        <ExternalLink size={14} />
                        Blueprint
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
