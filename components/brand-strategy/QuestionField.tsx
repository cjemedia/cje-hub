'use client'

// Renders one questionnaire question. Used by the client questionnaire (light)
// and the admin pre-fill editor (dark) via the `cls` class map.

import type { AnswerValue, Answers, Question } from '@/lib/brand-strategy/types'

export type FieldClasses = {
  input: string
  textarea: string
  chips: string
  chip: string
  chipOn: string
  chipCount: string
  scale: string
  scaleBtn: string
  scaleOn: string
  scaleLabels: string
  schedule: string
  scheduleRow: string
}

type Props = {
  q: Question
  value: AnswerValue
  answers: Answers
  onChange: (id: string, value: AnswerValue) => void
  cls: FieldClasses
  inputId: string
}

export default function QuestionField({ q, value, answers, onChange, cls, inputId }: Props) {
  if (q.type === 'textarea') {
    return (
      <textarea
        id={inputId}
        className={`${cls.input} ${cls.textarea}`}
        value={typeof value === 'string' ? value : ''}
        placeholder={q.placeholder}
        onChange={(e) => onChange(q.id, e.target.value)}
      />
    )
  }

  if (q.type === 'text' || q.type === 'url') {
    return (
      <input
        id={inputId}
        type={q.type === 'url' ? 'url' : 'text'}
        inputMode={q.type === 'url' ? 'url' : undefined}
        className={cls.input}
        value={typeof value === 'string' ? value : ''}
        placeholder={q.placeholder}
        onChange={(e) => onChange(q.id, e.target.value)}
      />
    )
  }

  if (q.type === 'checkbox') {
    const selected = Array.isArray(value) ? value : []
    const atMax = !!q.maxSelect && selected.length >= q.maxSelect
    const toggle = (opt: string) => {
      const next = selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt]
      onChange(q.id, next)
    }
    const otherVal = answers[`${q.id}_other`]
    return (
      <div id={inputId}>
        <div className={cls.chips} role="group" aria-label={q.label}>
          {(q.options || []).map((opt) => {
            const on = selected.includes(opt)
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={on}
                disabled={!on && atMax}
                className={`${cls.chip} ${on ? cls.chipOn : ''}`}
                onClick={() => toggle(opt)}
              >
                {opt}
              </button>
            )
          })}
        </div>
        {q.maxSelect && (
          <p className={cls.chipCount}>
            {selected.length} of {q.maxSelect} selected
          </p>
        )}
        {q.allowOther && selected.includes('Other') && (
          <input
            type="text"
            className={cls.input}
            style={{ marginTop: '0.75rem' }}
            placeholder="Tell me more"
            value={typeof otherVal === 'string' ? otherVal : ''}
            onChange={(e) => onChange(`${q.id}_other`, e.target.value)}
          />
        )}
      </div>
    )
  }

  if (q.type === 'scale') {
    const min = q.min ?? 1
    const max = q.max ?? 10
    const nums = Array.from({ length: max - min + 1 }, (_, i) => min + i)
    return (
      <div id={inputId}>
        <div className={cls.scale} role="radiogroup" aria-label={q.label}>
          {nums.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={value === n}
              className={`${cls.scaleBtn} ${value === n ? cls.scaleOn : ''}`}
              onClick={() => onChange(q.id, value === n ? null : n)}
            >
              {n}
            </button>
          ))}
        </div>
        {(q.minLabel || q.maxLabel) && (
          <div className={cls.scaleLabels}>
            <span>{q.minLabel}</span>
            <span>{q.maxLabel}</span>
          </div>
        )}
      </div>
    )
  }

  if (q.type === 'schedule') {
    const rec = value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, string>) : {}
    return (
      <div id={inputId} className={cls.schedule}>
        {(q.fields || []).map((f) => (
          <label key={f.key} className={cls.scheduleRow}>
            <span>{f.label}</span>
            <input
              type="text"
              className={cls.input}
              placeholder="e.g. 4 posts/week"
              value={rec[f.key] || ''}
              onChange={(e) => onChange(q.id, { ...rec, [f.key]: e.target.value })}
            />
          </label>
        ))}
      </div>
    )
  }

  return null
}
