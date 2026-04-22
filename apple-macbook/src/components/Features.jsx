import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    tag: 'Performance',
    title: 'Phenomenal speed. Exceptional efficiency.',
    desc: 'M5, M5 Pro, and M5 Max take MacBook Pro to a new level of performance for demanding apps, creative workflows, and everyday use.',
    color: '#7ca4d4',
  },
  {
    tag: 'Display',
    title: 'Liquid Retina XDR display.',
    desc: 'Extreme dynamic range, remarkable contrast, and brilliant color make everything from editing to entertainment feel premium.',
    color: '#8bb6eb',
  },
  {
    tag: 'Battery',
    title: 'Up to 24 hours of battery life.',
    desc: 'Work, stream, create, and stay productive all day with battery life built for serious performance on the go.',
    color: '#92c2e2',
  },
  {
    tag: 'Camera',
    title: '12MP Center Stage camera.',
    desc: 'Stay sharp and centered on video calls with a better camera experience designed for work, study, and connection.',
    color: '#9ac7e7',
  },
]

export default function Features() {
  const containerRef = useRef(null)

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll('.feature-card')

    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        }
      )
    })
  }, [])

  return (
    <section ref={containerRef} className="bg-black px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-14 md:mb-20">
          <p className="text-[#7ca4d4] text-[14px] md:text-[15px] font-semibold uppercase tracking-[0.25em] mb-4">
            Built for Pro
          </p>
          <h2 className="text-white text-[36px] md:text-[64px] font-semibold leading-[1.02] tracking-[-0.03em]">
            Power in every detail.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f) => (
            <article
              key={f.tag}
              className="feature-card rounded-[28px] p-8 md:p-10 bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <span
                className="text-[12px] font-semibold uppercase tracking-[0.22em] mb-5 block"
                style={{ color: f.color }}
              >
                {f.tag}
              </span>

              <h3 className="text-white text-[28px] md:text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] mb-4">
                {f.title}
              </h3>

              <p className="text-white/60 text-[15px] md:text-[17px] leading-relaxed">
                {f.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}