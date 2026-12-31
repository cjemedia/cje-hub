import { HeartHandshake, MapPin, Megaphone, Store } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PartnerForm from '@/components/partner/PartnerForm'

const WAYS_TO_PARTNER = [
  {
    icon: Megaphone,
    title: 'Sponsor',
    description:
      'Put your brand in the room where the conversation is happening. Our community meets your brand in person.',
  },
  {
    icon: MapPin,
    title: 'Host',
    description:
      'Bring the experience to your space. We bring the guests, the energy, and a room people want to be in. New faces discover your space.',
  },
  {
    icon: HeartHandshake,
    title: 'Support',
    description:
      'Fuel the details people remember, from products to services to the finishing touches. Guests experience and remember your brand.',
  },
  {
    icon: Store,
    title: 'Vendor / Other',
    description:
      'Bring your products or services into the room as a vendor, or tell us the collaboration you have in mind. We love a good idea.',
  },
]

export default function PartnershipsPage() {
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
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-white/70">
            Sponsor an experience, host one in your space, support the details, or bring your
            brand into the room as a vendor. Tell us how you want to partner{' '}
            <span className="whitespace-nowrap">and let&rsquo;s build!</span>
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="section-max-width px-6">
          <h2 className="font-display text-4xl uppercase tracking-wide text-[#111111] sm:text-5xl">
            Ways to Partner
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WAYS_TO_PARTNER.map((way) => (
              <article key={way.title} className="border-t-4 border-[#81D8D0] bg-white p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#81D8D0] text-[#111111]">
                  <way.icon size={24} aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl uppercase tracking-wide text-[#111111]">
                  {way.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#111111]/70">
                  {way.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0E8] pb-20 sm:pb-28">
        <div className="section-max-width px-6">
          <div className="mx-auto max-w-4xl">
            <PartnerForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
