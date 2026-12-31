import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, Globe, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black font-body text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              aria-label="The CJE Experience - Home"
              className="group relative block h-24 w-[200px] max-w-full overflow-hidden rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <Image
                src="/images/cje-logo.png"
                alt="The CJE Experience"
                width={200}
                height={200}
                quality={85}
                className="absolute left-1/2 top-1/2 h-auto w-[240px] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain brightness-0 invert transition-opacity group-hover:opacity-80"
              />
            </Link>
            <p className="text-white/70 text-sm">
              Inspiring purpose-driven action through storytelling, speaking, and strategic visibility.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-white mb-4">Quick Links<span aria-hidden="true" className="mt-2 block h-0.5 w-10 bg-accent" /></h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="rounded-sm text-white/70 hover:text-accent transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="rounded-sm text-white/70 hover:text-accent transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/branding"
                  className="rounded-sm text-white/70 hover:text-accent transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  CJE Media
                </Link>
              </li>
              <li>
                <Link
                  href="/experiences"
                  className="rounded-sm text-white/70 hover:text-accent transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  CJE Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/speaking"
                  className="rounded-sm text-white/70 hover:text-accent transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Speaking
                </Link>
              </li>
              <li>
                <Link
                  href="/branding-lab"
                  className="rounded-sm text-white/70 hover:text-accent transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  The Branding Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/partnerships"
                  className="rounded-sm text-white/70 hover:text-accent transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Partnerships
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-white mb-4">Contact<span aria-hidden="true" className="mt-2 block h-0.5 w-10 bg-accent" /></h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-white/70 text-sm">
                <Phone size={16} className="text-accent" />
                <a
                  href="tel:7737278262"
                  className="rounded-sm hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  (773) 727-8262
                </a>
              </li>
              <li className="flex items-center space-x-3 text-white/70 text-sm">
                <Mail size={16} className="text-accent" />
                <a
                  href="mailto:media@ciarajevans.com"
                  className="rounded-sm hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  media@ciarajevans.com
                </a>
              </li>
              <li className="flex items-center space-x-3 text-white/70 text-sm">
                <Globe size={16} className="text-accent" />
                <a
                  href="https://www.ciarajevans.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  www.ciarajevans.com
                </a>
              </li>
            </ul>
            <div className="flex items-center space-x-4 mt-6">
              <a
                href="https://instagram.com/ciaraj.media"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm text-white/70 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com/in/ciarajevans"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm text-white/70 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-white/50 flex flex-col md:flex-row items-center justify-center gap-3">
          <p>{`© ${currentYear} The CJE Experience. All rights reserved.`}</p>
          <Link
            href="/privacy"
            className="rounded-sm text-white/70 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Privacy Policy
          </Link>
          <span className="text-white/30">•</span>
          <Link
            href="/terms"
            className="rounded-sm text-white/70 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  )
}

