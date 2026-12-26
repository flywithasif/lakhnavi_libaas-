import { Link, useLocation, useParams } from "react-router-dom"
import { CheckCircle2, Package, ArrowRight, CreditCard, ShieldCheck } from "lucide-react"

const money = (value) => String.fromCharCode(0x20B9) + Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })

export default function OrderSuccess() {
  const { id } = useParams()
  const location = useLocation()
  const order = location.state?.order || null

  if (!order) {
    return (
      <main className="min-h-[65vh] bg-brand-ivory px-5 py-24 text-center">
        <Package size={42} strokeWidth={1.2} className="mx-auto text-brand-gold" />
        <h1 className="mt-6 font-display text-4xl">Order details unavailable</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-brand-muted">
          We couldn't load the order summary in this session. If you placed an order, please check your confirmation email or contact support with this reference.
        </p>
        <p className="mt-4 text-xs tracking-wider text-brand-muted">REFERENCE: {id}</p>
        <Link to="/shop" className="mt-8 inline-block bg-brand-dark px-8 py-4 text-xs tracking-widest text-white">CONTINUE SHOPPING</Link>
      </main>
    )
  }

  const customer = order.customer || {}
  const items = Array.isArray(order.items) ? order.items : []
  const paid = order.paymentStatus === "paid"
  const paymentLabel = order.paymentMethod === "cod" ? "Cash on Delivery" : "Razorpay / Online Payment"
  const orderReference = order.orderNumber || order.id || id
  const createdAt = order.createdAt ? new Date(order.createdAt) : null

  return (
    <main className="min-h-screen bg-brand-ivory px-5 py-16 md:px-10">
      <div className="mx-auto max-w-3xl border border-[#e8e0d6] bg-[#f8f5ef] px-6 py-12 text-center md:px-14">
        <CheckCircle2 size={54} strokeWidth={1.2} className="mx-auto text-brand-gold" />
        <p className="mt-7 text-[10px] tracking-[0.3em] text-brand-gold">LAKHNAVI LIBAAS</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">Thank you for your order.</h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-brand-muted">
          {paid ? "Your payment has been verified and your order is confirmed." : "Your order has been placed successfully. We?ll keep you updated as it moves forward."}
        </p>

        <div className="mt-9 border-y border-[#e3dbcf] py-6">
          <p className="text-[10px] uppercase tracking-widest text-brand-muted">Order number</p>
          <p className="mt-2 text-xl font-medium tracking-wider">{orderReference}</p>
          {createdAt && !Number.isNaN(createdAt.getTime()) && <p className="mt-2 text-xs text-brand-muted">{createdAt.toLocaleString("en-IN")}</p>}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className={`inline-flex items-center gap-2 px-3 py-2 ${paid ? "bg-[#e7eee5] text-[#315b3d]" : "bg-[#f1e9dc] text-[#785a2c]"}`}>
              <ShieldCheck size={14} /> Payment {paid ? "Paid" : "Pending"}
            </span>
            <span className="inline-flex items-center gap-2 bg-[#eee9e1] px-3 py-2 text-brand-dark"><CreditCard size={14} /> {paymentLabel}</span>
          </div>
        </div>

        <div className="mt-8 text-left">
          <h2 className="font-display text-2xl">Order summary</h2>
          <div className="mt-5 space-y-4">
            {items.map((item, index) => (
              <div key={`${item.id || item.productId || item.name}-${item.size || "na"}-${index}`} className="flex items-center gap-4 border-b border-[#e8e0d6] pb-4">
                {item.image ? <img src={item.image} alt={item.name || "Order item"} className="h-20 w-16 object-cover" /> : <div className="flex h-20 w-16 items-center justify-center bg-[#eee9e1]"><Package size={20} className="text-brand-muted" /></div>}
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg">{item.name || "Product"}</p>
                  <p className="mt-1 text-xs text-brand-muted">Size: {item.size || "N/A"} ? Qty: {item.quantity || 1}</p>
                </div>
                <p className="text-sm">{money(Number(item.price || 0) * Number(item.quantity || 1))}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-3 text-sm">
            {order.subtotal != null && <div className="flex justify-between"><span className="text-brand-muted">Subtotal</span><span>{money(order.subtotal)}</span></div>}
            {order.shipping != null && <div className="flex justify-between"><span className="text-brand-muted">Shipping</span><span>{Number(order.shipping) === 0 ? "Complimentary" : money(order.shipping)}</span></div>}
            {Number(order.discount || 0) > 0 && <div className="flex justify-between text-green-700"><span>Discount</span><span>-{money(order.discount)}</span></div>}
            <div className="flex justify-between border-t border-[#e3dbcf] pt-4 text-base font-medium"><span>Total payable</span><span>{money(order.total)}</span></div>
          </div>
        </div>

        <div className="mt-9 bg-[#f0ebe2] p-5 text-left">
          <div className="flex items-center gap-3"><Package size={20} /><h3 className="font-display text-xl">Delivery details</h3></div>
          <p className="mt-3 text-sm leading-6">{customer.name || "Customer"}</p>
          <p className="text-sm leading-6 text-brand-muted">
            {[customer.address, customer.landmark, customer.city, customer.state].filter(Boolean).join(", ")}
            {customer.pincode ? ` - ${customer.pincode}` : ""}
          </p>
          <p className="mt-2 text-xs text-brand-muted">{[customer.phone, customer.email].filter(Boolean).join(" ? ")}</p>
          <p className="mt-3 text-xs text-brand-muted">Payment method: {paymentLabel}</p>
        </div>

        <Link to="/shop" className="mt-9 inline-flex items-center gap-3 bg-brand-dark px-8 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-brand-burgundy">
          CONTINUE SHOPPING <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  )
}
