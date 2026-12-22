import { Link } from "react-router-dom"
import { ArrowLeft, Mail, Phone, MessageCircle } from "lucide-react"

export default function ContentPage({ title, subtitle, sections }) {
  return (
    <main className="min-h-[65vh] bg-[#F8F4EF] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-[#8B735D] hover:text-[#02142E]">
          <ArrowLeft size={15} /> Back to Home
        </Link>
        <p className="mt-10 text-[10px] font-semibold tracking-[0.3em] text-[#A47C50]">LAKHNAVI LIBAAS</p>
        <h1 className="mt-3 font-display text-4xl text-[#02142E] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm leading-7 text-[#766B63]">{subtitle}</p>

        <div className="mt-10 space-y-7">
          {sections.map(([heading, content]) => (
            <section key={heading} className="border-b border-[#E5D9CD] pb-6">
              <h2 className="font-display text-xl text-[#02142E]">{heading}</h2>
              <p className="mt-3 text-sm leading-7 text-[#655D57]">{content}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-5 text-sm text-[#02142E]">
          <a href="tel:+919217873328" className="inline-flex items-center gap-2"><Phone size={16}/> Call Us</a>
          <a href="https://wa.me/919217873328" className="inline-flex items-center gap-2"><MessageCircle size={16}/> WhatsApp</a>
          <a href="mailto:support@lakhnavilibaas.com" className="inline-flex items-center gap-2"><Mail size={16}/> Email Us</a>
        </div>
      </div>
    </main>
  )
}
