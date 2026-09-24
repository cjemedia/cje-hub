'use client'

// Manual Instagram/TikTok analytics. Internal only, never shown in the Blueprint.
import { adminInput, card, label } from '@/components/brand-strategy/admin-ui'
import type { Insights } from '@/lib/brand-strategy/types'
import { ImageGrid } from './SectionEditor'

type Props = { questionnaireId: string; insights: Insights; onChange: (i: Insights) => void }

const FIELDS: { key: keyof Omit<Insights, 'screenshots'>; label: string; placeholder: string }[] = [
  { key: 'platform_notes', label: 'Platforms + date range', placeholder: 'Instagram, last 30 days' },
  { key: 'follower_counts', label: 'Follower counts', placeholder: 'Instagram: , TikTok: ' },
  { key: 'age_ranges', label: 'Age ranges', placeholder: '25 to 34: %, 35 to 44: %' },
  { key: 'gender_split', label: 'Gender', placeholder: 'Women %, Men %' },
  { key: 'top_locations', label: 'Top locations', placeholder: 'Cities from the insights screen' },
  { key: 'active_times', label: 'Most active times', placeholder: 'Days and hours' },
  { key: 'top_content', label: 'Top performing content', placeholder: 'Posts/Reels with the most reach, saves, shares' },
  { key: 'other_notes', label: 'Other notes', placeholder: 'Anything else worth factoring in' },
]

export default function InsightsPanel({ questionnaireId, insights, onChange }: Props) {
  return (
    <div className={`${card} p-5 space-y-5`}>
      <div>
        <h3 className="!text-lg !font-semibold !leading-snug text-white">Analytics & Insights</h3>
        <p className="text-sm text-[#a1a1a1] mt-1">
          Internal only. Enter numbers straight from the client&apos;s Instagram/TikTok insights. These show in the Client Input column on Ideal Audience, Content and platform sections, and never appear in the Blueprint.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {FIELDS.map((f) => (
          <div key={f.key} className={f.key === 'top_content' || f.key === 'other_notes' ? 'md:col-span-2' : ''}>
            <span className={label}>{f.label}</span>
            <textarea
              className={`${adminInput} min-h-[64px]`}
              value={insights[f.key] || ''}
              placeholder={f.placeholder}
              onChange={(e) => onChange({ ...insights, [f.key]: e.target.value })}
            />
          </div>
        ))}
      </div>
      <div>
        <span className={label}>Analytics screenshots</span>
        <ImageGrid
          images={insights.screenshots || []}
          questionnaireId={questionnaireId}
          onChange={(screenshots) => onChange({ ...insights, screenshots })}
        />
      </div>
    </div>
  )
}
