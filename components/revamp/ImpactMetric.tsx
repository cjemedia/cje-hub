import type { PortfolioMetric } from '@/lib/portfolio-data'

export default function ImpactMetric({
  metric,
  tone = 'light',
}: {
  metric: PortfolioMetric
  tone?: 'light' | 'dark'
}) {
  return (
    <div className="flex items-end gap-4">
      <span
        className={`font-display uppercase leading-none ${
          metric.value.length > 4 ? 'text-4xl sm:text-5xl' : 'text-6xl sm:text-7xl'
        } ${
          tone === 'dark' ? 'text-[#111111]' : 'text-white'
        }`}
      >
        {metric.value}
      </span>
      <span
        className={`pb-1 text-sm sm:text-base leading-snug max-w-[220px] ${
          tone === 'dark' ? 'text-[#111111]/70' : 'text-white/70'
        }`}
      >
        {metric.approximate ? `Approximate. ${metric.label}` : metric.label}
      </span>
    </div>
  )
}
