import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { SlidersHorizontal } from "lucide-react"
import { useStoreData } from "../context/StoreDataContext"
import ProductCard from "../components/product/ProductCard"

export default function Shop({ initialCategory = "All", initialCollection = "" }) {
  const [searchParams] = useSearchParams()`r`n  const { products } = useStoreData()
  const [category, setCategory] = useState(initialCategory)
  const [sort, setSort] = useState("featured")
  const [maxPrice, setMaxPrice] = useState(15000)

  const collection = initialCollection || searchParams.get("collection") || ""

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  const collectionTitle = {
    "new-arrivals": "New Arrivals",
    "best-sellers": "Best Sellers",
    "last-pieces": "Last Pieces"
  }[collection] || "The Lakhnavi Collection"

  const filtered = useMemo(() => {
    const result = products.filter(product => {
      const matchesCategory =
        category === "All" || product.category === category

      const matchesPrice = product.price <= maxPrice

      const tag = (product.tag || "").toLowerCase()
      const matchesCollection =
        !collection ||
        (collection === "new-arrivals" && tag === "new arrival") ||
        (collection === "best-sellers" && tag === "bestseller") ||
        (collection === "last-pieces" && tag === "last pieces")

      return matchesCategory && matchesPrice && matchesCollection
    })

    if (sort === "low") result.sort((a, b) => a.price - b.price)
    if (sort === "high") result.sort((a, b) => b.price - a.price)
    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name))

    return result
  }, [category, sort, maxPrice, collection])

  return (
    <div className="min-h-screen bg-brand-ivory">
      <section className="border-b border-[#e8e0d6] bg-[#02142E] px-5 py-16 text-center text-white md:py-24">
        <p className="text-[10px] tracking-[0.3em] text-[#D9BD91]">
          THE ART OF LUCKNOWI ELEGANCE
        </p>
        <h1 className="mt-4 font-display text-5xl md:text-7xl">
          {collectionTitle}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/70">
          Discover thoughtfully selected pieces celebrating timeless Indian craftsmanship.
        </p>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-12 md:px-10 md:py-16">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#e8e0d6] pb-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            {["All", "Chikankari", "Sarees", "Anarkali"].map(item => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-4 py-2 text-[10px] uppercase tracking-[0.15em] transition ${
                  category === item
                    ? "bg-brand-dark text-white"
                    : "border border-[#ded5c9] text-brand-dark hover:border-brand-gold"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-brand-muted">
              <SlidersHorizontal size={15} />
              Maximum ₹{maxPrice.toLocaleString("en-IN")}
            </label>
            <input
              aria-label="Maximum price"
              type="range"
              min="3000"
              max="15000"
              step="500"
              value={maxPrice}
              onChange={event => setMaxPrice(Number(event.target.value))}
              className="w-28 accent-[#ad9066]"
            />
            <select
              value={sort}
              onChange={event => setSort(event.target.value)}
              className="border border-[#ded5c9] bg-transparent px-3 py-2 text-xs outline-none"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <p className="text-xs text-brand-muted">{filtered.length} pieces</p>
          <p className="text-[9px] tracking-[0.2em] text-brand-gold">
            SELECTED WITH CARE
          </p>
        </div>

        {filtered.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-7 lg:grid-cols-4">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <h2 className="font-display text-4xl">No pieces found</h2>
            <p className="mt-3 text-sm text-brand-muted">
              No products currently match this collection and your selected filters.
            </p>
            <button
              onClick={() => {
                setCategory("All")
                setMaxPrice(15000)
                setSort("featured")
              }}
              className="mt-5 border-b border-brand-gold pb-2 text-xs"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

