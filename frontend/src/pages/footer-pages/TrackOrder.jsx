import { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../lib/api";
import {
  ArrowLeft, ArrowRight, Search, Package, Truck,
  CheckCircle2, Clock3, MapPin, CalendarDays, AlertCircle, RefreshCw
} from "lucide-react";

const steps = [
  ["placed", "Order Placed"],
  ["ready_to_ship", "Ready to Ship"],
  ["shipped", "Shipped"],
  ["in_transit", "In Transit"],
  ["out_for_delivery", "Out for Delivery"],
  ["delivered", "Delivered"]
];

function formatDate(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : date.toLocaleString("en-IN", {
        day: "numeric", month: "long", year: "numeric",
        hour: "2-digit", minute: "2-digit"
      });
}

function pretty(value = "") {
  return String(value).replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());
}

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [contact, setContact] = useState("");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleTrack(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const isEmail = contact.includes("@");
      const data = await apiRequest("/shipping/track", {
        method: "POST",
        body: JSON.stringify({
          orderNumber: orderNumber.trim(),
          ...(isEmail ? { email: contact.trim() } : { phone: contact.replace(/\D/g, "") })
        })
      });
      setOrder(data.order);
    } catch (err) {
      setError(err.message || "Order could not be found.");
    } finally {
      setLoading(false);
    }
  }

  const shipment = order?.shipment || {};
  const history = order?.shipmentHistory || [];
  const currentStatus = shipment.status || "pending";
  const activeIndex = steps.findIndex(([key]) => key === currentStatus);

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">
      <section className="border-b border-[#E4DACE]">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24">
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] tracking-[0.16em] text-[#8B7D6D]">
            <ArrowLeft size={14} /> BACK TO HOME
          </Link>
          <div className="mx-auto mt-16 max-w-3xl text-center">
            <p className="text-[10px] tracking-[0.4em] text-[#A17D4F]">LAKHNAVI LIBAAS · ORDER SERVICES</p>
            <h1 className="mt-6 font-display text-5xl leading-tight sm:text-7xl">
              Your order,<br /><span className="italic text-[#A17D4F]">beautifully on its way.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#81766D]">
              Enter your order number and registered contact detail to see verified delivery updates.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="border border-[#E3D9CD] bg-white px-6 py-9 shadow-[0_15px_55px_rgba(7,26,50,0.04)] sm:px-12 sm:py-12">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D9BD91] text-[#A17D4F]">
              <Package size={23} strokeWidth={1.3} />
            </div>
            <p className="mt-6 text-[9px] tracking-[0.35em] text-[#A17D4F]">ORDER LOOKUP</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Track your purchase</h2>
          </div>

          <form onSubmit={handleTrack} className="mx-auto mt-9 max-w-xl space-y-4">
            <label className="block text-[10px] font-semibold tracking-[0.18em] text-[#62594F]">
              ORDER NUMBER
              <input required value={orderNumber} onChange={e => setOrderNumber(e.target.value)}
                placeholder="Example: LL-123456"
                className="mt-2 h-14 w-full border border-[#DCD1C4] bg-[#FCFAF7] px-5 text-sm outline-none focus:border-[#A17D4F]" />
            </label>
            <label className="block text-[10px] font-semibold tracking-[0.18em] text-[#62594F]">
              REGISTERED EMAIL OR MOBILE
              <input required value={contact} onChange={e => setContact(e.target.value)}
                placeholder="Email address or mobile number"
                className="mt-2 h-14 w-full border border-[#DCD1C4] bg-[#FCFAF7] px-5 text-sm outline-none focus:border-[#A17D4F]" />
            </label>
            <button type="submit" disabled={loading}
              className="inline-flex h-14 w-full items-center justify-center gap-3 bg-[#071A32] px-8 text-[10px] font-semibold tracking-[0.2em] text-white hover:bg-[#A17D4F] disabled:opacity-60">
              {loading ? <RefreshCw size={16} className="animate-spin" /> : <Search size={16} />}
              {loading ? "SEARCHING" : "TRACK ORDER"}
            </button>
            {error && <p role="alert" className="border border-red-200 bg-red-50 p-4 text-sm text-red-700"><AlertCircle className="mr-2 inline" size={17} />{error}</p>}
          </form>
        </div>

        {order && (
          <section className="mt-10 border border-[#E3D9CD] bg-white p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD2] pb-7">
              <div>
                <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">ORDER DETAILS</p>
                <h2 className="mt-2 font-display text-3xl">#{order.orderNumber}</h2>
                <p className="mt-2 text-xs text-[#8B8075]">Placed on {formatDate(order.createdAt)}</p>
              </div>
              <span className="border border-[#D9BD91] px-4 py-3 text-[10px] font-semibold tracking-widest text-[#8B704B]">
                {pretty(currentStatus).toUpperCase()}
              </span>
            </div>

            <div className="grid gap-6 border-b border-[#E5DDD2] py-7 sm:grid-cols-2">
              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#A17D4F]">EXPECTED DELIVERY</p>
                <p className="mt-2 flex items-center gap-2 text-sm"><CalendarDays size={16} />{formatDate(shipment.estimatedDelivery)}</p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#A17D4F]">COURIER / TRACKING NUMBER</p>
                <p className="mt-2 text-sm">{shipment.courier || "Not assigned"} · {shipment.awb || "AWB pending"}</p>
                {shipment.trackingUrl && <a className="mt-2 inline-block text-xs text-blue-700 underline" href={shipment.trackingUrl} target="_blank" rel="noreferrer">Open courier tracking</a>}
              </div>
              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#A17D4F]">PAYMENT</p>
                <p className="mt-2 text-sm">{pretty(order.paymentMethod)} · {pretty(order.paymentStatus)}</p>
              </div>
              {order.shippingAddress && (
                <div className="sm:col-span-2">
                  <p className="text-[9px] tracking-[0.2em] text-[#A17D4F]">DELIVERY ADDRESS</p>
                  <p className="mt-2 flex items-start gap-2 text-sm leading-7 text-[#766D64]">
                    <MapPin size={16} className="mt-1 shrink-0" />
                    {[order.shippingAddress.address, order.shippingAddress.city, order.shippingAddress.state, order.shippingAddress.pincode, order.shippingAddress.country].filter(Boolean).join(", ")}
                  </p>
                </div>
              )}
            </div>

            <div className="py-9">
              <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">DELIVERY JOURNEY</p>
              <div className="mt-7 space-y-5">
                {steps.map(([key, label], index) => {
                  const completed = activeIndex >= 0 && index <= activeIndex;
                  return <div key={key} className="flex items-center gap-4">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${completed ? "border-[#A17D4F] bg-[#071A32] text-white" : "border-[#DCD2C6] text-[#B8AA99]"}`}>
                      {completed ? <CheckCircle2 size={17} /> : <Clock3 size={16} />}
                    </div>
                    <span className={`text-sm ${completed ? "font-semibold" : "text-[#A69B8E]"}`}>{label}</span>
                  </div>;
                })}
              </div>
            </div>

            {history.length > 0 && (
              <div className="border-t border-[#E5DDD2] pt-8">
                <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">ORDER UPDATES</p>
                <div className="mt-6 space-y-5">
                  {[...history].reverse().map((event, index) => (
                    <div key={event._id || index} className="flex gap-4">
                      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#A17D4F]" />
                      <div>
                        <p className="text-sm font-medium">{pretty(event.status)}</p>
                        <p className="mt-1 text-xs leading-6 text-[#8B8075]">{event.description}</p>
                        <p className="mt-1 text-[10px] text-[#A17D4F]">{formatDate(event.createdAt)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {order.returnRequest?.status && order.returnRequest.status !== "none" && (
              <div className="mt-7 border-t pt-6 text-sm">
                **Return:** {pretty(order.returnRequest.status)}
              </div>
            )}
            {order.refund?.status && order.refund.status !== "none" && (
              <div className="mt-4 text-sm">**Refund:** {pretty(order.refund.status)} · ₹{order.refund.amount || 0}</div>
            )}
            {order.items?.length > 0 && (
              <div className="mt-8 border-t pt-7">
                <p className="text-[9px] tracking-[0.25em] text-[#A17D4F]">ITEMS IN THIS ORDER</p>
                <div className="mt-5 space-y-4">
                  {order.items.map((item, index) => (
                    <div key={item._id || index} className="flex justify-between gap-4 text-sm">
                      <span>{item.name} × {item.quantity}</span>
                      <span>₹{item.price}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-t pt-4 text-right font-semibold">Total: ₹{order.total}</p>
              </div>
            )}
          </section>
        )}
      </section>

      <section className="bg-[#071A32] px-5 py-16 text-center text-[#F8F5EF] sm:py-20">
        <p className="text-[9px] tracking-[0.35em] text-[#D9BD91]">WE ARE HERE TO HELP</p>
        <h2 className="mt-5 font-display text-3xl sm:text-4xl">Need assistance with your order?</h2>
        <p className="mt-4 text-xs text-white/55">Our customer care team is available from 10:30 AM to 6:30 PM IST.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/919217873328" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#D9BD91] px-7 py-4 text-[10px] tracking-widest text-[#D9BD91]">WHATSAPP US <ArrowRight size={14} /></a>
          <a href="mailto:support@lakhnavilibaas.com" className="inline-flex items-center gap-2 border border-white/30 px-7 py-4 text-[10px] tracking-widest">EMAIL SUPPORT <ArrowRight size={14} /></a>
        </div>
      </section>
    </main>
  );
}
