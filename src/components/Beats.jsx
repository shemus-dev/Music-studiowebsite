import { useState, useMemo } from 'react'

// Placeholder data -- once the backend exists, replace this array with a
// fetch() call to your API (e.g. GET /api/beats) and map real results here.
const placeholderTracks = [
  { title: 'Untitled Session 01', bpm: '—', key: '—', genre: 'Afrobeat' },
  { title: 'Untitled Session 02', bpm: '—', key: '—', genre: 'Hip-Hop' },
  { title: 'Untitled Session 03', bpm: '—', key: '—', genre: 'R&B' },
  { title: 'Untitled Session 04', bpm: '—', key: '—', genre: 'Amapiano' },
]

export default function Beats() {
  const [query, setQuery] = useState('')

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return placeholderTracks
    return placeholderTracks.filter(
      (track) =>
        track.title.toLowerCase().includes(q) ||
        track.genre.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <section id="archive" className="border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-rust">Archive</span>
            <h2 className="font-display font-semibold uppercase text-4xl md:text-5xl text-ink mt-3">
              Beats & downloads
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted max-w-xs text-right">
            Locked -- opens once the backend ships
          </p>
        </div>

        {/* Search bar */}
        <div className="mb-10 relative max-w-md">
          <SearchIcon />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or genre..."
            className="w-full bg-surface border border-line rounded-sm pl-10 pr-4 py-3 text-ink placeholder:text-muted/70 text-sm focus:outline-none focus:border-amber transition-colors"
          />
          
        </div>

        {filteredTracks.length === 0 ? (
          <p className="text-muted text-sm">No beats match "{query}" yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredTracks.map((track) => (
              <div
                key={track.title}
                className="relative bg-surface border border-line rounded-sm p-6 flex flex-col gap-6 opacity-60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">
                    {track.bpm} bpm &middot; {track.key}
                  </span>
                  <LockIcon />
                </div>
                <h3 className="font-display font-semibold uppercase text-lg text-ink leading-tight">
                  {track.title}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.65rem] uppercase tracking-widest text-amber/80">
                    {track.genre}
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">
                    Locked
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-muted text-sm mt-8 max-w-xl">
          This is where finished beats and reference mixes will live for
          download once the studio backend is connected. Want early access
          when it launches? Mention it in your booking message.
        </p>
      </div>
    </section>
  )
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-muted">
      <rect x="5" y="11" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}