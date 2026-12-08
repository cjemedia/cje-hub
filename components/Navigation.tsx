'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type NavItem = {
  href: string
  label: string
  external?: boolean
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems: NavItem[] = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/branding', label: 'CJE Media' },
    { href: '/experiences', label: 'CJE Experiences' },
    { href: '/speaking', label: 'Speaking' },
    { href: 'https://lab.ciarajevans.com', label: 'The Branding Lab', external: true },
    { href: '/partnerships', label: 'Partnerships' },
  ]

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
          <Link href="/" className="group" aria-label="The CJE Experience - Home">
            <Image
              src="/images/cje-logo.png"
              alt="The CJE Experience"
              width={500}
              height={500}
              priority
              quality={85}
              className="h-32 md:h-40 w-auto max-w-[400px] md:max-w-[500px] transition-opacity group-hover:opacity-80 brightness-0 invert"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="text-sm text-white/80 hover:text-white font-medium transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <Link
              href="/hub/dashboard"
              className="border border-white/20 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:border-white/40 hover:bg-white/5 transition-all h-[44px] min-h-[44px] min-w-[140px] flex items-center justify-center whitespace-nowrap box-border"
            >
              Client Portal
            </Link>
            <Link
              href="/booking?inquiry=true"
              className="bg-accent text-dark px-6 py-2.5 rounded-lg text-sm font-semibold shadow-lg hover:opacity-90 transition-all h-[44px] min-h-[44px] min-w-[140px] flex items-center justify-center whitespace-nowrap box-border"
            >
              Let&rsquo;s Work Together
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-accent transition-colors"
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
            className="md:hidden bg-dark-light border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setIsOpen(false)}
                  className="block text-white/80 hover:text-white font-medium transition-colors py-2"
                >
                  {item.label}
                </Link>
              ))}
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

