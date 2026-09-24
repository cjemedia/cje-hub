'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import styles from '@/components/brand-strategy/brand.module.css'
import QuestionField, { type FieldClasses } from '@/components/brand-strategy/QuestionField'
import { COPY } from '@/lib/brand-strategy/copy'
import { computeProgress, getSections, isAnswered, missingRequired } from '@/lib/brand-strategy/questions'
import type { AnswerValue, Answers } from '@/lib/brand-strategy/types'

type Props = {
  token: string
  clientName: string
  template: string
  initialAnswers: Answers
  prefilled: Answers
  initialSection: number
  hasStarted: boolean
  submitted: boolean
}

type SaveState = 'idle' | 'saving' | 'saved' | 'error'

const fieldCls: FieldClasses = {
  input: styles.input,
  textarea: styles.textarea,
  chips: styles.chips,
  chip: styles.chip,
  chipOn: styles.chipOn,
  chipCount: styles.chipCount,
  scale: styles.scale,
  scaleBtn: styles.scaleBtn,
  scaleOn: styles.scaleOn,
  scaleLabels: styles.scaleLabels,
  schedule: styles.schedule,
  scheduleRow: styles.scheduleRow,
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

function Title({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight || !title.includes(highlight)) return <>{title}</>
  const i = title.lastIndexOf(highlight)
  return (
    <>
      {title.slice(0, i)}
      <span>{highlight}</span>
      {title.slice(i + highlight.length)}
    </>
  )
}

export default function QuestionnaireClient(props: Props) {
  const { token, clientName, template, prefilled } = props
  const sections = useMemo(() => getSections(template), [template])

  const [view, setView] = useState<'welcome' | 'form' | 'done'>(props.submitted ? 'done' : 'welcome')
  const [answers, setAnswers] = useState<Answers>(props.initialAnswers)
  const [current, setCurrent] = useState(Math.min(props.initialSection, sections.length - 1))
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [missingIds, setMissingIds] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [laterMsg, setLaterMsg] = useState(false)

  const dirty = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const latest = useRef({ answers, current })
  latest.current = { answers, current }

  const progress = computeProgress(template, answers)
  const firstName = clientName.trim().split(/\s+/)[0] || ''

  const save = useCallback(async (keepalive = false) => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null }
    if (!dirty.current) return true
    dirty.current = false
    setSaveState('saving')
    try {
      const res = await fetch(`/api/brand-strategy/q/${token}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: latest.current.answers, current_section: latest.current.current }),
        keepalive,
      })
      if (!res.ok) throw new Error('save failed')
      setSaveState('saved')
      return true
    } catch {
      dirty.current = true
      setSaveState('error')
      return false
    }
  }, [token])

  // Debounced autosave
  const queueSave = useCallback(() => {
    dirty.current = true
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => { save() }, 1200)
  }, [save])

  // Save if they close the tab mid-typing
  useEffect(() => {
    const onHide = () => { if (dirty.current) save(true) }
    const onVis = () => { if (document.visibilityState === 'hidden') onHide() }
    window.addEventListener('pagehide', onHide)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('pagehide', onHide)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [save])

  // Hide "Saved" after a moment
  useEffect(() => {
    if (saveState !== 'saved') return
    const t = setTimeout(() => setSaveState('idle'), 2500)
    return () => clearTimeout(t)
  }, [saveState])

  const onChange = (id: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [id]: value }))
    setMissingIds((prev) => prev.filter((m) => m !== id && `${m}_other` !== id))
    setLaterMsg(false)
    queueSave()
  }

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(sections.length - 1, i))
    setCurrent(next)
    latest.current.current = next
    dirty.current = true
    save()
    setLaterMsg(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const jumpToQuestion = (id: string, sectionIndex: number) => {
    if (sectionIndex !== current) setCurrent(sectionIndex)
    setTimeout(() => {
      document.getElementById(`card-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const saveForLater = async () => {
    dirty.current = true
    const ok = await save()
    if (ok) setLaterMsg(true)
  }

  const submit = async () => {
    setSubmitError('')
    const missing = missingRequired(template, answers)
    if (missing.length > 0) {
      setMissingIds(missing.map((m) => m.question.id))
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch(`/api/brand-strategy/q/${token}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        dirty.current = false
        setView('done')
        window.scrollTo({ top: 0 })
      } else if (Array.isArray(data.missing)) {
        setMissingIds(data.missing)
      } else {
        setSubmitError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setSubmitError('Something went wrong. Please check your connection and try again.')
    }
    setSubmitting(false)
  }

  const savedLabel =
    saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved' : saveState === 'error' ? 'Not saved. Retrying on next change' : ''

  const topbar = (
    <div className={styles.topbar}>
      <div className={styles.topbarBrand}>
        CJE <span>Media</span>
      </div>
      <div
        className={`${styles.saved} ${savedLabel ? styles.savedVisible : ''} ${saveState === 'error' ? styles.savedError : ''}`}
        aria-live="polite"
      >
        {savedLabel}
      </div>
    </div>
  )

  // ---------- Done ----------
  if (view === 'done') {
    return (
      <div className={styles.root}>
        {topbar}
        <div className={styles.center}>
          <div className={styles.centerCard}>
            {props.submitted ? (
              <p>{COPY.alreadySubmitted}</p>
            ) : (
              <>
                <h1 className={styles.bigTitle}>
                  {COPY.doneTitleTop}
                  <span className={styles.scriptWord}>{COPY.doneScript}</span>
                </h1>
                <p>{COPY.doneBody}</p>
                <p style={{ fontFamily: 'var(--script)', fontSize: '1.8rem', color: 'var(--tiffany-deep)' }}>{COPY.welcomeNoteSign}</p>
              </>
            )}
          </div>
        </div>
      </div>
    )
  }

  // ---------- Welcome ----------
  if (view === 'welcome') {
    return (
      <div className={styles.root}>
        {topbar}
        <section className={styles.welcome}>
          <div className={styles.welcomeInner}>
            <div>
              <div className={styles.eyebrow}>{COPY.welcomeEyebrow}</div>
              <div className={styles.titleCard}>
                <h1 className={styles.bigTitle}>
                  {COPY.welcomeTitleTop}
                  <span className={styles.scriptWord}>{COPY.welcomeTitleScript}</span>
                </h1>
              </div>
              <p className={styles.welcomeLead}>
                <strong>{COPY.welcomeGreeting(firstName)}</strong> {COPY.welcomeLead}
              </p>
              <div className={styles.welcomeMeta}>
                {COPY.welcomeMeta.map((m) => <span key={m}>{m}</span>)}
              </div>
              <button className={`${styles.btn} ${styles.btnTiffany}`} onClick={() => setView('form')}>
                {props.hasStarted ? COPY.resumeButton : COPY.startButton}
                <ArrowRight size={14} strokeWidth={3} />
              </button>
            </div>
            <div className={styles.welcomeNote}>
              {COPY.welcomeNote}
              <small>{COPY.welcomeNoteSign}</small>
            </div>
          </div>
        </section>
      </div>
    )
  }

  // ---------- Form ----------
  const section = sections[current]
  const isLast = current === sections.length - 1
  const circumference = 2 * Math.PI * 28
  const missingList = missingIds
    .map((id) => {
      const sIdx = sections.findIndex((s) => s.questions.some((q) => q.id === id))
      const q = sIdx >= 0 ? sections[sIdx].questions.find((qq) => qq.id === id) : undefined
      return q ? { id, sIdx, label: q.label } : null
    })
    .filter(Boolean) as { id: string; sIdx: number; label: string }[]

  return (
    <div className={styles.root}>
      {topbar}
      <div className={styles.mobileBar} aria-hidden>
        <div className={styles.mobileBarFill} style={{ width: `${progress}%` }} />
      </div>

      <div className={styles.stepperWrap}>
        <div className={styles.stepper}>
          {sections.map((s, i) => {
            const complete = s.questions.filter((q) => q.required).every((q) => isAnswered(q, answers[q.id], answers))
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => goTo(i)}
                className={`${styles.step} ${i === current ? styles.stepActive : ''} ${complete && i !== current ? styles.stepDone : ''}`}
                style={{ background: 'none', border: 0, cursor: 'pointer' }}
                aria-current={i === current ? 'step' : undefined}
              >
                <span className={styles.stepNum}>{complete && i !== current ? <Check size={16} strokeWidth={3} /> : s.num}</span>
                <span className={styles.stepLabel}>{s.title}</span>
              </button>
            )
          })}
        </div>
      </div>

      <section className={styles.sectionWrap} key={section.key}>
        <div className={styles.sectionInner}>
          <div>
            <div className={styles.sectionHead}>
              <div className={styles.sectionNum}>{section.num}</div>
              <div>
                <h2 className={styles.sectionTitle}>
                  <Title title={section.title} highlight={section.highlight} />
                </h2>
                <p className={styles.sectionPrompt}>{section.prompt}</p>
              </div>
            </div>

            {section.questions.map((q, qi) => {
              const isPrefilled = prefilled[q.id] !== undefined && isAnswered(q, prefilled[q.id], prefilled) && same(answers[q.id], prefilled[q.id])
              const missing = missingIds.includes(q.id)
              return (
                <div key={q.id} id={`card-${q.id}`} className={`${styles.qCard} ${missing ? styles.qCardMissing : ''}`}>
                  <span className={styles.qTab}>{qi + 1}</span>
                  {isPrefilled && <div className={styles.prefillTag}>{COPY.prefilledTag}</div>}
                  <label className={styles.qLabel} htmlFor={`q-${q.id}`}>
                    {q.label}
                    {q.required ? <span className={styles.req} aria-label={COPY.requiredNote}>*</span> : <span className={styles.opt}>{COPY.optionalNote}</span>}
                  </label>
                  {q.hint && <p className={styles.qHint}>{q.hint}</p>}
                  <QuestionField q={q} value={answers[q.id] ?? null} answers={answers} onChange={onChange} cls={fieldCls} inputId={`q-${q.id}`} />
                  {missing && <p className={styles.missingNote}>This one is required.</p>}
                </div>
              )
            })}

            {missingList.length > 0 && (
              <div className={styles.errorBox} role="alert">
                <strong>{COPY.missingTitle}</strong>
                <ul>
                  {missingList.map((m) => (
                    <li key={m.id}>
                      <button type="button" onClick={() => jumpToQuestion(m.id, m.sIdx)}>
                        {sections[m.sIdx].num}. {m.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {submitError && <div className={styles.errorBox} role="alert">{submitError}</div>}

            <div className={styles.nav}>
              {current > 0 && (
                <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={() => goTo(current - 1)}>
                  <ArrowLeft size={14} strokeWidth={3} />
                  {COPY.back}
                </button>
              )}
              {isLast ? (
                <button type="button" className={`${styles.btn} ${styles.btnTiffany}`} onClick={submit} disabled={submitting}>
                  {submitting ? 'Submitting…' : COPY.submit}
                  <Check size={14} strokeWidth={3} />
                </button>
              ) : (
                <button type="button" className={styles.btn} onClick={() => goTo(current + 1)}>
                  {COPY.next}
                  <ArrowRight size={14} strokeWidth={3} />
                </button>
              )}
              <button type="button" className={`${styles.laterLink}`} style={{ background: 'none', border: 0, cursor: 'pointer', textDecoration: 'underline' }} onClick={saveForLater}>
                {laterMsg ? COPY.saveLaterDone : COPY.saveLater}
              </button>
            </div>
          </div>

          <aside className={styles.side}>
            <div className={styles.remember}>
              <div className={styles.tape}>Remember</div>
              <p className={styles.rememberQuote}>{section.reminder}</p>
              <ul className={styles.checklist}>
                {section.values.map((v) => <li key={v}>{v}</li>)}
              </ul>
            </div>
            <div className={styles.progressCard}>
              <div className={styles.ring}>
                <svg viewBox="0 0 64 64" aria-hidden>
                  <circle className={styles.ringBg} cx="32" cy="32" r="28" />
                  <circle
                    className={styles.ringFg}
                    cx="32"
                    cy="32"
                    r="28"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - progress / 100)}
                  />
                </svg>
                <div className={styles.ringNum}>{progress}%</div>
              </div>
              <div className={styles.progressLabel}>
                Section {current + 1} of {sections.length}
                <br />
                {COPY.progressMessage(progress)}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
