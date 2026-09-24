'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import QuestionField from '@/components/brand-strategy/QuestionField'
import { adminFieldCls, card } from '@/components/brand-strategy/admin-ui'
import { computeProgress, getSections, isAnswered } from '@/lib/brand-strategy/questions'
import type { AnswerValue, Answers, BrandQuestionnaire } from '@/lib/brand-strategy/types'

type Props = {
  questionnaire: BrandQuestionnaire
  onSaved: (answers: Answers, progress: number) => void
}

export default function PrefillTab({ questionnaire, onSaved }: Props) {
  const sections = getSections(questionnaire.template)
  const [answers, setAnswers] = useState<Answers>(questionnaire.answers || {})
  const [open, setOpen] = useState<Record<string, boolean>>({ [sections[0]?.key]: true })
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const latest = useRef(answers)
  latest.current = answers

  const save = useCallback(async () => {
    setState('saving')
    const res = await fetch(`/api/admin/brand-strategy/${questionnaire.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers: latest.current }),
    })
    if (res.ok) {
      setState('saved')
      onSaved(latest.current, computeProgress(questionnaire.template, latest.current))
    } else {
      setState('error')
    }
  }, [questionnaire.id, questionnaire.template, onSaved])

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const onChange = (id: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [id]: value }))
    setState('idle')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(save, 1000)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-[#a1a1a1]">
          Fill in anything you already know. The client sees these answers in their form, marked as pre-filled, and can edit them.
        </p>
        <span className={`text-xs whitespace-nowrap ${state === 'error' ? 'text-red-400' : 'text-[#81D8D0]'}`}>
          {state === 'saving' ? 'Saving…' : state === 'saved' ? 'All changes saved' : state === 'error' ? 'Save failed' : ''}
        </span>
      </div>

      {sections.map((s) => {
        const answered = s.questions.filter((q) => isAnswered(q, answers[q.id], answers)).length
        const isOpen = !!open[s.key]
        return (
          <div key={s.key} className={card}>
            <button
              type="button"
              onClick={() => setOpen((o) => ({ ...o, [s.key]: !o[s.key] }))}
              className="w-full flex items-center gap-3 p-4 text-left"
            >
              <span className="text-[#81D8D0] font-semibold text-sm w-7">{s.num}</span>
              <span className="text-white font-medium flex-1">{s.title}</span>
              <span className="text-xs text-[#a1a1a1]">{answered}/{s.questions.length}</span>
              <ChevronDown size={18} className={`text-[#a1a1a1] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <div className="px-4 pb-5 space-y-5 border-t border-[#333333] pt-4">
                {s.questions.map((q) => (
                  <div key={q.id}>
                    <label htmlFor={`pf-${q.id}`} className="block text-sm text-white mb-1.5">
                      {q.label}
                      {q.required ? <span className="text-[#81D8D0] ml-1">*</span> : <span className="text-[11px] uppercase tracking-wider text-[#666] ml-2">Optional</span>}
                    </label>
                    {q.hint && <p className="text-xs text-[#a1a1a1] italic mb-2">{q.hint}</p>}
                    <QuestionField q={q} value={answers[q.id] ?? null} answers={answers} onChange={onChange} cls={adminFieldCls} inputId={`pf-${q.id}`} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
