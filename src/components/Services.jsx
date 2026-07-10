const services = [
  {
    tag: 'REC',
    title: 'Recording sessions',
    desc: 'Full live-room tracking for vocals, bands, and instruments, with an engineer on the desk for the whole session.',
  },
  {
    tag: 'MIX',
    title: 'Mixing & mastering',
    desc: 'Bring in your rough tracks or stems. We balance, tune, and polish until it translates on every speaker.',
  },
  {
    tag: 'POD',
    title: 'Podcast & voiceover',
    desc: 'Treated room and multi-mic setup for interviews, voiceover, and podcast recording, edited and delivered clean.',
  },
]

export default function Services() {
  return (
    <section id="services" className="border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <h2 className="font-display font-semibold uppercase text-4xl md:text-5xl text-ink">
            What we run
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            3 rooms &middot; 1 desk
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-line border border-line rounded-sm overflow-hidden">
          {services.map((s) => (
            <div key={s.tag} className="bg-surface p-8 flex flex-col gap-4">
              <span className="font-mono text-xs tracking-widest text-rust border border-rust/40 w-fit px-2 py-1 rounded-sm">
                {s.tag}
              </span>
              <h3 className="font-display font-semibold uppercase text-2xl text-ink">
                {s.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
