import { Link } from "react-router-dom"
import { Heart } from "lucide-react"
import { useWishlist } from "../context/WishlistContext"
import ProductCard from "../components/product/ProductCard"

export default function Wishlist() {
  const { items } = useWishlist()

  return (
    <section className="min-h-[65vh] bg-brand-ivory px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-[10px] tracking-[0.3em] text-brand-gold">YOUR PERSONAL EDIT</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Saved Pieces</h1>

        {items.length ? (
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-7 lg:grid-cols-4">
            {items.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="py-24 text-center">
            <Heart size={30} strokeWidth={1} className="mx-auto text-brand-gold" />
            <h2 className="mt-6 font-display text-4xl">A collection of your own.</h2>
            <p className="mt-4 text-sm text-brand-muted">Pieces you love will find a home here.</p>
            <Link to="/shop" className="mt-8 inline-block border-b border-brand-gold pb-2 text-[10px] tracking-widest">DISCOVER THE COLLECTION</Link>
          </div>
        )}
      </div>
    </section>
  )
}
