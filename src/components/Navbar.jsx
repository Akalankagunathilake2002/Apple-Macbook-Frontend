import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const navLinks = [
  'Store',
  'Mac',
  'iPad',
  'iPhone',
  'Watch',
  'Vision',
  'AirPods',
  'TV & Home',
  'Entertainment',
  'Accessories',
  'Support',
]

export default function Navbar() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )

    const handleScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-2xl border-b border-white/10'
          : 'bg-black/60 backdrop-blur-2xl'
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-[44px] px-4 md:px-6 flex items-center justify-between gap-4">
        <a
          href="#"
          className="text-white/90 hover:text-white transition-colors flex-shrink-0"
          aria-label="Apple"
        >
          <svg width="14" height="17" viewBox="0 0 814 1000" fill="currentColor">
            <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.4 0 663 0 541.8c0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
          </svg>
        </a>

        <div className="hidden xl:flex items-center justify-center flex-1">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-white/75 hover:text-white text-[12px] px-4 h-[44px] flex items-center transition-colors whitespace-nowrap"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5 flex-shrink-0">
          <a href="#" className="text-white/80 hover:text-white transition-colors" aria-label="Search">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path
                d="M14.298 13.202l-3.87-3.87a6.46 6.46 0 10-1.073 1.073l3.87 3.87a.758.758 0 001.073-1.073zM6.5 11.5a5 5 0 110-10 5 5 0 010 10z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a href="#" className="text-white/80 hover:text-white transition-colors" aria-label="Bag">
            <svg width="14" height="15" viewBox="0 0 14 15" fill="none">
              <path
                d="M13.0288 11.2929L12.025 2.7929C11.9542 2.0527 11.3352 1.5 10.5915 1.5H9.5C9.5.7 8.7 0 7 0S4.5.7 4.5 1.5H3.40851C2.6648 1.5 2.04582 2.0527 1.97491 2.7929L.9712 11.2929C.9127 11.9225 1.40415 12.5 2.03692 12.5H11.9631C12.5958 12.5 13.0873 11.9225 13.0288 11.2929ZM7 1C7.7 1 8.5 1.6 8.5 2.5H5.5C5.5 1.6 6.3 1 7 1Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <button className="xl:hidden text-white/80 hover:text-white text-sm">
            Menu
          </button>
        </div>
      </div>
    </nav>
  )
}