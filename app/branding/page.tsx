'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ImpactMetric from '@/components/revamp/ImpactMetric'
import { ArrowRight, Globe, Megaphone, Sparkles, Target } from 'lucide-react'
import Link from 'next/link'

export default function BrandingPage() {
  const services = [
    {
      icon: Megaphone,
      title: 'Lead Generation Campaigns',
      description: 'Social ad campaigns built to generate leads, not just likes. Targeted strategy, creative, and optimization that turn attention into inquiries.',
    },
    {
      icon: Sparkles,
      title: 'Creative Direction',
      description: 'Content shoot direction. Visual strategy. Campaign concepts.',
    },
    {
      icon: Globe,
      title: 'Custom Websites',
      description: 'Premium custom websites designed around your brand, built to turn visitors into inquiries. Now booking a select number of projects.',
    },
    {
      icon: Target,
      title: 'Brand Identity Consulting',
      description: 'Brand strategy sessions. Visual direction guidance. Clarity on positioning & messaging.',
    },
  ]

  const processSteps = [
    { number: '1', title: 'Consultation', description: 'We learn about your project' },
    { number: '2', title: 'Assets & Deposit', description: 'You provide content, we begin' },
    { number: '3', title: 'Design & Build', description: 'Mockups, draft, revisions' },
    { number: '4', title: 'Launch', description: 'Final payment, go live' },
  ]

  return (
    <main className="min-h-screen bg-[#111111] font-body overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-[#111111] pt-32 pb-16">
        <div className="section-max-width text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#81D8D0] uppercase tracking-[0.3em] text-sm mb-6">
              BRANDING & WEB
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-wide text-white mb-6">
              CJE Media
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
              Websites, branding, and social ads built for your vision
            </p>
            <div className="flex justify-center">
              <Link href="/booking?inquiry=true" className="inline-flex items-center justify-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90">
                Contact Us <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section-padding bg-[#1a1a1a]">
        <div className="section-max-width px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-white mb-4">
              Our Services
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Comprehensive branding and web solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-[#111111] p-8 transition-all duration-300 border border-white/10 hover:border-[#81D8D0]/60"
              >
                <div className="w-16 h-16 bg-[#81D8D0]/20 flex items-center justify-center mb-6 group-hover:bg-[#81D8D0]/30 transition-colors">
                  <service.icon size={32} className="text-[#81D8D0]" />
                </div>
                <h3 className="font-display text-2xl uppercase tracking-wide text-white mb-4">{service.title}</h3>
                <p className="text-white/80 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="mt-8 border border-[#81D8D0]/40 bg-[#81D8D0]/10 px-8 py-6 text-center"
          >
            <p className="font-display text-xl sm:text-2xl uppercase tracking-wide text-white">
              Marketing Professional Development Training for teams
            </p>
          </motion.div>
        </div>
      </section>

      {/* FEATURED WORK SECTION */}
      <section className="section-padding bg-[#111111]">
        <div className="section-max-width px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-white mb-4">
              Featured Work
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-4xl bg-[#F5F0E8] p-8 sm:p-12"
          >
            <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-[#81D8D0] sm:h-40 sm:w-40">
                <Image
                  src="/images/dec31/partners/southern-belle-beach-venue.png"
                  alt="Southern Belle Beach Venue logo"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-3xl uppercase tracking-wide text-[#111111]">
                  Southern Belle Beach Venue
                </h3>
                <p className="mt-2 text-sm font-medium text-[#111111]/80">
                  Website Designer & Developer
                </p>
                <div className="mt-6 flex justify-center sm:justify-start">
                  <ImpactMetric
                    metric={{
                      value: '3',
                      label: 'Tour bookings within one week of website launch',
                    }}
                    tone="dark"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-12 text-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:border-[#81D8D0] hover:text-[#81D8D0]"
            >
              Explore Selected Work <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="section-padding bg-[#1a1a1a]">
        <div className="section-max-width px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-white mb-4">
              Our Process
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Simple steps from concept to launch
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-[#81D8D0]/20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <span className="text-[#81D8D0] text-2xl font-bold">{step.number}</span>
                </div>
                <h3 className="font-display text-2xl uppercase tracking-wide text-white mb-3">{step.title}</h3>
                <p className="text-white/80 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section-padding bg-[#111111]">
        <div className="section-max-width px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-white mb-6">
              Ready to build your brand?
            </h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Let&apos;s discuss your vision and create something extraordinary together.
            </p>
            <Link
              href="/booking?type=website&inquiry=true"
              className="inline-flex items-center gap-2 bg-[#81D8D0] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#111111] transition-opacity hover:opacity-90"
            >
              Book a Consultation <ArrowRight size={16} aria-hidden />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
