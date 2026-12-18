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
  const slides = (banners.length ? banners : banner ? [banner] : []).slice(0, 4)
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

  const changeSlide = (direction) => {
    setActive(current => (current + direction + slides.length) % slides.length)
  }

  return (
    <section className="bg-[#FAF5F0] px-4 py-12 sm:px-7 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1450px]">
        <div className={`relative mb-9 min-h-[230px] overflow-hidden rounded-sm sm:min-h-[300px] md:min-h-[360px] ${reverse ? "md:text-right" : ""}`}>
          {slides.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${title} banner ${index + 1}`}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                active === index ? "opacity-100" : "opacity-0"
              }`}
              loading="lazy"
            />
          ))}

          <div className={`absolute inset-0 ${reverse ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-[#07172D]/90 via-[#07172D]/50 to-transparent`} />

          <div className={`relative flex min-h-[230px] items-center p-7 sm:min-h-[300px] sm:p-12 md:min-h-[360px] md:p-16 ${reverse ? "md:justify-end" : ""}`}>
            <div className="max-w-xl text-white">
              <p className="mb-3 text-[9px] font-semibold tracking-[0.32em] text-[#E4C99B] sm:text-[10px]">
                {eyebrow}
              </p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
                {title}
              </h2>
              <p className="mt-3 max-w-md text-xs leading-6 text-white/85 sm:text-sm">
                {description}
              </p>
              <Link
                to={link}
                className="mt-6 inline-flex items-center gap-3 border-b border-[#E4C99B] pb-2 text-[9px] font-semibold tracking-[0.2em] text-white transition hover:text-[#E4C99B]"
              >
                EXPLORE COLLECTION <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => changeSlide(-1)}
                aria-label="Previous banner"
                className="absolute right-16 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm hover:bg-white hover:text-[#02142E]"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                onClick={() => changeSlide(1)}
                aria-label="Next banner"
                className="absolute right-5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm hover:bg-white hover:text-[#02142E]"
              >
                <ChevronRight size={19} />
              </button>
              <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Show banner ${index + 1}`}
                    onClick={() => setActive(index)}
                    className={`h-2 rounded-full transition-all ${
                      active === index ? "w-7 bg-white" : "w-2 bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 md:grid-cols-4 md:gap-x-6">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            to={link}
            className="inline-flex items-center gap-3 border-b border-[#B38B58] pb-2 text-[9px] font-semibold tracking-[0.2em] text-[#172640] hover:text-[#A65B43]"
          >
            VIEW THE FULL COLLECTION <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
