'use client'

import { useEffect, useRef, useState } from 'react'

export default function WorkshopVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const applyPreference = () => {
      setReducedMotion(query.matches)
      const video = videoRef.current
      if (!video) return
      if (query.matches) {
        video.pause()
      } else {
        video.play().catch(() => {})
      }
    }
    applyPreference()
    query.addEventListener('change', applyPreference)
    return () => query.removeEventListener('change', applyPreference)
  }, [])

  return (
    <figure>
      <h3 className="font-display text-3xl uppercase tracking-wide text-[#111111]">
        See Ciara J. in action
      </h3>
      <video
        ref={videoRef}
        className="mt-6 aspect-[9/16] w-full bg-[#111111] object-cover"
        src="/videos/ciara-workshop-in-action.mp4"
        poster="/images/dec31/speaking-workshop-poster.jpg"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        controls={reducedMotion}
        preload="metadata"
        aria-label="Ciara J. leading a hands-on marketing workshop"
      />
      <figcaption className="mt-4 text-sm leading-relaxed text-[#111111]/70">
        Ciara J. leading Beyond the Listing, a hands-on marketing workshop for real estate
        professionals.
      </figcaption>
    </figure>
  )
}
