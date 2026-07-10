export default function Footer() {
  return (
    <footer id="contact" className="max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
      <div>
        <span className="font-display text-2xl tracking-wide text-ink">
          TAPE<span className="text-amber">HOUSE</span>
        </span>
        <p className="text-muted text-sm mt-3 max-w-xs">
          Recording, mixing, and mastering out of a live room built for warmth.
        </p>
      </div>

      <div className="flex flex-col gap-1 font-mono text-xs uppercase tracking-widest text-muted">
        <a href="mailto:bookings@tapehouse.studio" className="hover:text-amber transition-colors">
          bookings@tapehouse.studio
        </a>
        <span>Nairobi, Kenya</span>
        <span className="text-muted/60">&copy; {new Date().getFullYear()} Tapehouse Studio</span>
      </div>
    </footer>
  )
}
