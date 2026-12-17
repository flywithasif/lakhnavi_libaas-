import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { Heart, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react"
import { products } from "../data/products"
import { useCart } from "../context/CartContext"
import { useWishlist } from "../context/WishlistContext"
import ProductCard from "../components/product/ProductCard"

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find(item => item.id === Number(id))
  const [size, setSize] = useState("M")
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [recentIds, setRecentIds] = useState([])
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  useEffect(() => {
    if (!product) return

    const stored = JSON.parse(localStorage.getItem("lakhnavi-recently-viewed") || "[]")
    const updated = [product.id, ...stored.filter(item => item !== product.id)].slice(0, 5)

    localStorage.setItem("lakhnavi-recently-viewed", JSON.stringify(updated))
    setRecentIds(updated)
    setSize("M")
    setQuantity(1)
    setAdded(false)
  }, [id])

  if (!product) {
    return <div className="px-5 py-32 text-center">
      <h1 className="font-display text-5xl">Piece not found</h1>
      <Link to="/shop" className="mt-6 inline-block border-b border-brand-gold pb-2 text-xs">RETURN TO COLLECTION</Link>
    </div>
  }

  function handleAdd() {
    for (let i = 0; i < quantity; i++) addToCart(product, size)
    setAdded(true)
  }

  const recentlyViewed = recentIds
    .filter(item => item !== product.id)
    .map(item => products.find(entry => entry.id === item))
    .filter(Boolean)

  return (
    <section className="bg-brand-ivory px-5 py-10 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1300px]">
        <Link to="/shop" className="mb-8 inline-flex items-center gap-2 text-[10px] tracking-widest text-brand-muted">
          <ArrowLeft size={14} /> BACK TO COLLECTION
        </Link>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="bg-[#eee9e1]">
            <img src={product.image} alt={product.name} className="aspect-[4/5] w-full object-cover" />
          </div>

          <div className="flex flex-col justify-center py-4 md:py-10">
            <p className="text-[10px] tracking-[0.25em] text-brand-gold">{product.category.toUpperCase()}</p>
            <h1 className="mt-5 font-display text-4xl leading-tight md:text-6xl">{product.name}</h1>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-lg">₹{product.price.toLocaleString("en-IN")}</span>
              {product.oldPrice && <span className="text-sm text-brand-muted line-through">₹{product.oldPrice.toLocaleString("en-IN")}</span>}
            </div>

            <p className="mt-8 max-w-lg text-sm leading-8 text-brand-muted">
              A thoughtfully selected expression of Indian elegance. Discover the beauty of traditional design and timeless occasion wear.
            </p>

            <div className="mt-9 border-t border-[#e8e0d6] pt-7">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.2em]">SELECT SIZE</p>
                <span className="text-[10px] text-brand-muted">Size guide</span>
              </div>
              <div className="mt-4 flex gap-3">
                {["S", "M", "L", "XL", "XXL"].map(item => (
                  <button key={item} onClick={() => setSize(item)} className={`h-11 w-11 border text-xs transition ${size === item ? "border-brand-dark bg-brand-dark text-white" : "border-[#ded5c9] hover:border-brand-gold"}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-5">
              <p className="text-[10px] tracking-[0.15em]">QUANTITY</p>
              <div className="flex items-center border border-[#ded5c9]">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3"><Minus size={13} /></button>
                <span className="min-w-8 text-center text-xs">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="p-3"><Plus size={13} /></button>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button onClick={handleAdd} className="flex flex-1 items-center justify-center gap-3 bg-brand-dark px-5 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-brand-burgundy">
                <ShoppingBag size={16} /> {added ? "ADDED TO BAG" : "ADD TO BAG"}
              </button>
              <button onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist" className="border border-[#ded5c9] px-5 transition hover:border-brand-gold">
                <Heart size={19} className={isWishlisted(product.id) ? "fill-brand-burgundy text-brand-burgundy" : ""} />
              </button>
            </div>

            <div className="mt-9 space-y-3 border-t border-[#e8e0d6] pt-6 text-xs text-brand-muted">
              <p>Complimentary shipping on orders above ₹2,999</p>
              <p>Carefully packed for a considered unboxing experience</p>
            </div>
          </div>
        </div>

        {recentlyViewed.length > 0 && (
          <section className="mt-24 border-t border-[#e8e0d6] pt-12">
            <p className="text-center text-[9px] uppercase tracking-[0.25em] text-brand-gold">Your browsing history</p>
            <h2 className="mt-3 text-center font-display text-4xl">Recently Viewed</h2>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {recentlyViewed.map(item => <ProductCard key={item.id} product={item} />)}
            </div>
          </section>
        )}
      </div>
    </section>
  )
}
