import type { Metadata } from 'next'
import { Great_Vibes } from 'next/font/google'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PartnerForm, { type PartnerChoice } from '@/components/partner/PartnerForm'

const script = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Partner With Us | Ciara J. Evans',
  description:
    'Sponsor an experience, host one in your space, support the details, or bring your brand into the room as a vendor with CJE Experiences and CTRL. ALT. CREATE.',
}

const WAYS_TO_PARTNER = [
  {
    title: 'Sponsor',
    description:
      'Put your brand in the room where the conversation is happening. Our community meets your brand in person.',
  },
  {
    title: 'Host',
    description:
      'Bring the experience to your space. We bring the guests, the energy, and a room people want to be in. New faces discover your space.',
  },
  {
    title: 'Support',
    description:
      'Fuel the details people remember, from products to services to the finishing touches. Guests experience and remember your brand.',
  },
  {
    title: 'Vendor / Other',
    description:
      'Bring your products or services into the room as a vendor, or tell us the collaboration you have in mind. We love a good idea.',
  },
]

function parsePartnerParam(value: string | string[] | undefined): PartnerChoice {
  if (value === 'experiences' || value === 'ctrl' || value === 'both') {
    return value
  }
  return 'both'
}

export default function PartnerWithUsPage({
  searchParams,
}: {
  searchParams: { partner?: string | string[] }
}) {
  const defaultPartner = parsePartnerParam(searchParams.partner)

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5F0E8] font-body">
      <Navigation />

      <section className="bg-[#111111] pb-20 pt-40 sm:pt-48">
        <div className="section-max-width px-6">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#81D8D0]">
            Sponsors &middot; Vendors
          </p>
          <h1 className="font-display text-5xl uppercase tracking-wide text-white sm:text-6xl">
            Partner With Us
          </h1>
          <p className={`${script.className} mt-4 text-5xl leading-tight text-[#81D8D0] sm:text-6xl`}>
            let&rsquo;s build the room together
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl uppercase tracking-wide text-[#111111] sm:text-5xl">
            Ways to Partner
          </h2>
          <ul className="mt-12 divide-y divide-[#111111]/10 border-y border-[#111111]/10">
            {WAYS_TO_PARTNER.map((way, index) => (
              <li key={way.title} className="grid gap-2 py-6 sm:grid-cols-[240px_1fr] sm:gap-8">
                <h3 className="flex items-baseline gap-3 font-display text-2xl uppercase tracking-wide text-[#111111]">
                  <span className="text-[#81D8D0]">0{index + 1}</span>
                  {way.title}
                </h3>
                <p className="max-w-3xl text-base leading-relaxed text-[#111111]/70">
                  {way.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#F5F0E8] pb-20 sm:pb-28">
        <div className="section-max-width px-6">
          <div className="mx-auto max-w-4xl">
            <PartnerForm defaultPartner={defaultPartner} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
