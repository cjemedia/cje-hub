'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Calendar, MapPin } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { format } from 'date-fns'

interface UpcomingEvent {
  id: string
  title: string
  slug?: string | null
  date: string
  location?: string | null
  description?: string | null
}

export default function UpcomingExperiences() {
  const [events, setEvents] = useState<UpcomingEvent[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const supabase = createClient()
        const { data } = await supabase
          .from('events')
          .select('id, title, slug, date, location, description')
          .eq('status', 'approved')
          .gte('date', new Date().toISOString())
          .order('date', { ascending: true })
          .limit(3)
        if (data) setEvents(data as UpcomingEvent[])
      } catch {
        // Section renders its empty state; the events page remains the source of truth.
      } finally {
        setLoaded(true)
      }
    }
    load()
  }, [])

  return (
    <section className="bg-[#111111] py-20 sm:py-28">
      <div className="section-max-width px-6">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#81D8D0]">
          CJE Experiences · CTRL. ALT. CREATE.
        </p>
        <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-white">
          Upcoming Experiences
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/70">
          Don&rsquo;t just host an event. Give them an experience.
        </p>

        {loaded && events.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {events.map((event) => (
              <article key={event.id} className="border border-white/15 p-6">
                <p className="flex items-center gap-2 text-sm text-[#81D8D0]">
                  <Calendar size={16} aria-hidden />
                  {format(new Date(event.date), 'MMMM d, yyyy')}
                </p>
                <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-white">
                  {event.title}
                </h3>
                {event.location ? (
                  <p className="mt-2 flex items-center gap-2 text-sm text-white/60">
                    <MapPin size={14} aria-hidden /> {event.location}
                  </p>
                ) : null}
                {event.description ? (
                  <p className="mt-3 line-clamp-3 text-base text-white/70">{event.description}</p>
                ) : null}
                <Link
                  href={event.slug ? `/events/${event.slug}` : '/events'}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white underline decoration-[#81D8D0] decoration-2 underline-offset-4"
                >
                  Register <ArrowRight size={16} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-white/15 p-8">
            <p className="text-lg text-white/80">
              New experiences are being curated. Join the list and be first in the room.
            </p>
            <Link
              href="/experiences"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white underline decoration-[#81D8D0] decoration-2 underline-offset-4"
            >
              Explore CJE Experiences <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
