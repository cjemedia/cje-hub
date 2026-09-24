// Admin-only preview of the Blueprint at any status. Protected by /admin middleware + layout.
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createServiceClient } from '@/lib/supabase/service'
import { signStrategyImages } from '@/lib/brand-strategy/server'
import Blueprint from '@/components/brand-strategy/Blueprint'
import type { BrandStrategy } from '@/lib/brand-strategy/types'

export const dynamic = 'force-dynamic'

const LABELS: Record<string, string> = {
  draft: 'Draft preview. Not visible to the client.',
  in_review: 'In review preview. Not visible to the client.',
  final: 'Final. This is what the client sees.',
}

export default async function BlueprintPreviewPage({ params }: { params: { id: string } }) {
  const supabase = createServiceClient()
  const { data: q } = await supabase.from('brand_questionnaires').select('id, client_name').eq('id', params.id).maybeSingle()
  if (!q) notFound()
  const { data: strategy } = await supabase.from('brand_strategies').select('*').eq('questionnaire_id', params.id).maybeSingle()
  if (!strategy) notFound()

  const signed = await signStrategyImages(strategy as BrandStrategy)

  return (
    <div>
      <div className="bg-[#0a0a0a] px-4 py-3 border-b border-[#333333] print:hidden">
        <Link href={`/admin/brand-strategy/${params.id}`} className="inline-flex items-center gap-2 text-sm text-[#a1a1a1] hover:text-white">
          <ArrowLeft size={16} />
          Back to Strategy Builder
        </Link>
      </div>
      <Blueprint
        clientName={q.client_name}
        title={signed.title}
        sections={signed.sections}
        publishedAt={signed.published_at}
        draftLabel={LABELS[signed.status]}
      />
    </div>
  )
}
