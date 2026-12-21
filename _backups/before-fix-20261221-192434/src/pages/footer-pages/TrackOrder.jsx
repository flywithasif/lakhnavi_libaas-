import { useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowLeft, ArrowRight, Search, Package, Truck, CheckCircle2,
  Clock3, MapPin, CalendarDays, AlertCircle, RefreshCw
} from "lucide-react"

const steps = ["Order Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"]

function getStep(status = "") {
  const value = status.toLowerCase()

  if (value.includes("deliver")) return 4
  if (value.includes("out for")) return 3
  if (value.includes("ship") || value.includes("transit")) return 2
  if (value.includes("process") || value.includes("confirm")) return 1
  return 0
}

function formatDate(value) {
  if (!value) return "Not available"
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
}

export default function TrackOrder() {
  const [query, setQuery] = useState("")
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [searched, setSearched] = useState(false)

  const handleTrack = async (e) => {
    e.preventDefault()

    const value = query.trim()
    if (!value) {
      setError("Please enter your Order ID, email or mobile number.")
      return
    }

    setLoading(true)
    setError("")
    setOrder(null)
    setSearched(true)

    try {
      const endpoint = import.meta.env.VITE_ORDER_TRACKING_ENDPOINT || "/api/orders/track"

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: value })
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.message || data.error || (
          response.status === 404
            ? "No order was found with these details."
            : "We could not retrieve your order. Please try again."
        ))
      }

      const result = data.order || data.data?.order || data.data || data

      if (!result || (!result.orderId && !result._id && !result.status)) {
        throw new Error(data.message || "Order details could not be found.")
      }

      setOrder(result)
    } catch (err) {
      setError(
        err.message?.includes("Failed to fetch")
          ? "Unable to connect to the order tracking service. Please try again later."
          : err.message || "Something went wrong. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  const status = order?.status || "Order Placed"
  const activeStep = getStep(status)
  const events = Array.isArray(order?.events) ? order.events : []

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">

      {/* Header */}
      <section className="border-b border-[#E4DACE]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24">
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] tracking-[0.16em] text-[#8B7D6D] hover:text-[#A17D4F]">
            <ArrowLeft size={14} /> BACK TO HOME
          </Link>

          <div className="mx-auto mt-16 max-w-3xl text-center">
            <p className="text-[10px] tracking-[0.4em] text-[#A17D4F]">LAKHNAVI LIBAAS · ORDER SERVICES</p>
            <h1 className="mt-6 font-display text-5xl leading-tight sm:text-7xl">
              Your order,<br /><span className="italic text-[#A17D4F]">beautifully on its way.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#81766D]">
              Every order has a journey. Enter one of your order details below to discover its latest status.
            </p>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="border border-[#E3D9CD] bg-white px-6 py-9 shadow-[0_15px_55px_rgba(7,26,50,0.04)] sm:px-12 sm:py-12">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D9BD91] text-[#A17D4F]">
              <Package size={23} strokeWidth={1.3} />
            </div>
            <p className="mt-6 text-[9px] tracking-[0.35em] text-[#A17D4F]">ORDER LOOKUP</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Track your purchase</h2>
            <p className="mt-3 text-xs leading-6 text-[#8B8075]">
              Enter any ONE of the details associated with your order.
            </p>
          </div>

          <form onSubmit={handleTrack} className="mx-auto mt-9 max-w-xl">
            <label htmlFor="order-query" className="mb-3 block text-[10px] font-semibold tracking-[0.18em] text-[#62594F]">
              ORDER ID / EMAIL ADDRESS / MOBILE NUMBER
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="order-query"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setError("")
                }}
                placeholder="Order ID / Email Address / Mobile Number"
                autoComplete="on"
                className="h-14 min-w-0 flex-1 border border-[#DCD1C4] bg-[#FCFAF7] px-5 text-sm text-[#071A32] outline-none transition placeholder:text-[#B2A79A] focus:border-[#A17D4F]"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-14 items-center justify-center gap-3 bg-[#071A32] px-8 text-[10px] font-semibold tracking-[0.2em] text-white transition hover:bg-[#A17D4F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? <RefreshCw size={16} className="animate-spin" /> : <Search size={16} />}
                {loading ? "SEARCHING" : "TRACK ORDER"}
              </button>
            </div>

            <p className="mt-4 text-[10px] leading-6 text-[#9A8E81]">
              Use the email or mobile number provided when placing your order.
            </p>

            {error && (
              <div role="alert" className="mt-6 flex items-start gap-3 border border-[#E8C9C3] bg-[#FFF7F5] p-4 text-sm text-[#9A4438]">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </form>
        </div>

        {/* Result */}
        {order && (
          <section className="mt-10 border border-[#E3D9CD] bg-white p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-5 border-b border-[#E5DDD2] pb-7 sm:flex-row sm:items-center">
              <div>
                <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">ORDER DETAILS</p>
                <h2 className="mt-2 font-display text-3xl">
                  #{order.orderId || order._id}
                </h2>
                <p className="mt-2 text-xs text-[#8B8075]">
                  Placed on {formatDate(order.createdAt || order.orderDate)}
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 border border-[#D9BD91] px-4 py-3 text-[10px] font-semibold tracking-widest text-[#8B704B]">
                <span className="h-2 w-2 rounded-full bg-[#A17D4F]" />
                {status.toUpperCase()}
              </span>
            </div>

            <div className="grid gap-6 border-b border-[#E5DDD2] py-7 sm:grid-cols-2">
              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#A17D4F]">EXPECTED DELIVERY</p>
                <p className="mt-2 flex items-center gap-2 text-sm">
                  <CalendarDays size={16} className="text-[#A17D4F]" />
                  {formatDate(order.estimatedDelivery || order.expectedDelivery)}
                </p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#A17D4F]">TRACKING NUMBER</p>
                <p className="mt-2 text-sm">{order.trackingNumber || "Not available yet"}</p>
              </div>
              {order.shippingAddress && (
                <div className="sm:col-span-2">
                  <p className="text-[9px] tracking-[0.2em] text-[#A17D4F]">DELIVERY ADDRESS</p>
                  <p className="mt-2 flex items-start gap-2 text-sm leading-7 text-[#766D64]">
                    <MapPin size={16} className="mt-1 shrink-0 text-[#A17D4F]" />
                    {typeof order.shippingAddress === "string"
                      ? order.shippingAddress
                      : [order.shippingAddress.address, order.shippingAddress.city, order.shippingAddress.state, order.shippingAddress.pincode].filter(Boolean).join(", ")}
                  </p>
                </div>
              )}
            </div>

            <div className="py-9">
              <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">DELIVERY JOURNEY</p>
              <div className="mt-8 grid grid-cols-5 gap-2">
                {steps.map((step, index) => {
                  const completed = index <= activeStep
                  return (
                    <div key={step} className="text-center">
                      <div className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full border ${completed ? "border-[#A17D4F] bg-[#071A32] text-white" : "border-[#DCD2C6] text-[#B8AA99]"}`}>
                        {completed ? <CheckCircle2 size={17} /> : <Clock3 size={16} />}
                      </div>
                      <p className={`mt-3 text-[9px] leading-4 sm:text-[10px] ${completed ? "font-semibold text-[#071A32]" : "text-[#A69B8E]"}`}>
                        {step}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            {events.length > 0 && (
              <div className="border-t border-[#E5DDD2] pt-8">
                <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">ORDER UPDATES</p>
                <div className="mt-6 space-y-5">
                  {events.map((event, index) => (
                    <div key={event._id || index} className="flex gap-4">
                      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#A17D4F]" />
                      <div>
                        <p className="text-sm font-medium">{event.status || event.title}</p>
                        <p className="mt-1 text-xs leading-6 text-[#8B8075]">{event.description || event.message}</p>
                        <p className="mt-1 text-[10px] text-[#A17D4F]">{formatDate(event.date || event.createdAt)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(order.items) && order.items.length > 0 && (
              <div className="border-t border-[#E5DDD2] pt-8">
                <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">ITEMS IN THIS ORDER</p>
                <div className="mt-5 space-y-4">
                  {order.items.map((item, index) => (
                    <div key={item._id || index} className="flex justify-between gap-4 text-sm">
                      <span>{item.name || item.title || item.product?.name || "Product"} × {item.quantity || 1}</span>
                      {item.price != null && <span>₹{item.price}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {searched && !order && !error && loading === false && (
          <p className="mt-6 text-center text-sm text-[#81766D]">No order details available.</p>
        )}
      </section>

      {/* Help */}
      <section className="bg-[#071A32] px-5 py-16 text-center text-[#F8F5EF] sm:py-20">
        <p className="text-[9px] tracking-[0.35em] text-[#D9BD91]">WE ARE HERE TO HELP</p>
        <h2 className="mt-5 font-display text-3xl sm:text-4xl">Need assistance with your order?</h2>
        <p className="mt-4 text-xs text-white/55">Our customer care team is available from 10:30 AM to 6:30 PM IST.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/919217873328" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#D9BD91] px-7 py-4 text-[10px] tracking-widest text-[#D9BD91] transition hover:bg-[#D9BD91] hover:text-[#071A32]">
            WHATSAPP US <ArrowRight size={14} />
          </a>
          <a href="mailto:support@lakhnavilibaas.com" className="inline-flex items-center gap-2 border border-white/30 px-7 py-4 text-[10px] tracking-widest transition hover:border-white">
            EMAIL SUPPORT <ArrowRight size={14} />
          </a>
        </div>
      </section>
    </main>
  )
}

