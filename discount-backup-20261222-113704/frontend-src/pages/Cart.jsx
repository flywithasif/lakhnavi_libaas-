import { useState } from "react"
import { Link } from "react-router-dom"
import {
  Minus, Plus, X, ShoppingBag, ArrowRight, ShieldCheck,
  Truck, Headphones, Gift, Tag, LockKeyhole
} from "lucide-react"
import { useCart } from "../context/CartContext"

const money = value => Number(value || 0).toLocaleString("en-IN")

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart()
  const [coupon, setCoupon] = useState("")
  const [discount, setDiscount] = useState(0)
  const [couponMessage, setCouponMessage] = useState("")

  const shipping = subtotal === 0 || subtotal >= 2999 ? 0 : 99
  const total = Math.max(0, subtotal + shipping - discount)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === "LIBAAS10") {
      const amount = Math.round(subtotal * 0.10)
      setDiscount(amount)
      setCouponMessage(`You saved ₹${money(amount)} with LIBAAS10.`)
    } else {
      setDiscount(0)
      setCouponMessage("Invalid coupon code. Please try again.")
    }
  }

  if (!items.length) {
    return (
      <main className="min-h-[70vh] bg-brand-ivory px-5 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f7dcd5] text-brand-burgundy">
          <ShoppingBag size={27} />
        </div>
        <p className="mt-7 text-[10px] tracking-[0.3em] text-brand-gold">A LITTLE JOY AWAITS</p>
        <h1 className="mt-4 font-display text-4xl md:text-6xl">Your Shopping Bag</h1>
        <p className="mt-4 text-sm text-brand-muted">Your bag is waiting for something beautiful.</p>
        <Link to="/shop" className="mt-8 inline-flex items-center gap-3 bg-brand-dark px-8 py-4 text-[10px] tracking-widest text-white hover:bg-brand-burgundy">
          EXPLORE COLLECTION <ArrowRight size={15} />
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#faf8f5]">
      {/* PAGE HEADER */}
      <section className="border-b border-[#e9e2d9] bg-brand-ivory px-5 py-9 md:px-10 md:py-12">
        <div className="mx-auto flex max-w-[1250px] items-end justify-between gap-5">
          <div>
            <div className="text-[10px] text-brand-muted">
              <Link to="/" className="hover:text-brand-burgundy">Home</Link>
              <span className="mx-2">/</span>
              Shopping Bag
            </div>
            <p className="mt-6 text-[9px] tracking-[0.3em] text-brand-gold">✧ A LITTLE JOY AWAITS</p>
            <h1 className="mt-2 font-display text-4xl md:text-5xl">
              Your Shopping Bag<span className="text-brand-burgundy">.</span>
            </h1>
            <p className="mt-3 text-xs text-brand-muted">Thoughtful picks, lovely moments. Everything in one place.</p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-[#e9e2d9] bg-white px-4 py-3">
            <ShoppingBag size={18} className="text-brand-burgundy" />
            <div>
              <p className="text-sm font-semibold">{itemCount}</p>
              <p className="text-[8px] tracking-widest text-brand-muted">ITEMS</p>
            </div>
          </div>
        </div>
      </section>

      {/* CART CONTENT */}
      <section className="px-5 py-9 md:px-10 md:py-12">
        <div className="mx-auto grid max-w-[1250px] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">

          {/* LEFT: ITEMS */}
          <div className="min-w-0">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">Your Items ({itemCount})</h2>
                <p className="mt-1 text-[10px] text-brand-muted">Review your selection before checkout.</p>
              </div>
              <button
                onClick={clearCart}
                className="flex items-center gap-1.5 text-[10px] text-brand-burgundy hover:underline"
              >
                <X size={13} /> Clear Bag
              </button>
            </div>

            <div className="space-y-3">
              {items.map(item => (
                <article
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 rounded-2xl border border-[#e8e2da] bg-white p-3 shadow-sm sm:gap-5 sm:p-5"
                >
                  <Link to={`/product/${item.id}`} className="w-24 shrink-0 overflow-hidden rounded-lg bg-[#f2eee8] sm:w-32">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="aspect-[3/4] w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[8px] uppercase tracking-[0.18em] text-brand-gold">{item.category}</p>
                        <Link to={`/product/${item.id}`}>
                          <h3 className="mt-2 line-clamp-2 font-display text-base leading-snug sm:text-xl">{item.name}</h3>
                        </Link>
                        <p className="mt-2 text-[10px] text-brand-muted">Size: {item.size}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        aria-label="Remove item"
                        className="shrink-0 rounded-full p-2 text-brand-muted hover:bg-[#f7dcd5] hover:text-brand-burgundy"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                      <div className="flex items-center rounded-lg border border-[#e5ded5]">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="p-2.5 disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="min-w-7 text-center text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="p-2.5"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">₹{money(item.price * item.quantity)}</p>
                        <p className="mt-1 text-[9px] text-brand-muted">₹{money(item.price)} / item</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <Link to="/shop" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-brand-burgundy hover:underline">
              ← Continue Shopping
            </Link>

            {/* SERVICE BENEFITS */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl border border-[#e8e2da] bg-white p-4">
                <span className="rounded-full bg-[#fbefeb] p-2 text-brand-burgundy"><ShieldCheck size={18} /></span>
                <div><p className="text-[10px] font-semibold">Secure Shopping</p><p className="mt-1 text-[9px] text-brand-muted">A comfortable experience</p></div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#e8e2da] bg-white p-4">
                <span className="rounded-full bg-[#fbefeb] p-2 text-brand-burgundy"><Truck size={18} /></span>
                <div><p className="text-[10px] font-semibold">Delivery Details</p><p className="mt-1 text-[9px] text-brand-muted">Confirmed during checkout</p></div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#e8e2da] bg-white p-4">
                <span className="rounded-full bg-[#fbefeb] p-2 text-brand-burgundy"><Headphones size={18} /></span>
                <div><p className="text-[10px] font-semibold">Customer Care</p><p className="mt-1 text-[9px] text-brand-muted">We're here to help</p></div>
              </div>
            </div>
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <aside className="overflow-hidden rounded-2xl border border-[#e8e2da] bg-white shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center justify-between bg-brand-dark px-5 py-5 text-white">
              <div>
                <p className="text-[8px] tracking-[0.22em] text-[#f7dcd5]">ALMOST YOURS</p>
                <h2 className="mt-1 font-display text-2xl">Order Summary</h2>
              </div>
              <ShoppingBag size={20} className="text-[#f7dcd5]" />
            </div>

            <div className="p-5">
              <div className="flex justify-between text-xs">
                <span className="text-brand-muted">Subtotal ({itemCount} items)</span>
                <span className="font-semibold">₹{money(subtotal)}</span>
              </div>

              <div className="mt-4 flex justify-between gap-3 text-xs">
                <span className="text-brand-muted">Shipping</span>
                <span className="text-right">
                  {shipping === 0 ? (
                    <span className="font-semibold text-green-700">Free</span>
                  ) : `₹${money(shipping)}`}
                </span>
              </div>

              {discount > 0 && (
                <div className="mt-4 flex justify-between text-xs text-green-700">
                  <span>Coupon discount</span>
                  <span>-₹{money(discount)}</span>
                </div>
              )}

              <div className="mt-5 border-t border-dashed border-[#e5ded5] pt-5">
                <p className="flex items-center gap-2 text-xs font-semibold">
                  <Tag size={15} className="text-brand-burgundy" /> Have a coupon?
                </p>
                <div className="mt-3 flex overflow-hidden rounded-lg border border-[#e5ded5]">
                  <input
                    value={coupon}
                    onChange={event => setCoupon(event.target.value)}
                    placeholder="Enter coupon code"
                    className="min-w-0 flex-1 bg-white px-3 py-3 text-xs outline-none"
                  />
                  <button onClick={applyCoupon} className="bg-[#f7dcd5] px-4 text-xs font-semibold text-brand-dark hover:bg-brand-burgundy hover:text-white">
                    Apply
                  </button>
                </div>
                <p className="mt-2 text-[9px] text-brand-muted">Try coupon: LIBAAS10</p>
                {couponMessage && <p className="mt-2 text-[10px] text-brand-burgundy">{couponMessage}</p>}
              </div>

              <div className="mt-5 border-t border-dashed border-[#e5ded5] pt-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold">Estimated Total</p>
                    <p className="mt-1 text-[9px] text-brand-muted">Final charges confirmed at checkout</p>
                  </div>
                  <p className="text-xl font-semibold">₹{money(total)}</p>
                </div>

                <Link
                  to="/checkout"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-burgundy px-4 py-4 text-[10px] font-semibold tracking-[0.13em] text-white transition hover:bg-brand-dark"
                >
                  PROCEED TO CHECKOUT <ArrowRight size={15} />
                </Link>

                <p className="mt-4 flex items-center justify-center gap-2 text-[9px] text-brand-muted">
                  <LockKeyhole size={11} /> Secure checkout experience
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* GIFTING NOTE */}
        <div className="mx-auto mt-6 flex max-w-[1250px] items-start gap-3 rounded-2xl border border-[#e8e2da] bg-[#f4f8fa] p-5">
          <span className="rounded-full bg-white p-2 text-brand-burgundy"><Gift size={18} /></span>
          <div>
            <p className="text-xs font-semibold">Make it a little more special.</p>
            <p className="mt-1 text-[10px] leading-5 text-brand-muted">Thoughtful picks make lovely moments. Explore our collection for gifting inspiration.</p>
            <Link to="/shop" className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-brand-burgundy">
              Discover more <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}