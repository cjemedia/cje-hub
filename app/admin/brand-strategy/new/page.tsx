'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TEMPLATES, DEFAULT_TEMPLATE } from '@/lib/brand-strategy/questions'

export default function NewBrandQuestionnairePage() {
  const router = useRouter()
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [template, setTemplate] = useState(DEFAULT_TEMPLATE)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const create = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!clientName.trim()) { setError('Client name is required.'); return }
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/admin/brand-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client_name: clientName, client_email: clientEmail, template }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to create')
      router.push(`/admin/brand-strategy/${data.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create')
      setSaving(false)
    }
  }

  const inputCls = 'w-full px-4 py-3 bg-[#0a0a0a] border border-[#333333] rounded-lg text-white text-base focus:outline-none focus:border-[#81D8D0]'

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-4 md:p-8">
      <div className="max-w-xl mx-auto space-y-6">
        <Link href="/admin/brand-strategy" className="inline-flex items-center gap-2 text-sm text-[#a1a1a1] hover:text-white">
          <ArrowLeft size={16} />
          Brand Strategy
        </Link>
        <h1 className="text-3xl font-semibold text-white">New Questionnaire</h1>
        <p className="text-[#a1a1a1] text-base">Next you will pre-fill anything you already know before sending the private link.</p>

        <form onSubmit={create} className="bg-[#1a1a1a] border border-[#333333] rounded-xl p-6 space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#a1a1a1] mb-2">Client name *</label>
            <input className={inputCls} value={clientName} onChange={(e) => setClientName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#a1a1a1] mb-2">Client email</label>
            <input className={inputCls} type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#a1a1a1] mb-2">Question set</label>
            <select className={inputCls} value={template} onChange={(e) => setTemplate(e.target.value)}>
              {Object.entries(TEMPLATES).map(([key, t]) => (
                <option key={key} value={key}>{t.label}</option>
              ))}
            </select>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-[#81D8D0] text-[#0a0a0a] text-sm font-semibold px-4 py-3 rounded-lg hover:bg-[#81D8D0]/90 disabled:opacity-50"
          >
            {saving ? 'Creating…' : 'Create & Start Pre-fill'}
          </button>
        </form>
      </div>
    </div>
  )
}
