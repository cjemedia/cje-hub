import type { PortfolioMetric } from '@/lib/portfolio-data'

export default function ImpactMetric({
  metric,
  tone = 'light',
  size = 'work',
}: {
  metric: PortfolioMetric
  tone?: 'light' | 'dark'
  /** feature: homepage / Experiences cards. work: Selected Work cards. */
  size?: 'feature' | 'work'
}) {
  return (
    <div className={`flex items-center ${size === 'feature' ? 'gap-[22px]' : 'gap-4'}`}>
      <span
        className={`border-b-[3px] border-[#81D8D0] pb-1 font-display font-semibold uppercase leading-none ${
          size === 'feature'
            ? 'text-[3.4rem]'
            : metric.value.length > 4
              ? 'text-4xl sm:text-5xl'
              : 'text-[clamp(3.75rem,6vw,4.5rem)]'
        } ${tone === 'dark' ? 'text-[#111111]' : 'text-white'}`}
      >
        {metric.value}
      </span>
      <span
        className={`max-w-[220px] ${
          size === 'feature'
            ? 'text-[0.92rem] leading-[1.55]'
            : 'text-base leading-[1.375]'
        } ${tone === 'dark' ? (size === 'feature' ? 'text-[#5c5c58]' : 'text-[#111111]/70') : 'text-white/70'}`}
      >
        {metric.approximate ? `Approximate. ${metric.label}` : metric.label}
      </span>
    </div>
  )
}
