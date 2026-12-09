'use client'

import { useCallback, useEffect, useState } from 'react'
import { CATEGORY_LABELS, type PortfolioCategory } from '@/lib/portfolio-data'

interface Row {
  id?: string
  slug: string
  name: string
  categories: string[]
  role: string
  host: string
  location: string
  description: string
  metric_value: string
  metric_label: string
  metric_approximate: boolean
  external_url: string
  instagram_url: string
  image_url: string
  image_alt: string
  image_kind: 'logo' | 'flyer'
  featured_on_home: boolean
  featured_result: boolean
  sort_order: number
  status: 'draft' | 'published' | 'archived'
}

const EMPTY: Row = {
  slug: '',
  name: '',
  categories: ['marketing'],
  role: '',
  host: '',
  location: '',
  description: '',
  metric_value: '',
  metric_label: '',
  metric_approximate: false,
  external_url: '',
  instagram_url: '',
  image_url: '',
  image_alt: '',
  image_kind: 'logo',
  featured_on_home: false,
  featured_result: false,
  sort_order: 0,
  status: 'draft',
}

const CATEGORIES = Object.keys(CATEGORY_LABELS) as PortfolioCategory[]

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default function AdminPortfolioPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [form, setForm] = useState<Row>(EMPTY)
  const [editing, setEditing] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/portfolio')
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setMessage(
          data?.error ??
            'Portfolio table not found yet. Run supabase/portfolio-projects-migration.sql in the Supabase SQL editor first.'
        )
      } else if (Array.isArray(data)) {
        setRows(
          data.map((r: Record<string, unknown>) => ({
            ...EMPTY,
            ...(r as Partial<Row>),
            host: (r.host as string) ?? '',
            location: (r.location as string) ?? '',
            metric_value: (r.metric_value as string) ?? '',
            metric_label: (r.metric_label as string) ?? '',
            external_url: (r.external_url as string) ?? '',
            instagram_url: (r.instagram_url as string) ?? '',
            image_url: (r.image_url as string) ?? '',
            image_alt: (r.image_alt as string) ?? '',
          }))
        )
      }
    } catch {
      setMessage('Failed to load projects.')
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const set = <K extends keyof Row>(key: K, value: Row[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const toggleCategory = (category: PortfolioCategory) =>
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }))

  const uploadImage = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('slug', form.slug || slugify(form.name) || 'project')
    try {
      const res = await fetch('/api/admin/portfolio/upload', { method: 'POST', body: formData })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.url) {
        setMessage(`Image upload failed: ${data?.error ?? 'unknown error'}. Paste an image URL instead.`)
        return
      }
      set('image_url', data.url)
      setMessage('Image uploaded. Save the project to publish it.')
    } catch {
      setMessage('Image upload failed. Paste an image URL instead.')
    }
  }

  const save = async () => {
    const payload = {
      slug: form.slug || slugify(form.name),
      name: form.name,
      categories: form.categories,
      role: form.role,
      host: form.host || null,
      location: form.location || null,
      description: form.description,
      metric_value: form.metric_value || null,
      metric_label: form.metric_label || null,
      metric_approximate: form.metric_approximate,
      external_url: form.external_url || null,
      instagram_url: form.instagram_url || null,
      image_url: form.image_url || null,
      image_alt: form.image_alt || form.name,
      image_kind: form.image_kind,
      featured_on_home: form.featured_on_home,
      featured_result: form.featured_result,
      sort_order: Number(form.sort_order) || 0,
      status: form.status,
    }
    try {
      const res = await fetch('/api/admin/portfolio', {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing ? { ...payload, id: editing } : payload),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setMessage(`Save failed: ${data?.error ?? 'unknown error'}`)
        return
      }
    } catch {
      setMessage('Save failed.')
      return
    }
    setMessage(editing ? 'Project updated.' : 'Project added.')
    setForm(EMPTY)
    setEditing(null)
    load()
  }

  const remove = async (row: Row) => {
    if (!row.id) return
    try {
      const res = await fetch(`/api/admin/portfolio?id=${encodeURIComponent(row.id)}`, {
        method: 'DELETE',
      })
      const data = await res.json().catch(() => null)
      setMessage(res.ok ? 'Project deleted.' : `Delete failed: ${data?.error ?? 'unknown error'}`)
    } catch {
      setMessage('Delete failed.')
    }
    load()
  }

  const inputClass =
    'w-full rounded-lg border border-white/15 bg-dark px-4 py-2.5 text-white placeholder:text-white/40'
  const labelClass = 'block text-sm font-medium text-white/70 mb-1.5'

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Portfolio</h1>
        <p className="mt-2 text-white/60">
          Manage Selected Work projects. Published projects appear on the homepage and /work
          automatically. Only publish metrics and images Ciara has approved.
        </p>
      </div>

      {message ? (
        <p className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-white">{message}</p>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-dark-light p-6">
          <h2 className="mb-5 text-xl font-semibold text-white">
            {editing ? 'Edit project' : 'Add project'}
          </h2>
          <div className="space-y-4">
            <div>
              <label className={labelClass} htmlFor="p-name">Project or client name</label>
              <input id="p-name" className={inputClass} value={form.name} onChange={(e) => set('name', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="p-slug">Slug (auto-filled from name if blank)</label>
              <input id="p-slug" className={inputClass} value={form.slug} onChange={(e) => set('slug', e.target.value)} />
            </div>
            <fieldset>
              <legend className={labelClass}>Categories</legend>
              <div className="flex flex-wrap gap-4">
                {CATEGORIES.map((category) => (
                  <label key={category} className="flex items-center gap-2 text-white/80">
                    <input
                      type="checkbox"
                      checked={form.categories.includes(category)}
                      onChange={() => toggleCategory(category)}
                    />
                    {CATEGORY_LABELS[category]}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label className={labelClass} htmlFor="p-role">Ciara J.&rsquo;s role</label>
              <input id="p-role" className={inputClass} value={form.role} onChange={(e) => set('role', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="p-host">Host (optional)</label>
                <input id="p-host" className={inputClass} value={form.host} onChange={(e) => set('host', e.target.value)} />
              </div>
              <div>
                <label className={labelClass} htmlFor="p-location">Location (optional)</label>
                <input id="p-location" className={inputClass} value={form.location} onChange={(e) => set('location', e.target.value)} />
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="p-desc">Description</label>
              <textarea id="p-desc" className={inputClass} rows={4} value={form.description} onChange={(e) => set('description', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="p-metric-value">Result number (optional)</label>
                <input id="p-metric-value" className={inputClass} placeholder="233%" value={form.metric_value} onChange={(e) => set('metric_value', e.target.value)} />
              </div>
              <div>
                <label className={labelClass} htmlFor="p-metric-label">Result label</label>
                <input id="p-metric-label" className={inputClass} value={form.metric_label} onChange={(e) => set('metric_label', e.target.value)} />
              </div>
            </div>
            <label className="flex items-center gap-2 text-white/80">
              <input type="checkbox" checked={form.metric_approximate} onChange={(e) => set('metric_approximate', e.target.checked)} />
              Result is approximate (labeled as such)
            </label>
            <div>
              <label className={labelClass} htmlFor="p-url">External website link (optional)</label>
              <input id="p-url" className={inputClass} value={form.external_url} onChange={(e) => set('external_url', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="p-instagram">Instagram URL (optional)</label>
              <input id="p-instagram" className={inputClass} value={form.instagram_url} onChange={(e) => set('instagram_url', e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="p-image">Logo or flyer image</label>
              <input
                id="p-image"
                type="file"
                accept="image/*"
                className={inputClass}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) uploadImage(file)
                }}
              />
              <input
                className={`${inputClass} mt-2`}
                placeholder="…or paste an image URL"
                value={form.image_url}
                onChange={(e) => set('image_url', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="p-alt">Image alt text</label>
                <input id="p-alt" className={inputClass} value={form.image_alt} onChange={(e) => set('image_alt', e.target.value)} />
              </div>
              <div>
                <label className={labelClass} htmlFor="p-kind">Image type</label>
                <select id="p-kind" className={inputClass} value={form.image_kind} onChange={(e) => set('image_kind', e.target.value as Row['image_kind'])}>
                  <option value="logo">Client logo</option>
                  <option value="flyer">Event flyer</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-2 text-white/80">
                <input type="checkbox" checked={form.featured_on_home} onChange={(e) => set('featured_on_home', e.target.checked)} />
                Feature on homepage
              </label>
              <label className="flex items-center gap-2 text-white/80">
                <input type="checkbox" checked={form.featured_result} onChange={(e) => set('featured_result', e.target.checked)} />
                Feature result
              </label>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="p-order">Sort order</label>
                <input id="p-order" type="number" className={inputClass} value={form.sort_order} onChange={(e) => set('sort_order', Number(e.target.value))} />
              </div>
              <div>
                <label className={labelClass} htmlFor="p-status">Status</label>
                <select id="p-status" className={inputClass} value={form.status} onChange={(e) => set('status', e.target.value as Row['status'])}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={save} className="btn-dashboard">
                {editing ? 'Save changes' : 'Add project'}
              </button>
              {editing ? (
                <button
                  onClick={() => {
                    setForm(EMPTY)
                    setEditing(null)
                  }}
                  className="rounded-lg border border-white/20 px-6 py-3 text-white"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-dark-light p-6">
          <h2 className="mb-5 text-xl font-semibold text-white">Projects</h2>
          {loading ? (
            <p className="text-white/60">Loading…</p>
          ) : rows.length === 0 ? (
            <p className="text-white/60">No projects yet. Run the migration to load the approved seed.</p>
          ) : (
            <ul className="space-y-3">
              {rows.map((row) => (
                <li key={row.id ?? row.slug} className="rounded-lg border border-white/10 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-white">{row.name}</p>
                      <p className="text-sm text-white/50">
                        {row.categories.join(', ')} · {row.status}
                        {row.featured_on_home ? ' · homepage' : ''}
                        {!row.image_url ? ' · image needed' : ''}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="btn-dashboard px-3 py-1.5 text-sm"
                        onClick={() => {
                          setForm(row)
                          setEditing(row.id ?? null)
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="rounded-lg border border-red-400/40 px-3 py-1.5 text-sm text-red-300"
                        onClick={() => remove(row)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
