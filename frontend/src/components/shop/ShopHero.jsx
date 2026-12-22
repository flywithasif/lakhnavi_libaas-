import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { apiRequest } from "../../lib/api"

export default function ShopHero({ title }) {
  const [banners, setBanners] = useState([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    let ok = true

    apiRequest("/content")
      .then(r => {
        if (!ok) return

        const content = r.content || {}

        const navigation = (content.navigationBanners || [])
          .filter(b => b.active !== false && b.imageUrl)
          .slice(0, 4)

        const hero = (content.heroBanners || [])
          .filter(b => b.active !== false && b.imageUrl)
          .slice(0, 5)

        setBanners(navigation)
      })
      .catch(err => console.error("Navigation banners:", err))

    return () => { ok = false }
  }, [])

  useEffect(() => {
    setActive(0)
  }, [banners.length])

  useEffect(() => {
    if (banners.length < 2) return

    const timer = setInterval(() => {
      setActive(i => (i + 1) % banners.length)
    }, 8000)

    return () => clearInterval(timer)
  }, [banners.length])

  const current = banners[active]

  return (
    <section className="relative isolate min-h-[220px] overflow-hidden border-b border-[#e8e0d6] bg-[#02142E] md:min-h-[280px]">

      {current ? (
        <img
          src={current.imageUrl}
          alt={current.alt || "Lakhnavi Libaas collection"}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="flex min-h-[220px] flex-col items-center justify-center px-5 py-16 text-center text-white md:min-h-[280px]">
          <p className="text-[10px] tracking-[0.3em] text-[#D9BD91]">
            THE ART OF LUCKNOWI ELEGANCE
          </p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/70">
            Discover thoughtfully selected pieces celebrating timeless Indian craftsmanship.
          </p>
        </div>
      )}

      {banners.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous banner"
            onClick={() => setActive(i => (i - 1 + banners.length) % banners.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 border border-white/60 bg-black/20 p-2 text-white"
          >
            <ChevronLeft />
          </button>

          <button
            type="button"
            aria-label="Next banner"
            onClick={() => setActive(i => (i + 1) % banners.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 border border-white/60 bg-black/20 p-2 text-white"
          >
            <ChevronRight />
          </button>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {banners.map((item, i) => (
              <button
                key={item._id || i}
                type="button"
                aria-label={`Banner ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full ${
                  i === active ? "w-7 bg-white" : "w-2 bg-white/60"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

