import Image from 'next/image'

interface PartnerLogo {
  src: string
  alt: string
}

// The 12 real partner logos in approved order, backgrounds removed so
// each sits transparent on the cream (Dec 31 preview assets).
const PARTNER_LOGOS: PartnerLogo[] = [
  { src: '/images/dec31/partners/black-college-football-hall-of-fame.png', alt: 'Black College Football Hall of Fame logo' },
  { src: '/images/dec31/partners/cook-chill.png', alt: 'Cook Chill logo' },
  { src: '/images/dec31/partners/bodyrok-houston.png', alt: 'BODYROK Houston logo' },
  { src: '/images/dec31/partners/collective-realty-co.png', alt: 'Collective Realty Co. logo' },
  { src: '/images/dec31/partners/liv-xclusive.png', alt: 'Liv Xclusive logo' },
  { src: '/images/dec31/partners/all-en.png', alt: 'ALL EN logo' },
  { src: '/images/dec31/partners/the-brew.png', alt: 'The Brew logo' },
  { src: '/images/dec31/partners/skylab-social.png', alt: 'Skylab Social logo' },
  { src: '/images/dec31/partners/tight-squeeze.png', alt: 'Tight Squeeze Acai Bar logo' },
  { src: '/images/dec31/partners/bmw.png', alt: 'BMW logo' },
  { src: '/images/dec31/partners/aston-martin-houston.png', alt: 'Aston Martin Houston logo' },
  { src: '/images/dec31/partners/southern-belle-beach-venue.png', alt: 'Southern Belle Beach Venue logo' },
]

function LogoTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-[clamp(44px,5.5vw,84px)] pr-[clamp(44px,5.5vw,84px)]"
    >
      {PARTNER_LOGOS.map((logo) => (
        <li key={logo.src} className="relative h-[54px] w-32 shrink-0 min-[641px]:h-[66px] min-[641px]:w-[158px]">
          <Image
            src={logo.src}
            alt={hidden ? '' : logo.alt}
            fill
            sizes="158px"
            className="object-contain"
          />
        </li>
      ))}
    </ul>
  )
}

export default function CredibilityStrip() {
  if (PARTNER_LOGOS.length === 0) return null

  return (
    <section
      aria-label="Brands Ciara J. has worked with"
      className="overflow-hidden border-b border-[#ddd5c6] bg-[#F5F0E8] py-5 min-[641px]:py-[26px]"
    >
      <div className="partner-marquee-track flex w-max">
        <LogoTrack />
        <LogoTrack hidden />
      </div>
    </section>
  )
}
