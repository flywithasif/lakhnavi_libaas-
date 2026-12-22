import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"

export default function HeroSection({ banners = [] }) {
  const slides = banners.filter(b => b.active !== false && b.imageUrl).slice(0, 10)
  const [active, setActive] = useState(0)

  useEffect(() => {
    setActive(0)
  }, [slides.length])

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setActive(current => (current + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [slides.length])

  const current = slides[active]

  return (
    <section className="relative min-h-[620px] overflow-hidden bg-[#e8ded0] md:min-h-[740px]">
      {current ? (
        <img
          src={current.imageUrl}
          alt={current.alt || "Lakhnavi Libaas"}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div className="relative mx-auto flex min-h-[620px] max-w-[1500px] items-center px-7 py-20 md:min-h-[740px] md:px-16">
          <div className="max-w-2xl text-[#07172D]">
            <p className="mb-7 text-[10px] tracking-[0.35em] text-[#9A774E] sm:text-xs">
              ROOTED IN HERITAGE · MADE FOR TODAY
            </p>
            <h1 className="font-display text-6xl leading-[0.98] sm:text-7xl md:text-8xl lg:text-[104px]">
              Elegance<br />
              <span className="italic">Woven</span> in<br />
              Tradition.
            </h1>
            <p className="mt-7 max-w-md text-sm leading-7 text-[#465064] md:text-base">
              Discover the timeless artistry of Lucknow through exquisite Chikankari, beautiful sarees and thoughtfully crafted ensembles.
            </p>
            <Link to="/shop" className="mt-9 inline-flex items-center gap-5 border border-[#07172D] px-7 py-4 text-[10px] tracking-[0.22em] transition hover:bg-[#07172D] hover:text-white">
              DISCOVER THE COLLECTION <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}

      {slides.length > 1 && (
        <>
          <button type="button" aria-label="Previous hero banner" onClick={() => setActive(i => (i - 1 + slides.length) % slides.length)} className="absolute right-20 top-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-black/20 p-2 text-white">
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Next hero banner" onClick={() => setActive(i => (i + 1) % slides.length)} className="absolute right-7 top-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-black/20 p-2 text-white">
            <ChevronRight />
          </button>
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((s, i) => (
              <button key={s._id || i} type="button" aria-label={`Hero banner ${i + 1}`} onClick={() => setActive(i)} className={`h-2 rounded-full ${i === active ? "w-7 bg-white" : "w-2 bg-white/60"}`} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
