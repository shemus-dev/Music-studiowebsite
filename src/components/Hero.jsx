export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-rust animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Booking sessions weekly &middot; Nairobi
          </span>
        </div>

        <h1 className="font-display font-semibold uppercase text-ink leading-[0.95] text-6xl sm:text-7xl md:text-8xl max-w-4xl">
          Record it warm.
          <br />
          Mix it <span className="text-amber">right.</span>
        </h1>

        <p className="mt-8 max-w-xl text-muted text-lg font-body">
          Tapehouse is a live-room studio built for vocalists, bands, and producers
          who want a sound with weight. Bring your session in, or send us a beat
          to finish.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="#booking"
            className="font-mono text-sm uppercase tracking-widest bg-amber text-base px-6 py-3.5 rounded-sm hover:bg-ink transition-colors"
          >
            Book a session
          </a>
          <a
            href="#services"
            className="font-mono text-sm uppercase tracking-widest text-ink border border-line px-6 py-3.5 rounded-sm hover:border-amber hover:text-amber transition-colors"
          >
            See services
          </a>

          {/* Signature element: an idle level-meter, standing in for "the room is live" */}
          <div className="level-meter ml-2" aria-hidden="true">
            <span /><span /><span /><span /><span /><span /><span />
          </div>
        </div>
      </div>
    </section>
  )
}
