'use client'

// Read-only view of exactly what the client submitted
import { card } from '@/components/brand-strategy/admin-ui'
import { formatAnswer, getSections } from '@/lib/brand-strategy/questions'
import type { BrandQuestionnaire } from '@/lib/brand-strategy/types'

export default function ClientInputTab({ questionnaire }: { questionnaire: BrandQuestionnaire }) {
  const answers = questionnaire.submitted_answers || questionnaire.answers || {}
  const prefilled = questionnaire.prefilled || {}
  const submittedOn = questionnaire.submitted_at
    ? new Date(questionnaire.submitted_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
    : ''

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#a1a1a1]">
        Original responses{submittedOn ? `, submitted ${submittedOn}` : ''}. Locked so you always have exactly what the client said.
      </p>
      {getSections(questionnaire.template).map((s) => (
        <div key={s.key} className={`${card} p-5`}>
          <h3 className="!text-base !font-semibold !leading-snug text-white mb-4">
            <span className="text-[#81D8D0] mr-2">{s.num}</span>
            {s.title}
          </h3>
          <dl className="space-y-4">
            {s.questions.map((q) => {
              const text = formatAnswer(q, answers[q.id], answers)
              const wasPrefill = prefilled[q.id] !== undefined && JSON.stringify(prefilled[q.id]) === JSON.stringify(answers[q.id])
              return (
                <div key={q.id}>
                  <dt className="text-xs text-[#a1a1a1] mb-1">{q.label}</dt>
                  <dd className={`text-[15px] leading-relaxed whitespace-pre-wrap ${text ? 'text-white' : 'text-[#555] italic'}`}>
                    {text || 'No answer'}
                    {text && wasPrefill && (
                      <span className="ml-2 text-[10px] uppercase tracking-wider text-[#81D8D0]/80 not-italic">Pre-filled, confirmed</span>
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      ))}
    </div>
  )
}
