'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type NavItem = {
  href: string
  label: string
  external?: boolean
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const servicesButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const primaryItems: NavItem[] = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
  ]

  const serviceItems: NavItem[] = [
    { href: '/branding', label: 'CJE Media' },
    { href: '/experiences', label: 'CJE Experiences' },
    { href: '/speaking', label: 'Speaking' },
  ]

  const secondaryItems: NavItem[] = [
    { href: '/branding-lab', label: 'The Branding Lab' },
    { href: '/partnerships', label: 'Partnerships' },
  ]

  const focusClass =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black'
  const desktopLinkClass = `text-[13px] 2xl:text-sm text-white/80 hover:text-accent font-body font-medium transition-colors relative group whitespace-nowrap rounded-sm ${focusClass}`

  const renderDesktopLink = (item: NavItem) => (
    <Link
      key={item.href}
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      className={desktopLinkClass}
    >
      {item.label}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
    </Link>
  )

  const renderMobileLink = (item: NavItem, indented = false) => (
    <Link
      key={item.href}
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      onClick={() => setIsOpen(false)}
      className={`block text-white/80 hover:text-accent font-body font-medium transition-colors py-2 rounded-sm ${focusClass} ${
        indented ? 'pl-4' : ''
      }`}
    >
      {item.label}
    </Link>
  )

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 font-body transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-sm shadow-sm border-b border-white/10'
          : 'bg-black'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 md:h-28">
          <Link
            href="/"
            className={`group relative block h-24 w-[190px] shrink-0 overflow-hidden rounded-sm md:h-28 md:w-[230px] ${focusClass}`}
            aria-label="The CJE Experience - Home"
          >
            <Image
              src="/images/cje-logo.png"
              alt="The CJE Experience"
              width={500}
              height={500}
              priority
              quality={85}
              className="absolute left-1/2 top-1/2 h-36 w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain transition-opacity group-hover:opacity-80 brightness-0 invert md:h-44"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-4 2xl:gap-6 shrink-0">
            {primaryItems.map(renderDesktopLink)}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setServicesOpen(false)
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setServicesOpen(false)
                  servicesButtonRef.current?.focus()
                }
              }}
            >
              <button
                ref={servicesButtonRef}
                type="button"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((open) => !open)}
                className={`${desktopLinkClass} inline-flex items-center gap-1`}
              >
                Explore Our Services
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full pt-3">
                  <div id="services-menu" className="min-w-[220px] rounded-lg border border-white/10 bg-black/95 py-2 shadow-lg backdrop-blur-sm">
                    {serviceItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className={`block whitespace-nowrap px-4 py-2.5 text-[13px] 2xl:text-sm font-body font-medium text-white/80 transition-colors hover:bg-accent/10 hover:text-accent ${focusClass}`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {secondaryItems.map(renderDesktopLink)}
            <Link
              href="/hub/dashboard"
              className={`border border-white/20 text-white px-4 2xl:px-6 py-2.5 rounded-lg text-[13px] 2xl:text-sm font-body font-semibold hover:border-accent hover:text-accent hover:bg-accent/10 transition-all h-[44px] min-h-[44px] flex items-center justify-center whitespace-nowrap box-border ${focusClass}`}
            >
              Client Portal
            </Link>
            <Link
              href="/booking?inquiry=true"
              className={`bg-accent text-black px-4 2xl:px-6 py-2.5 rounded-lg text-[13px] 2xl:text-sm font-body font-semibold shadow-lg hover:bg-primary-tiffany-dark transition-all h-[44px] min-h-[44px] flex items-center justify-center whitespace-nowrap box-border ${focusClass}`}
            >
              Let&rsquo;s Work Together
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`xl:hidden rounded-sm p-2 text-white hover:text-accent transition-colors ${focusClass}`}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-black border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {primaryItems.map((item) => renderMobileLink(item))}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((open) => !open)}
                  className={`flex w-full items-center justify-between rounded-sm py-2 font-body font-medium text-white/80 transition-colors hover:text-accent ${focusClass}`}
                >
                  Explore Our Services
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div>{serviceItems.map((item) => renderMobileLink(item, true))}</div>
                )}
              </div>
              {secondaryItems.map((item) => renderMobileLink(item))}
              <Link
                href="/hub/dashboard"
                onClick={() => setIsOpen(false)}
                className={`block border border-white/20 text-white px-4 py-2.5 rounded-lg text-sm font-body font-semibold text-center mt-4 hover:border-accent hover:text-accent hover:bg-accent/10 transition-all ${focusClass}`}
              >
                Client Portal
              </Link>
              <Link
                href="/booking?inquiry=true"
                onClick={() => setIsOpen(false)}
                className={`block bg-accent text-black px-4 py-2.5 rounded-lg text-sm font-body font-semibold text-center mt-4 hover:bg-primary-tiffany-dark transition-colors ${focusClass}`}
              >
                Let&rsquo;s Work Together
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
