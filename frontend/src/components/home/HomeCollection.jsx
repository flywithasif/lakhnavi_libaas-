import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import ProductCard from "../product/ProductCard"

export default function HomeCollection({
  eyebrow,
  title,
  description,
  banner,
  banners = [],
  products = [],
  link = "/shop",
  reverse = false
}) {
  const slides = (banners.length ? banners : banner ? [banner] : [])
    .filter(b => b && (typeof b === "string" || (b.active !== false && b.imageUrl)))
    .slice(0, 4)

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

  const changeSlide = direction => {
    setActive(current => (current + direction + slides.length) % slides.length)
  }

  const imageUrl = item => typeof item === "string" ? item : item.imageUrl

  return (
    <section className="bg-[#FAF5F0] px-4 py-12 sm:px-7 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1450px]">
        {slides.length > 0 ? (
          <div className="relative mb-9 min-h-[230px] overflow-hidden rounded-sm sm:min-h-[300px] md:min-h-[360px]">
            {slides.map((item, index) => (
              <img
                key={typeof item === "string" ? item : item._id || imageUrl(item)}
                src={imageUrl(item)}
                alt={typeof item === "string" ? `${title} banner ${index + 1}` : item.alt || `${title} banner ${index + 1}`}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${active === index ? "opacity-100" : "opacity-0"}`}
                loading="lazy"
              />
            ))}

            {slides.length > 1 && (
              <>
                <button type="button" onClick={() => changeSlide(-1)} aria-label="Previous banner" className="absolute right-16 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white">
                  <ChevronLeft size={19} />
                </button>
                <button type="button" onClick={() => changeSlide(1)} aria-label="Next banner" className="absolute right-5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white">
                  <ChevronRight size={19} />
                </button>
                <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                  {slides.map((item, index) => (
                    <button key={typeof item === "string" ? index : item._id || index} type="button" aria-label={`Show banner ${index + 1}`} onClick={() => setActive(index)} className={`h-2 rounded-full transition-all ${active === index ? "w-7 bg-white" : "w-2 bg-white/60"}`} />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className={`mb-9 flex min-h-[150px] flex-col justify-center py-5 ${reverse ? "items-end text-right" : "items-start text-left"}`}>
            <p className="mb-3 text-[9px] font-semibold tracking-[0.32em] text-[#A17D50] sm:text-[10px]">{eyebrow}</p>
            <h2 className="font-display text-4xl leading-tight text-[#07172D] sm:text-5xl md:text-6xl">{title}</h2>
            <p className="mt-3 max-w-md text-xs leading-6 text-[#596273] sm:text-sm">{description}</p>
            <Link to={link} className="mt-6 inline-flex items-center gap-3 border-b border-[#B38B58] pb-2 text-[9px] font-semibold tracking-[0.2em] text-[#172640] hover:text-[#A65B43]">
              EXPLORE COLLECTION <ArrowRight size={15} />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-4 md:gap-x-6">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link to={link} className="inline-flex items-center gap-3 border-b border-[#B38B58] pb-2 text-[9px] font-semibold tracking-[0.2em] text-[#172640] hover:text-[#A65B43]">
            VIEW THE FULL COLLECTION <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
