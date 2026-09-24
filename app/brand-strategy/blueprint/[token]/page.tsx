// Client-facing Brand Blueprint. Only renders while the strategy is marked Final.
import { createServiceClient } from '@/lib/supabase/service'
import { isValidToken, signStrategyImages } from '@/lib/brand-strategy/server'
import { COPY } from '@/lib/brand-strategy/copy'
import Blueprint from '@/components/brand-strategy/Blueprint'
import styles from '@/components/brand-strategy/brand.module.css'
import type { BrandStrategy } from '@/lib/brand-strategy/types'

export const dynamic = 'force-dynamic'

function NotAvailable() {
  return (
    <div className={styles.root}>
      <div className={styles.center}>
        <div className={styles.centerCard}>
          <p>{COPY.notFound}</p>
        </div>
      </div>
    </div>
  )
}

export default async function BlueprintPage({ params }: { params: { token: string } }) {
  if (!isValidToken(params.token)) return <NotAvailable />

  const supabase = createServiceClient()
  const { data: strategy } = await supabase
    .from('brand_strategies')
    .select('*, brand_questionnaires(client_name)')
    .eq('share_token', params.token)
    .eq('status', 'final')
    .maybeSingle()

  if (!strategy) return <NotAvailable />

  // Signed image links last 7 days from each page load
  const signed = await signStrategyImages(strategy as BrandStrategy, 60 * 60 * 24 * 7)
  const clientName = (strategy as { brand_questionnaires?: { client_name?: string } }).brand_questionnaires?.client_name || ''

  return <Blueprint clientName={clientName} title={signed.title} sections={signed.sections} publishedAt={signed.published_at} />
}
