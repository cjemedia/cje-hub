import { Metadata } from 'next'
import { generateMetadata } from '@/lib/metadata'

export const metadata: Metadata = generateMetadata({
  title: 'Partner With Us',
  description:
    'Sponsor an experience, host one in your space, support the details, or bring your brand into the room as a vendor with CJE Experiences and CTRL. ALT. CREATE.',
  url: '/partnerships',
})

export default function PartnershipsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
