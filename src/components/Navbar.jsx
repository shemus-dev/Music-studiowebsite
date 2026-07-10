import { useState } from 'react'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#booking', label: 'Book a session' },
  { href: '#archive', label: 'Archive' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-base/90 backdrop-blur border-b border-line">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-display text-2xl tracking-wide text-ink">
          TAPE<span className="text-amber">HOUSE</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest text-muted hover:text-amber transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#booking"
            className="font-mono text-xs uppercase tracking-widest bg-amber text-base px-4 py-2 rounded-sm hover:bg-ink transition-colors"
          >
            Book now
          </a>
        </div>

        <button
          className="md:hidden text-ink"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line bg-base px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm uppercase tracking-widest text-muted hover:text-amber transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
