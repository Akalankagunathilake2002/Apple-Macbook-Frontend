import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const chips = [
  {
    name: 'M5',
    tagline: 'Powerful performance for everyday pro work.',
    cpu: '10-core CPU',
    gpu: '14-core GPU',
    neural: '38-core Neural Engine',
    memory: 'Up to 32GB unified memory',
    badge: 'New',
    price: '$1,699',
    gradient: 'from-[#101827] via-[#101d34] to-[#0a1020]',
  },
  {
    name: 'M5 Pro',
    tagline: 'More cores. More speed. More room to create.',
    cpu: '14-core CPU',
    gpu: '24-core GPU',
    neural: '38-core Neural Engine',
    memory: 'Up to 64GB unified memory',
    badge: 'New',
    price: '$1,999',
    gradient: 'from-[#0b1424] via-[#0f1f39] to-[#091321]',
  },
  {
    name: 'M5 Max',
    tagline: 'Extreme performance for the most demanding workflows.',
    cpu: '16-core CPU',
    gpu: '40-core GPU',
    neural: '38-core Neural Engine',
    memory: 'Up to 128GB unified memory',
    badge: 'New',
    price: '$2,499',
    gradient: 'from-[#08111d] via-[#10233f] to-[#08111d]',
  },
]

export default function Chips() {
  const titleRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 82%',
        },
      }
    )

    const cards = cardsRef.current.querySelectorAll('.chip-card')

    gsap.fromTo(
      cards,
      { opacity: 0, y: 30, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 82%',
        },
      }
    )
  }, [])

  return (
    <section className="bg-[#050505] px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto">
        <div ref={titleRef} className="text-center mb-14 md:mb-20">
          <p className="text-[#7ca4d4] text-[14px] md:text-[15px] font-semibold uppercase tracking-[0.25em] mb-4">
            Apple Silicon
          </p>
          <h2 className="text-white text-[38px] md:text-[68px] font-semibold leading-[1.02] tracking-[-0.04em]">
            Three chips.
            <br />
            One family.
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {chips.map((chip) => (
            <article
              key={chip.name}
              className={`chip-card bg-gradient-to-b ${chip.gradient} rounded-[30px] p-8 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col min-h-[420px]`}
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-[#7ca4d4] text-[11px] font-semibold uppercase tracking-[0.22em] block mb-2">
                    Apple Silicon
                  </span>
                  <h3 className="text-white text-[40px] md:text-[44px] font-semibold leading-none tracking-[-0.04em]">
                    {chip.name}
                  </h3>
                </div>

                <span className="bg-[#7ca4d4]/15 text-[#8bb6eb] text-[11px] font-semibold px-3 py-1 rounded-full border border-[#7ca4d4]/20">
                  {chip.badge}
                </span>
              </div>

              <p className="text-white/65 text-[15px] leading-relaxed mb-8">
                {chip.tagline}
              </p>

              <div className="space-y-3 border-t border-white/10 pt-6 mt-auto">
                {[chip.cpu, chip.gpu, chip.neural, chip.memory].map((spec) => (
                  <div key={spec} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7ca4d4] flex-shrink-0" />
                    <span className="text-white/72 text-[13px]">{spec}</span>
                  </div>
                ))}
              </div>

              <button className="mt-8 bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium py-3 rounded-full transition-colors duration-200">
                Buy from {chip.price}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}