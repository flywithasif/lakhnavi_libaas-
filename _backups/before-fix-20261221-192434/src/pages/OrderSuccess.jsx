import { Link, useLocation, useParams } from "react-router-dom"
import { CheckCircle2, Package, ArrowRight } from "lucide-react"
import { useState } from "react"

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`

export default function OrderSuccess() {
  const { id } = useParams()
  const location = useLocation()

  const [order] = useState(() => {
    if (location.state?.order) return location.state.order

    try {
      const orders = JSON.parse(
        window.localStorage.getItem("lakhnavi-orders") || "[]"
      )
      return orders.find((item) => item.id === id) || null
    } catch {
      return null
    }
  })

  if (!order) {
    return (
      <main className="min-h-[65vh] bg-brand-ivory px-5 py-24 text-center">
        <h1 className="font-display text-4xl">Order not found</h1>
        <p className="mt-4 text-sm text-brand-muted">This order is not available in this browser.</p>
        <Link to="/shop" className="mt-8 inline-block bg-brand-dark px-8 py-4 text-xs tracking-widest text-white">
          CONTINUE SHOPPING
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-brand-ivory px-5 py-16 md:px-10">
      <div className="mx-auto max-w-3xl border border-[#e8e0d6] bg-[#f8f5ef] px-6 py-12 text-center md:px-14">
        <CheckCircle2 size={54} strokeWidth={1.2} className="mx-auto text-brand-gold" />
        <p className="mt-7 text-[10px] tracking-[0.3em] text-brand-gold">LAKHNAVI LIBAAS</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">Thank you for your order.</h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-brand-muted">
          Your order has been saved in this browser preview. This is not yet a live server confirmation.
        </p>

        <div className="mt-9 border-y border-[#e3dbcf] py-6">
          <p className="text-[10px] uppercase tracking-widest text-brand-muted">Order reference</p>
          <p className="mt-2 text-xl font-medium tracking-wider">{order.id}</p>
          <p className="mt-2 text-xs text-brand-muted">
            {new Date(order.createdAt).toLocaleString("en-IN")}
          </p>
        </div>

        <div className="mt-8 text-left">
          <h2 className="font-display text-2xl">Order summary</h2>
          <div className="mt-5 space-y-4">
            {order.items.map((item, index) => (
              <div key={`${item.id}-${item.size}-${index}`} className="flex items-center gap-4 border-b border-[#e8e0d6] pb-4">
                <img src={item.image} alt={item.name} className="h-20 w-16 object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg">{item.name}</p>
                  <p className="mt-1 text-xs text-brand-muted">Size: {item.size || "N/A"} · Qty: {item.quantity}</p>
                </div>
                <p className="text-sm">{money(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-brand-muted">Subtotal</span><span>{money(order.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-brand-muted">Shipping</span><span>{order.shipping === 0 ? "Complimentary" : money(order.shipping)}</span></div>
            <div className="flex justify-between border-t border-[#e3dbcf] pt-4 text-base font-medium"><span>Total</span><span>{money(order.total)}</span></div>
          </div>
        </div>

        <div className="mt-9 bg-[#f0ebe2] p-5 text-left">
          <div className="flex items-center gap-3">
            <Package size={20} />
            <h3 className="font-display text-xl">Delivery details</h3>
          </div>
          <p className="mt-3 text-sm leading-6">{order.customer.name}</p>
          <p className="text-sm leading-6 text-brand-muted">
            {order.customer.address}{order.customer.landmark ? `, ${order.customer.landmark}` : ""}
            , {order.customer.city}, {order.customer.state} - {order.customer.pincode}
          </p>
          <p className="mt-2 text-xs text-brand-muted">{order.customer.phone} · {order.customer.email}</p>
          <p className="mt-3 text-xs text-brand-muted">
            Payment preference: {order.paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment (not processed)"}
          </p>
        </div>

        <Link to="/shop" className="mt-9 inline-flex items-center gap-3 bg-brand-dark px-8 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-brand-burgundy">
          CONTINUE SHOPPING <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  )
}
