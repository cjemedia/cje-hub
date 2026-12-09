import Image from 'next/image'

interface PartnerLogo {
  src: string
  alt: string
}

const PARTNER_LOGOS: PartnerLogo[] = [
  { src: '/partners/black-college-football-hall-of-fame-logo.webp', alt: 'Black College Football Hall of Fame logo' },
  { src: '/partners/cook-chill-logo.png', alt: 'Cook Chill logo' },
  { src: '/partners/bodyrok-houston-logo.jpg', alt: 'BODYROK Houston logo' },
  { src: '/partners/collective-realty-co-logo.png', alt: 'Collective Realty Co. logo' },
  { src: '/partners/liv-xclusive-logo.jpg', alt: 'Liv Xclusive logo' },
  { src: '/partners/all-en-logo.png', alt: 'ALL EN logo' },
  { src: '/partners/the-brew-logo.jpg', alt: 'The Brew logo' },
  { src: '/partners/skylab-social-logo.png', alt: 'Skylab Social logo' },
  { src: '/partners/tight-squeeze-acai-bar-logo.jpg', alt: 'Tight Squeeze Acai Bar logo' },
  { src: '/partners/bmw-logo.jpg', alt: 'BMW logo' },
  { src: '/partners/aston-martin-houston-logo.png', alt: 'Aston Martin Houston logo' },
  { src: '/portfolio/southern-belle-beach-venue-logo.png', alt: 'Southern Belle Beach Venue logo' },
]

function LogoTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {PARTNER_LOGOS.map((logo) => (
        <li key={logo.src} className="relative mx-8 h-16 w-40 shrink-0 sm:mx-10">
          <Image
            src={logo.src}
            alt={hidden ? '' : logo.alt}
            fill
            sizes="160px"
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
      aria-label="Selected collaborations"
      className="overflow-hidden border-b border-[#111111]/10 bg-[#F5F0E8] py-10"
    >
      <div className="partner-marquee-track flex w-max">
        <LogoTrack />
        <LogoTrack hidden />
      </div>
    </section>
  )
}
