import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, ShieldCheck, Truck, CreditCard, Lock } from "lucide-react"
import { useCart } from "../context/CartContext"

const initialForm = {
  name: "",
  email: "",
  phone: "",
  pincode: "",
  address: "",
  landmark: "",
  city: "",
  state: ""
}

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`

export default function Checkout() {
  const { items, clearCart } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [payment, setPayment] = useState("cod")
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState("")

  const subtotal = items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  )

  const shipping = subtotal >= 2999 || subtotal === 0 ? 0 : 99
  const total = subtotal + shipping

  function updateField(event) {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }))
    setError("")
  }

  function placeOrder(event) {
    event.preventDefault()
    if (!items.length || placing) return

    setPlacing(true)
    setError("")

    try {
      const existingOrders = JSON.parse(
        window.localStorage.getItem("lakhnavi-orders") || "[]"
      )

      const order = {
        id: `LL${Date.now().toString().slice(-9)}`,
        createdAt: new Date().toISOString(),
        customer: { ...form },
        items: items.map((item) => ({ ...item })),
        subtotal,
        shipping,
        total,
        paymentMethod: payment,
        paymentStatus: "Pending",
        status: "Pending"
      }

      window.localStorage.setItem(
        "lakhnavi-orders",
        JSON.stringify([order, ...existingOrders])
      )

      clearCart()
      navigate(`/order-success/${order.id}`, { state: { order } })
    } catch {
      setError("Order save nahi ho paya. Please try again.")
      setPlacing(false)
    }
  }

  if (!items.length) {
    return (
      <section className="min-h-[65vh] bg-brand-ivory px-5 py-24 text-center">
        <h1 className="font-display text-4xl">Your bag is waiting</h1>
        <p className="mt-4 text-sm text-brand-muted">
          Add something beautiful before proceeding to checkout.
        </p>
        <Link to="/shop" className="mt-8 inline-block bg-brand-dark px-8 py-4 text-[10px] tracking-widest text-white">
          EXPLORE COLLECTION
        </Link>
      </section>
    )
  }

  return (
    <main className="min-h-screen bg-brand-ivory px-5 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1250px]">
        <Link to="/cart" className="inline-flex items-center gap-2 text-[10px] tracking-widest text-brand-muted">
          <ArrowLeft size={14} /> BACK TO BAG
        </Link>

        <div className="mb-12 mt-8">
          <p className="text-[9px] uppercase tracking-[0.3em] text-brand-gold">
            LAKHNAVI LIBAAS
          </p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">Checkout</h1>
          <p className="mt-3 text-sm text-brand-muted">
            A considered experience, right to your doorstep.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.9fr]">
          <form onSubmit={placeOrder} className="space-y-10">
            <section>
              <div className="mb-6 flex items-center gap-3 border-b border-[#e8e0d6] pb-4">
                <span className="flex h-8 w-8 items-center justify-center bg-brand-dark text-xs text-white">01</span>
                <h2 className="font-display text-2xl">Contact information</h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-[10px] uppercase tracking-wider text-brand-muted">
                  Full name *
                  <input required name="name" value={form.name} onChange={updateField} placeholder="Your full name" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>

                <label className="text-[10px] uppercase tracking-wider text-brand-muted">
                  Email address *
                  <input required type="email" name="email" value={form.email} onChange={updateField} placeholder="you@example.com" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>

                <label className="text-[10px] uppercase tracking-wider text-brand-muted sm:col-span-2">
                  Mobile number *
                  <input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} name="phone" value={form.phone} onChange={updateField} placeholder="10-digit mobile number" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-3 border-b border-[#e8e0d6] pb-4">
                <span className="flex h-8 w-8 items-center justify-center bg-brand-dark text-xs text-white">02</span>
                <h2 className="font-display text-2xl">Delivery address</h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-[10px] uppercase tracking-wider text-brand-muted sm:col-span-2">
                  Street address *
                  <input required name="address" value={form.address} onChange={updateField} placeholder="House no., street, area" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>

                <label className="text-[10px] uppercase tracking-wider text-brand-muted sm:col-span-2">
                  Landmark
                  <input name="landmark" value={form.landmark} onChange={updateField} placeholder="Nearby landmark (optional)" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>

                <label className="text-[10px] uppercase tracking-wider text-brand-muted">
                  City *
                  <input required name="city" value={form.city} onChange={updateField} placeholder="City" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>

                <label className="text-[10px] uppercase tracking-wider text-brand-muted">
                  State *
                  <input required name="state" value={form.state} onChange={updateField} placeholder="State" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>

                <label className="text-[10px] uppercase tracking-wider text-brand-muted sm:col-span-2">
                  PIN code *
                  <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} name="pincode" value={form.pincode} onChange={updateField} placeholder="6-digit PIN code" className="mt-2 w-full border border-[#ded5c9] bg-transparent px-4 py-4 text-sm normal-case tracking-normal text-brand-dark outline-none focus:border-brand-gold" />
                </label>
              </div>
            </section>

            <section>
              <div className="mb-6 flex items-center gap-3 border-b border-[#e8e0d6] pb-4">
                <span className="flex h-8 w-8 items-center justify-center bg-brand-dark text-xs text-white">03</span>
                <h2 className="font-display text-2xl">Payment preference</h2>
              </div>

              <div className="space-y-3">
                <label className={`flex cursor-pointer items-center gap-4 border p-5 ${payment === "cod" ? "border-brand-gold bg-[#f1ece4]" : "border-[#ded5c9]"}`}>
                  <input type="radio" name="payment" value="cod" checked={payment === "cod"} onChange={() => setPayment("cod")} />
                  <Truck size={20} />
                  <span className="flex-1">
                    <span className="block text-sm">Cash on Delivery</span>
                    <span className="mt-1 block text-xs text-brand-muted">Pay when your order arrives</span>
                  </span>
                </label>

                <label className={`flex cursor-pointer items-center gap-4 border p-5 ${payment === "online" ? "border-brand-gold bg-[#f1ece4]" : "border-[#ded5c9]"}`}>
                  <input type="radio" name="payment" value="online" checked={payment === "online"} onChange={() => setPayment("online")} />
                  <CreditCard size={20} />
                  <span className="flex-1">
                    <span className="block text-sm">Online Payment</span>
                    <span className="mt-1 block text-xs text-brand-muted">Gateway integration required before payment</span>
                  </span>
                </label>
              </div>
            </section>

            {error && <p role="alert" className="border border-red-300 bg-red-50 p-4 text-sm text-red-700">{error}</p>}

            <button disabled={placing} type="submit" className="w-full bg-brand-dark px-6 py-5 text-[10px] tracking-[0.2em] text-white transition hover:bg-brand-burgundy disabled:opacity-50">
              {placing ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>

            <p className="text-xs leading-6 text-brand-muted">
              Demo mode: this creates an order record in this browser only. No payment is collected and no real order is sent to a server.
            </p>
          </form>

          <aside className="h-fit border border-[#e8e0d6] bg-[#f3efe8] p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl">Your order</h2>
            <p className="mt-2 text-xs text-brand-muted">{items.length} product line(s)</p>

            <div className="mt-7 space-y-5">
              {items.map((item, index) => (
                <div key={`${item.id}-${item.size}-${index}`} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="h-24 w-20 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg leading-snug">{item.name}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-wider text-brand-muted">
                      Size: {item.size || "N/A"} · Qty: {item.quantity}
                    </p>
                    <p className="mt-2 text-sm">{money(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4 border-t border-[#ded5c9] pt-6 text-sm">
              <div className="flex justify-between">
                <span className="text-brand-muted">Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Estimated shipping</span>
                <span>{shipping === 0 ? "Complimentary" : money(shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-[#ded5c9] pt-5 text-base font-medium">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>

            <div className="mt-7 flex items-start gap-3 border-t border-[#ded5c9] pt-6 text-xs leading-6 text-brand-muted">
              <Lock size={18} className="mt-1 shrink-0" />
              <p>Secure payment processing will be enabled after payment gateway integration.</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
