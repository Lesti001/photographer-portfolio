import { useState } from 'react'

export default function Contact() {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 900)
  }

  return (
    <section id="contact" aria-label="Kapcsolat" className="border-t border-white/10">
      <div className="mx-auto max-w-3xl px-6 py-28 text-center sm:px-8">
        <p className="font-display text-sm uppercase tracking-[0.4em] text-white/50">Vedd fel velem a kapcsolatot</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Van egy projektötleted?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/70">
          Mesélj röviden arról, min dolgozol, és néhány napon belül
          jelentkezem.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-md flex-col gap-4 text-left">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              Név
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-200 focus:border-white/40 focus:ring-2 focus:ring-white/20"
              placeholder="A neved"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              E-mail cím
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-200 focus:border-white/40 focus:ring-2 focus:ring-white/20"
              placeholder="te@pelda.hu"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              Üzenet
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors duration-200 focus:border-white/40 focus:ring-2 focus:ring-white/20"
              placeholder="Pár mondat a projektedről..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors duration-200 hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'Küldés…' : submitted ? 'Üzenet elküldve ✓' : 'Üzenet küldése'}
          </button>

          <p aria-live="polite" className="min-h-[1.25rem] text-sm text-white/60">
            {submitted && !submitting ? 'Köszönöm a megkeresést — hamarosan jelentkezem.' : ''}
          </p>
        </form>
      </div>
    </section>
  )
}
