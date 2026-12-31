import { useEffect, useRef, useState } from 'react'

const SLIDES = [
  {
    src: 'https://picsum.photos/seed/photog-1/1920/1080',
    alt: 'Hangulatos portré egy nőről aranyfényben',
  },
  {
    src: 'https://picsum.photos/seed/photog-2/1920/1080',
    alt: 'Ködbe burkolózó hegyek napkeltekor',
  },
  {
    src: 'https://picsum.photos/seed/photog-3/1920/1080',
    alt: 'Utcai fotó egy éjszakai kereszteződésről',
  },
  {
    src: 'https://picsum.photos/seed/photog-4/1920/1080',
    alt: 'Editoriál divatfotó dramatikus stúdiófénnyel',
  },
  {
    src: 'https://picsum.photos/seed/photog-5/1920/1080',
    alt: 'Makrófotó vízcseppekről egy levélen',
  },
]

const GESTURE_DEBOUNCE = 220

export default function Hero({ onProgressChange }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const lockedRef = useRef(true)
  const indexRef = useRef(0)
  const debounceRef = useRef(false)
  const touchStartYRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    indexRef.current = activeIndex
    onProgressChange?.(activeIndex, SLIDES.length)
  }, [activeIndex, onProgressChange])

  useEffect(() => {
    const root = document.documentElement

    const setLocked = (value) => {
      lockedRef.current = value
      root.classList.toggle('overflow-hidden', value)
    }

    setLocked(true)

    const step = (direction) => {
      if (debounceRef.current) return
      const current = indexRef.current
      const next = current + direction

      if (next < 0) {
        return
      }

      if (next > SLIDES.length - 1) {
        setLocked(false)
        return
      }

      debounceRef.current = true
      indexRef.current = next
      setActiveIndex(next)
      window.setTimeout(() => {
        debounceRef.current = false
      }, GESTURE_DEBOUNCE)
    }

    const handleWheel = (event) => {
      if (lockedRef.current) {
        event.preventDefault()
        step(event.deltaY > 0 ? 1 : -1)
        return
      }

      if (event.deltaY < 0 && window.scrollY <= 0 && indexRef.current === SLIDES.length - 1) {
        setLocked(true)
      }
    }

    const handleTouchStart = (event) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null
    }

    const handleTouchMove = (event) => {
      if (touchStartYRef.current === null) return
      const currentY = event.touches[0]?.clientY ?? touchStartYRef.current
      const deltaY = touchStartYRef.current - currentY

      if (lockedRef.current) {
        if (Math.abs(deltaY) < 24) return
        event.preventDefault()
        step(deltaY > 0 ? 1 : -1)
        touchStartYRef.current = currentY
        return
      }

      if (deltaY < -24 && window.scrollY <= 0 && indexRef.current === SLIDES.length - 1) {
        setLocked(true)
        touchStartYRef.current = currentY
      }
    }

    const handleScroll = () => {
      if (window.scrollY <= 0 && indexRef.current === SLIDES.length - 1 && !lockedRef.current) {
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('scroll', handleScroll)
      setLocked(false)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Kiemelt munkák bemutatója"
      className="fixed inset-0 z-0 h-screen w-full overflow-hidden"
    >
      {SLIDES.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 h-full w-full object-cover ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-sm uppercase tracking-[0.4em] text-white/70">
          Fotós portfolió oldal
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
          Lesták Szimonetta
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/80 sm:text-lg">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit.
        </p>
        <span className="sr-only" aria-live="polite">
          {activeIndex + 1}. kép, összesen {SLIDES.length}
        </span>
      </div>

      <div className="absolute bottom-8 right-8 z-10 hidden items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/60 sm:flex">
        <span>Görgess</span>
        <svg className="h-4 w-4 animate-bounce" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 5v14m0 0l-6-6m6 6l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}

export { SLIDES }
