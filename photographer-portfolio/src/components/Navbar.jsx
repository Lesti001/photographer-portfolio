import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#home', label: 'Kezdőlap' },
  { href: '#work', label: 'Munkáim' },
  { href: '#about', label: 'Rólam' },
  { href: '#contact', label: 'Kapcsolat' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className={`mx-4 mt-4 flex items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-300 sm:mx-8 ${
          scrolled
            ? 'border-white/10 bg-zinc-900/60 shadow-lg shadow-black/20 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight text-white cursor-pointer"
        >
          Lesták Szimonetta
        </a>

        <ul className="hidden items-center gap-8 sm:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/85 transition-colors duration-200 hover:text-white cursor-pointer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-white/30 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-white hover:text-zinc-900 cursor-pointer sm:inline-block"
        >
          Lépjünk kapcsolatba
        </a>

        <button
          type="button"
          aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 cursor-pointer sm:hidden"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-zinc-900/80 p-4 shadow-lg shadow-black/20 backdrop-blur-xl sm:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-white/90 transition-colors duration-200 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
