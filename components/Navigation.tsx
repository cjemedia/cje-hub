'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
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
    { href: 'https://lab.ciarajevans.com', label: 'The Branding Lab', external: true },
    { href: '/partnerships', label: 'Partnerships' },
  ]

  const desktopLinkClass =
    'text-[13px] 2xl:text-sm text-white/80 hover:text-white font-medium transition-colors relative group whitespace-nowrap'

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
      className={`block text-white/80 hover:text-white font-medium transition-colors py-2 ${
        indented ? 'pl-4' : ''
      }`}
    >
      {item.label}
    </Link>
  )

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark/95 backdrop-blur-sm shadow-sm border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 md:h-28">
          <Link href="/" className="group shrink-0" aria-label="The CJE Experience - Home">
            <Image
              src="/images/cje-logo.png"
              alt="The CJE Experience"
              width={500}
              height={500}
              priority
              quality={85}
              className="h-24 md:h-32 xl:h-36 w-auto max-w-[220px] md:max-w-[260px] xl:max-w-[300px] transition-opacity group-hover:opacity-80 brightness-0 invert"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-4 2xl:gap-6 shrink-0">
            {primaryItems.map(renderDesktopLink)}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((open) => !open)}
                onFocus={() => setServicesOpen(true)}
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
                  <div className="min-w-[220px] rounded-lg border border-white/10 bg-dark/95 py-2 shadow-lg backdrop-blur-sm">
                    {serviceItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="block whitespace-nowrap px-4 py-2.5 text-[13px] 2xl:text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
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
              className="border border-white/20 text-white px-4 2xl:px-6 py-2.5 rounded-lg text-[13px] 2xl:text-sm font-semibold hover:border-white/40 hover:bg-white/5 transition-all h-[44px] min-h-[44px] flex items-center justify-center whitespace-nowrap box-border"
            >
              Client Portal
            </Link>
            <Link
              href="/booking?inquiry=true"
              className="bg-accent text-dark px-4 2xl:px-6 py-2.5 rounded-lg text-[13px] 2xl:text-sm font-semibold shadow-lg hover:opacity-90 transition-all h-[44px] min-h-[44px] flex items-center justify-center whitespace-nowrap box-border"
            >
              Let&rsquo;s Work Together
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden text-white hover:text-accent transition-colors"
            aria-label="Toggle menu"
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
            className="xl:hidden bg-dark-light border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {primaryItems.map((item) => renderMobileLink(item))}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((open) => !open)}
                  className="flex w-full items-center justify-between py-2 font-medium text-white/80 transition-colors hover:text-white"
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
                className="block border border-white/20 text-white px-4 py-2.5 rounded-lg text-sm font-semibold text-center mt-4 hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Client Portal
              </Link>
              <Link
                href="/booking?inquiry=true"
                onClick={() => setIsOpen(false)}
                className="block bg-accent text-dark px-4 py-2.5 rounded-lg text-sm font-semibold text-center mt-4"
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
