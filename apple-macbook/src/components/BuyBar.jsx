import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function BuyBar() {
  const barRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      barRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: 'power3.out' }
    )
  }, [])

  return (
    <div
      ref={barRef}
      className="absolute bottom-6 md:bottom-10 right-1/2 translate-x-1/2 md:right-8 md:translate-x-0 flex items-center gap-4 bg-[rgba(20,20,20,0.78)] backdrop-blur-2xl rounded-full px-4 md:px-6 py-3 border border-white/10 shadow-2xl"
    >
      <div className="text-right">
        <p className="text-white text-[13px] font-medium leading-tight">From $1699</p>
        <p className="text-white/55 text-[11px] leading-tight">or $141.58/mo. for 12 mo.‡</p>
      </div>

      <button className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-[13px] font-medium px-5 py-2 rounded-full transition-colors duration-200">
        Buy
      </button>
    </div>
  )
}