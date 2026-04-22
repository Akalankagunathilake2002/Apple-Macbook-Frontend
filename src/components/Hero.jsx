import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import MacbookModel from './MacbookModel'

export default function Hero() {
  const tagRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })

    tl.fromTo(
      tagRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.2'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
        '-=0.35'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.35'
      )
  }, [])

  return (
    <section className="min-h-screen bg-black text-white pt-[44px] overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 pt-16 md:pt-20">
        <div className="text-center">
          <p
            ref={tagRef}
            className="text-[18px] md:text-[22px] text-white/80 mb-3"
          >
            MacBook Pro
          </p>

          <h1
            ref={titleRef}
            className="text-center text-5xl md:text-7xl lg:text-[92px] font-semibold tracking-tight leading-none"
          >
            Fast runs in the family.
          </h1>

          <p
            ref={subtitleRef}
            className="text-center text-lg md:text-[28px] text-white/70 mt-5"
          >
            Now with M5, M5 Pro, and M5 Max.
          </p>

          <div
            ref={ctaRef}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <button className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-6 py-3 rounded-full text-[17px] font-medium transition-colors">
              Buy
            </button>

            <a
              href="#"
              className="text-[#2997ff] hover:text-[#58b2ff] text-[17px] font-medium"
            >
              Learn more &gt;
            </a>
          </div>
        </div>

        <div className="mt-4 md:mt-0">
          <MacbookModel />
        </div>
      </div>
    </section>
  )
}