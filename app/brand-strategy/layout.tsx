import type { Metadata } from 'next'
import { brandFontVars } from '@/components/brand-strategy/fonts'

// Private client pages: never indexed, never cached by search engines
export const metadata: Metadata = {
  title: 'Brand Strategy | CJE Media',
  robots: { index: false, follow: false, nocache: true },
}

export default function BrandStrategyLayout({ children }: { children: React.ReactNode }) {
  return <div className={brandFontVars}>{children}</div>
}
