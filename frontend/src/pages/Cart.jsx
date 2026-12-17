import { Link } from "react-router-dom"
import { Minus, Plus, X } from "lucide-react"
import { useCart } from "../context/CartContext"

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart()

  if (!items.length) {
    return (
      <section className="min-h-[65vh] bg-brand-ivory px-5 py-28 text-center">
        <p className="text-[10px] tracking-[0.3em] text-brand-gold">YOUR SELECTION</p>
        <h1 className="mt-5 font-display text-5xl md:text-6xl">Your bag is waiting.</h1>
        <p className="mt-5 text-sm text-brand-muted">Discover something beautiful for your wardrobe.</p>
        <Link to="/shop" className="mt-9 inline-block bg-brand-dark px-8 py-4 text-[10px] tracking-[0.2em] text-white">EXPLORE COLLECTION</Link>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-brand-ivory px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-[10px] tracking-[0.3em] text-brand-gold">YOUR SELECTION</p>
        <h1 className="mt-3 font-display text-5xl md:text-6xl">Shopping Bag</h1>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_350px]">
          <div>
            {items.map(item => (
              <div key={`${item.id}-${item.size}`} className="flex gap-5 border-b border-[#e8e0d6] py-6">
                <Link to={`/product/${item.id}`} className="w-28 shrink-0 sm:w-36">
                  <img src={item.image} alt={item.name} className="aspect-[3/4] w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between py-1">
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-brand-gold">{item.category}</p>
                      <h2 className="mt-2 font-display text-xl sm:text-2xl">{item.name}</h2>
                      <p className="mt-2 text-xs text-brand-muted">Size: {item.size}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id, item.size)} aria-label="Remove item" className="h-fit text-brand-muted hover:text-brand-burgundy"><X size={17} /></button>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center border border-[#ded5c9]">
                      <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="p-2"><Minus size={12} /></button>
                      <span className="min-w-8 text-center text-xs">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="p-2"><Plus size={12} /></button>
                    </div>
                    <p className="text-sm">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit border border-[#e8e0d6] bg-[#f7f3ed] p-6 md:p-8">
            <h2 className="font-display text-3xl">Order Summary</h2>
            <div className="mt-8 flex justify-between text-sm">
              <span className="text-brand-muted">Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-brand-muted">Shipping</span>
              <span>{subtotal >= 2999 ? "Complimentary" : "Calculated at checkout"}</span>
            </div>
            <div className="mt-6 border-t border-[#ded5c9] pt-6">
              <div className="flex justify-between">
                <span className="text-xs uppercase tracking-widest">Total</span>
                <span className="text-lg">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <button disabled className="mt-7 w-full cursor-not-allowed bg-brand-dark px-5 py-5 text-[10px] tracking-[0.2em] text-white opacity-70">
                CHECKOUT — COMING SOON
              </button>
              <p className="mt-4 text-center text-[10px] leading-5 text-brand-muted">Secure checkout will be enabled after backend integration.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
