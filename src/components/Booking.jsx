import { useState } from 'react'
import emailjs from '@emailjs/browser'

/**
 * ---- EmailJS setup (do this once) ----
 * 1. Create a free account at https://www.emailjs.com
 * 2. Add an "Email Service" (e.g. connect your Gmail) -> copy the Service ID
 * 3. Create an "Email Template" -> copy the Template ID
 *    Use these variable names in your template so they match the form below:
 *    {{from_name}} {{from_email}} {{session_type}} {{preferred_date}}
 *    {{preferred_time}} {{duration}} {{message}}
 * 4. Copy your Public Key from Account -> API Keys
 * 5. Paste all three values below.
 */
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const initialForm = {
  from_name: '',
  from_email: '',
  session_type: 'Recording session',
  preferred_date: '',
  preferred_time: '',
  duration: '1 hour',
  message: '',
}

export default function Booking() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
        // EmailJS hasn't been configured yet -- fall back to opening the
        // user's email client so the request still gets through.
        const subject = encodeURIComponent(`Studio session request - ${form.session_type}`)
        const body = encodeURIComponent(
          `Name: ${form.from_name}\nEmail: ${form.from_email}\nSession type: ${form.session_type}\nPreferred date: ${form.preferred_date}\nPreferred time: ${form.preferred_time}\nDuration: ${form.duration}\n\n${form.message}`
        )
        window.location.href = `mailto:bookings@tapehouse.studio?subject=${subject}&body=${body}`
        setStatus('idle')
        return
      }

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="booking" className="border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2">
            <span className="font-mono text-xs uppercase tracking-widest text-rust">
              Session log
            </span>
            <h2 className="font-display font-semibold uppercase text-4xl md:text-5xl text-ink mt-3">
              Book a session
            </h2>
            <p className="text-muted mt-6 leading-relaxed">
              Fill this out and it goes straight to our inbox. We reply within a
              day to confirm the room, time, and rate for your session.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="md:col-span-3 bg-surface border border-line rounded-sm p-8 flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name">
                <input
                  required
                  name="from_name"
                  value={form.from_name}
                  onChange={handleChange}
                  className="field"
                  placeholder="Your name"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  name="from_email"
                  value={form.from_email}
                  onChange={handleChange}
                  className="field"
                  placeholder="you@example.com"
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Session type">
                <select name="session_type" value={form.session_type} onChange={handleChange} className="field">
                  <option>Recording session</option>
                  <option>Mixing & mastering</option>
                  <option>Podcast / voiceover</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Duration">
                <select name="duration" value={form.duration} onChange={handleChange} className="field">
                  <option>1 hour</option>
                  <option>2 hours</option>
                  <option>Half day</option>
                  <option>Full day</option>
                </select>
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Preferred date">
                <input
                  required
                  type="date"
                  name="preferred_date"
                  value={form.preferred_date}
                  onChange={handleChange}
                  className="field"
                />
              </Field>
              <Field label="Preferred time">
                <input
                  required
                  type="time"
                  name="preferred_time"
                  value={form.preferred_time}
                  onChange={handleChange}
                  className="field"
                />
              </Field>
            </div>

            <Field label="Anything we should know">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="field resize-none"
                placeholder="Track count, references, gear you're bringing..."
              />
            </Field>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-2 font-mono text-sm uppercase tracking-widest bg-amber text-base px-6 py-3.5 rounded-sm hover:bg-ink transition-colors disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send request'}
            </button>

            {status === 'success' && (
              <p className="font-mono text-xs text-amber">Request sent -- we'll email you to confirm.</p>
            )}
            {status === 'error' && (
              <p className="font-mono text-xs text-rust">
                Something went wrong. Please email bookings@tapehouse.studio directly.
              </p>
            )}
          </form>
        </div>
      </div>

      <style>{`
        .field {
          background: #16130F;
          border: 1px solid #332C21;
          border-radius: 2px;
          padding: 0.65rem 0.85rem;
          color: #F1EAE0;
          font-size: 0.925rem;
        }
        .field::placeholder { color: #6B6459; }
        .field:focus {
          outline: none;
          border-color: #E7A33E;
        }
      `}</style>
    </section>
  )
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">{label}</span>
      {children}
    </label>
  )
}
