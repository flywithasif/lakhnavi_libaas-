import { useState } from "react"
import { Heart, ArrowUpRight, Eye, X, ShoppingBag } from "lucide-react"
import { Link } from "react-router-dom"
import { useWishlist } from "../../context/WishlistContext"
import { useCart } from "../../context/CartContext"

export default function ProductCard({ product }) {
  const [quickView, setQuickView] = useState(false)
  const [size, setSize] = useState("M")
  const [added, setAdded] = useState(false)
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { addToCart } = useCart()
  const liked = isWishlisted(product.id)

  function handleQuickAdd() {
    addToCart(product, size)
    setAdded(true)
  }

  return (
    <>
      <article className="group">
        <div className="relative overflow-hidden bg-[#eee9e1]">
          <Link to={`/product/${product.id}`}>
            <img src={product.image} alt={product.name} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035]" />
          </Link>

          {product.tag && (
            <span className="absolute left-3 top-3 bg-brand-ivory px-3 py-2 text-[8px] uppercase tracking-[0.15em]">
              {product.tag}
            </span>
          )}

          <button onClick={() => toggleWishlist(product)} aria-label={liked ? "Remove from wishlist" : "Add to wishlist"} className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-ivory/95 transition hover:bg-white">
            <Heart size={17} className={liked ? "fill-brand-burgundy text-brand-burgundy" : ""} />
          </button>

          <button onClick={() => { setQuickView(true); setAdded(false) }} className="absolute bottom-0 left-0 flex w-full translate-y-full items-center justify-center gap-2 bg-brand-dark py-4 text-[9px] tracking-[0.2em] text-white transition duration-300 group-hover:translate-y-0">
            <Eye size={14} /> QUICK VIEW
          </button>
        </div>

        <div className="pt-4">
          <p className="text-[9px] uppercase tracking-[0.18em] text-brand-gold">{product.category}</p>
          <Link to={`/product/${product.id}`}>
            <h3 className="mt-2 font-display text-xl leading-snug text-brand-dark">{product.name}</h3>
          </Link>
          <div className="mt-2 flex items-center gap-3 text-sm">
            <span className="font-medium">₹{product.price.toLocaleString("en-IN")}</span>
            {product.oldPrice && <span className="text-xs text-brand-muted line-through">₹{product.oldPrice.toLocaleString("en-IN")}</span>}
          </div>
        </div>
      </article>

      {quickView && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4" onClick={() => setQuickView(false)}>
          <div className="relative grid w-full max-w-3xl overflow-hidden bg-brand-ivory md:grid-cols-2" onClick={event => event.stopPropagation()}>
            <button onClick={() => setQuickView(false)} aria-label="Close quick view" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-ivory">
              <X size={19} />
            </button>
            <img src={product.image} alt={product.name} className="h-full max-h-[65vh] w-full object-cover md:max-h-[560px]" />
            <div className="flex flex-col justify-center p-6 md:p-9">
              <p className="text-[9px] uppercase tracking-[0.2em] text-brand-gold">{product.category}</p>
              <h2 className="mt-3 font-display text-3xl">{product.name}</h2>
              <p className="mt-4 text-lg">₹{product.price.toLocaleString("en-IN")}</p>
              <p className="mt-5 text-xs leading-6 text-brand-muted">A thoughtfully selected expression of Indian elegance.</p>

              <p className="mt-7 text-[9px] uppercase tracking-widest">Select size</p>
              <div className="mt-3 flex gap-2">
                {["S", "M", "L", "XL", "XXL"].map(item => (
                  <button key={item} onClick={() => setSize(item)} className={`h-10 w-10 border text-xs ${size === item ? "border-brand-dark bg-brand-dark text-white" : "border-[#ded5c9]"}`}>
                    {item}
                  </button>
                ))}
              </div>

              <button onClick={handleQuickAdd} className="mt-7 flex items-center justify-center gap-3 bg-brand-dark px-5 py-4 text-[10px] tracking-[0.18em] text-white hover:bg-brand-burgundy">
                <ShoppingBag size={15} /> {added ? "ADDED TO BAG" : "ADD TO BAG"}
              </button>
              <Link to={`/product/${product.id}`} onClick={() => setQuickView(false)} className="mt-5 text-center text-[9px] uppercase tracking-[0.18em] underline underline-offset-4">
                View full details <ArrowUpRight size={12} className="inline" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
