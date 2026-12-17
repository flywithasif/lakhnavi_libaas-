import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-[#e8ded0] md:min-h-[740px]">
      <img
        src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=2000&q=90"
        alt="Indian traditional fashion editorial"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

      <div className="relative mx-auto flex min-h-[620px] max-w-[1500px] items-center px-7 py-20 md:min-h-[740px] md:px-16">
        <div className="max-w-2xl text-white">
          <p className="mb-7 text-[10px] tracking-[0.35em] text-white/85 sm:text-xs">
            ROOTED IN HERITAGE · MADE FOR TODAY
          </p>

          <h1 className="font-display text-6xl leading-[0.98] sm:text-7xl md:text-8xl lg:text-[104px]">
            Elegance<br />
            <span className="italic">Woven</span> in<br />
            Tradition.
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-white/85 md:text-base">
            Discover the timeless artistry of Lucknow through exquisite
            Chikankari, beautiful sarees and thoughtfully crafted ensembles.
          </p>

          <Link to="/shop"
            className="mt-9 inline-flex items-center gap-5 border border-white px-7 py-4 text-[10px] tracking-[0.22em] transition hover:bg-white hover:text-brand-dark">
            DISCOVER THE COLLECTION
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden text-[9px] tracking-[0.25em] text-white/80 md:block">
        LUCKNOW · INDIA
      </div>
    </section>
  )
}
