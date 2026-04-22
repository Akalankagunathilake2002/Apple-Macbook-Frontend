import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Hero() {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )

    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
    )
  }, [])

  return (
    <section className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 pt-[44px]">
      <p className="text-lg text-white/80 mb-4">MacBook Pro</p>
      <h1
        ref={titleRef}
        className="text-5xl md:text-7xl font-semibold text-center tracking-tight"
      >
        Fast runs in the family.
      </h1>
      <p
        ref={subtitleRef}
        className="text-lg md:text-2xl text-white/70 mt-6 text-center"
      >
        Now with M5, M5 Pro, and M5 Max.
      </p>
    </section>
  )
}