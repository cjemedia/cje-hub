import { createServiceClient } from '@/lib/supabase/service'
import { isValidToken } from '@/lib/brand-strategy/server'
import { COPY } from '@/lib/brand-strategy/copy'
import type { Answers } from '@/lib/brand-strategy/types'
import QuestionnaireClient from './QuestionnaireClient'
import styles from '@/components/brand-strategy/brand.module.css'

export const dynamic = 'force-dynamic'

function Message({ text }: { text: string }) {
  return (
    <div className={styles.root}>
      <div className={styles.center}>
        <div className={styles.centerCard}>
          <p>{text}</p>
        </div>
      </div>
    </div>
  )
}

export default async function BrandQuestionnairePage({ params }: { params: { token: string } }) {
  if (!isValidToken(params.token)) return <Message text={COPY.notFound} />

  const supabase = createServiceClient()
  const { data: q } = await supabase
    .from('brand_questionnaires')
    .select('client_name, template, status, prefilled, answers, current_section, last_saved_at')
    .eq('token', params.token)
    .maybeSingle()

  if (!q) return <Message text={COPY.notFound} />

  return (
    <QuestionnaireClient
      token={params.token}
      clientName={q.client_name}
      template={q.template}
      initialAnswers={(q.answers || {}) as Answers}
      prefilled={(q.prefilled || {}) as Answers}
      initialSection={q.current_section || 0}
      hasStarted={!!q.last_saved_at && q.status === 'in_progress'}
      submitted={q.status === 'submitted'}
    />
  )
}
