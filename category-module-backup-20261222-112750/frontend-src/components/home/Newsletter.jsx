import { useState } from "react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <section className="bg-[#eae3d8] px-5 py-20 text-center md:py-24">
      <p className="text-[10px] tracking-[0.3em] text-brand-gold">A NOTE FROM US</p>
      <h2 className="mt-4 font-display text-4xl md:text-6xl">A little elegance in your inbox.</h2>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-brand-muted">
        Be the first to discover new collections, thoughtful edits and stories from our world.
      </p>

      {submitted ? (
        <p className="mt-8 text-sm text-brand-burgundy">Thank you for joining the Lakhnavi Libaas community.</p>
      ) : (
        <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-lg border-b border-brand-dark/40">
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Your email address"
            className="min-w-0 flex-1 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-brand-muted" />
          <button className="px-4 text-[9px] tracking-[0.2em] transition hover:text-brand-gold">SUBSCRIBE →</button>
        </form>
      )}
      <p className="mt-4 text-[9px] text-brand-muted">By subscribing, you agree to receive occasional updates from us.</p>
    </section>
  )
}
