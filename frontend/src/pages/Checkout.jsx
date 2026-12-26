import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowLeft, MapPin, LocateFixed, Search, CheckCircle2,
  ShieldCheck, Truck, CreditCard, Lock, LoaderCircle
} from "lucide-react"
import { useCart } from "../context/CartContext"
import { apiRequest } from "../lib/api"

const initialForm = {
  name: "", email: "", phone: "", pincode: "",
  address: "", landmark: "", city: "", state: ""
}

const money = value =>
  `â‚¹${Number(value || 0).toLocaleString("en-IN")}`

function mapAddress(address = {}) {
  return {
    address: [
      address.house_number,
      address.road || address.pedestrian || address.neighbourhood
    ].filter(Boolean).join(", "),
    landmark: address.suburb || address.neighbourhood || "",
    city: address.city || address.town || address.village || address.county || "",
    state: address.state || "",
    pincode: address.postcode || ""
  }
}

function loadRazorpayCheckout() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Unable to load Razorpay checkout. Please try again."));
    document.body.appendChild(script);
  });
}

export default function Checkout() {
  const { items, clearCart } = useCart()
  const navigate = useNavigate()
  const searchRef = useRef(null)

  const [form, setForm] = useState(initialForm)
  const [payment, setPayment] = useState("cod")
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [suggestions, setSuggestions] = useState([])
  const [searching, setSearching] = useState(false)
  const [locating, setLocating] = useState(false)
  const [locationMessage, setLocationMessage] = useState("")
  const [selectedLocation, setSelectedLocation] = useState(false)
  const [pincodeLoading, setPincodeLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [couponInput, setCouponInput] = useState("")
  const [coupon, setCoupon] = useState(null)
  const [couponBusy, setCouponBusy] = useState(false)
  const [couponMessage, setCouponMessage] = useState("")

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity, 0
  )
  const shipping = subtotal >= 2999 || subtotal === 0 ? 0 : 99
  const discountAmount = coupon ? Math.min(Number(coupon.discount || 0), subtotal) : 0
  const total = Math.max(0, subtotal - discountAmount + shipping)

  function updateField(event) {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
    setError("")
  }

  async function reverseGeocode(lat, lon) {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
      { headers: { "Accept-Language": "en" } }
    )
    if (!response.ok) throw new Error("Address lookup failed")
    return response.json()
  }

  function applyAddress(data) {
    const mapped = mapAddress(data.address)
    setForm(previous => ({
      ...previous,
      ...mapped,
      address: mapped.address || previous.address,
      landmark: mapped.landmark || previous.landmark,
      city: mapped.city || previous.city,
      state: mapped.state || previous.state,
      pincode: mapped.pincode || previous.pincode
    }))
    setSearch(data.display_name || "")
    setSuggestions([])
    setShowSuggestions(false)
    setSelectedLocation(true)
    setLocationMessage("Location selected. You can edit all address fields.")
  }

  async function detectLocation() {
    if (!navigator.geolocation) {
      setLocationMessage("Location is not supported by this browser.")
      return
    }

    setLocating(true)
    setLocationMessage("Finding your current location...")

    navigator.geolocation.getCurrentPosition(
      async position => {
        try {
          const data = await reverseGeocode(
            position.coords.latitude,
            position.coords.longitude
          )
          applyAddress(data)
          setLocationMessage("Your current location has been added. Please verify it.")
        } catch {
          setLocationMessage("Could not convert location into an address. Search manually.")
        } finally {
          setLocating(false)
        }
      },
      error => {
        setLocating(false)
        setLocationMessage(
          error.code === 1
            ? "Location permission denied. Please allow location or search your address."
            : "Unable to detect location. Please search your address."
        )
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    )
  }

  // Ask for location when checkout opens; browser permission is required.
  useEffect(() => {
    detectLocation()
  }, [])

  // Indian address search suggestions.
  useEffect(() => {
    if (search.trim().length < 3) {
      setSuggestions([])
      return
    }

    let cancelled = false
    const timer = setTimeout(async () => {
      setSearching(true)
      try {
        const params = new URLSearchParams({
          q: `${search}, India`,
          format: "jsonv2",
          addressdetails: "1",
          countrycodes: "in",
          limit: "6"
        })
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?${params}`,
          { headers: { "Accept-Language": "en" } }
        )
        const data = await response.json()
        if (!cancelled) {
          setSuggestions(Array.isArray(data) ? data : [])
          setShowSuggestions(true)
        }
      } catch {
        if (!cancelled) setSuggestions([])
      } finally {
        if (!cancelled) setSearching(false)
      }
    }, 500)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [search])

  // India PIN code lookup for city and state.
  useEffect(() => {
    if (!/^[0-9]{6}$/.test(form.pincode)) return

    let cancelled = false
    setPincodeLoading(true)

    fetch(`https://api.postalpincode.in/pincode/${form.pincode}`)
      .then(response => response.json())
      .then(data => {
        if (cancelled || data?.[0]?.Status !== "Success") return
        const office = data[0].PostOffice?.[0]
        if (!office) return

        setForm(previous => ({
          ...previous,
          city: office.District || previous.city,
          state: office.State || previous.state
        }))
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setPincodeLoading(false)
      })

    return () => { cancelled = true }
  }, [form.pincode])

  async function applyCoupon(event) {
    event.preventDefault()
    if (!couponInput.trim() || couponBusy) return
    setCouponBusy(true)
    setCouponMessage("")
    try {
      const data = await apiRequest("/discounts/validate", {
        method: "POST",
        body: JSON.stringify({ code: couponInput.trim().toUpperCase(), subtotal })
      })
      if (!data.valid) throw new Error(data.message || "Coupon invalid hai.")
      setCoupon({
        code: data.code,
        title: data.title,
        discount: Number(data.discount || 0)
      })
      setCouponInput(data.code)
      setCouponMessage(data.message || "Coupon applied successfully.")
    } catch (e) {
      setCoupon(null)
      setCouponMessage(e.message || "Coupon apply nahi hua.")
    } finally { setCouponBusy(false) }
  }

  function removeCoupon() {
    setCoupon(null)
    setCouponInput("")
    setCouponMessage("Coupon removed.")
  }
  async function placeOrder(event) {
    event.preventDefault();
    if (!items.length || placing) return;

    setPlacing(true);
    setError("");

    try {
      const payload = {
        customer: {
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.replace(/\\D/g, "")
        },
        shippingAddress: {
          address: form.address.trim(),
          landmark: form.landmark.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          pincode: form.pincode.trim()
        },
        items: items.map(item => ({
          productId: String(item.id),
          quantity: Number(item.quantity),
          size: String(item.size || "")
        })),
        paymentMethod: payment === "online" ? "razorpay" : "cod",
        couponCode: coupon?.code || ""
      };

      const result = await apiRequest("/orders", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      if (payment === "cod") {
        const order = {
          id: result.orderId,
          orderNumber: result.orderNumber,
          createdAt: new Date().toISOString(),
          customer: { ...form },
          items: items.map(item => ({ ...item })),
          subtotal: Number(result.subtotal ?? total),
          shipping: Number(result.shipping ?? shipping),
          discount: Number(result.discount ?? discountAmount),
          total: Number(result.total),
          paymentMethod: "cod",
          paymentStatus: "pending",
          status: "placed"
        };
        clearCart();
        navigate(`/order-success/${result.orderId}`, { state: { order } });
        return;
      }

      if (!result.keyId || !result.razorpayOrderId || !result.amount) {
        throw new Error("Razorpay order details are incomplete. Please contact support.");
      }

      await loadRazorpayCheckout();

      const options = {
        key: result.keyId,
        amount: result.amount,
        currency: result.currency || "INR",
        name: "Lakhnavi Libaas",
        description: `Order ${result.orderNumber}`,
        order_id: result.razorpayOrderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone
        },
        notes: {
          orderNumber: result.orderNumber
        },
        theme: { color: "#071A32" },
        modal: {
          ondismiss: () => setPlacing(false)
        },
        handler: async response => {
          try {
            const verified = await apiRequest("/orders/verify-payment", {
              method: "POST",
              body: JSON.stringify(response)
            });

            const order = {
              id: verified.orderId || result.orderId,
              orderNumber: verified.orderNumber || result.orderNumber,
              createdAt: new Date().toISOString(),
              customer: { ...form },
              items: items.map(item => ({ ...item })),
              subtotal: Number(result.subtotal ?? subtotal),
              shipping: Number(result.shipping ?? shipping),
              discount: Number(result.discount ?? discountAmount),
              total: Number(result.total ?? Number(result.amount) / 100),
              paymentMethod: "razorpay",
              paymentStatus: "paid",
              status: "confirmed"
            };

            clearCart();
            navigate(`/order-success/${order.id}`, { state: { order } });
          } catch (verificationError) {
            setError(verificationError.message || "Payment verification failed. Please contact support with your order number: " + result.orderNumber);
            setPlacing(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", response => {
        setError(response?.error?.description || "Payment failed. Your cart is safe. Please try again.");
        setPlacing(false);
      });
      razorpay.open();
    } catch (e) {
      setError(e.message || "Unable to place order. Please try again.");
      setPlacing(false);
    }
  }

  const inputClass = "mt-1.5 w-full rounded-lg border border-[#ded5c9] bg-white px-3.5 py-3 text-sm text-[#25211d] outline-none transition focus:border-[#8b5960] focus:ring-2 focus:ring-[#8b5960]/10 placeholder:text-[#aaa29a]"
  const labelClass = "block text-[11px] font-medium text-[#615950]"

  if (!items.length) {
    return (
      <main className="min-h-[65vh] bg-brand-ivory px-5 py-24 text-center">
        <h1 className="font-display text-4xl">Your bag is waiting</h1>
        <p className="mt-4 text-sm text-brand-muted">Add something beautiful before checkout.</p>
        <Link to="/shop" className="mt-8 inline-flex bg-brand-dark px-8 py-4 text-xs tracking-widest text-white">
          EXPLORE COLLECTION
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#faf8f5] px-4 py-6 md:px-8 md:py-9">
      <div className="mx-auto max-w-[1160px]">
        <Link to="/cart" className="inline-flex items-center gap-2 text-[10px] tracking-widest text-[#756d64] hover:text-brand-burgundy">
          <ArrowLeft size={14} /> BACK TO BAG
        </Link>

        <div className="mb-7 mt-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[9px] tracking-[0.28em] text-brand-gold">LAKHNAVI LIBAAS</p>
            <h1 className="mt-1 font-display text-4xl text-[#25211d] md:text-5xl">Checkout</h1>
            <p className="mt-2 text-xs text-[#817970]">A beautiful choice, delivered to your doorstep.</p>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[#817970]">
            <ShieldCheck size={16} className="text-brand-burgundy" />
            Guest checkout Â· No account needed
          </div>
        </div>

        <form onSubmit={placeOrder} className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="space-y-4">

            {/* CONTACT */}
            <section className="rounded-xl border border-[#e9e2d9] bg-white p-4 md:p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-dark text-[10px] text-white">01</span>
                <div>
                  <h2 className="text-sm font-semibold text-[#29241f]">Contact details</h2>
                  <p className="text-[10px] text-[#91877d]">Weâ€™ll use these details for order updates.</p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className={labelClass}>Full name *
                  <input required name="name" value={form.name} onChange={updateField} placeholder="Enter your full name" className={inputClass} />
                </label>
                <label className={labelClass}>Email address *
                  <input required type="email" name="email" value={form.email} onChange={updateField} placeholder="you@example.com" className={inputClass} />
                </label>
                <label className={`${labelClass} sm:col-span-2`}>Mobile number *
                  <div className="mt-1.5 flex rounded-lg border border-[#ded5c9] bg-white focus-within:border-[#8b5960]">
                    <span className="flex items-center border-r border-[#e9e2d9] px-3 text-sm text-[#746b62]">+91</span>
                    <input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} name="phone" value={form.phone} onChange={updateField} placeholder="10-digit mobile number" className="min-w-0 flex-1 rounded-r-lg px-3 py-3 text-sm text-[#25211d] outline-none" />
                  </div>
                </label>
              </div>
            </section>

            {/* ADDRESS */}
            <section className="rounded-xl border border-[#e9e2d9] bg-white p-4 md:p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-dark text-[10px] text-white">02</span>
                <div>
                  <h2 className="text-sm font-semibold text-[#29241f]">Delivery address</h2>
                  <p className="text-[10px] text-[#91877d]">Find your location or enter your address manually.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={detectLocation}
                disabled={locating}
                className="mb-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#e4c9c7] bg-[#fbf3f1] px-4 py-3 text-xs font-semibold text-brand-burgundy transition hover:bg-[#f2dfdc] disabled:opacity-60"
              >
                {locating ? <LoaderCircle size={16} className="animate-spin" /> : <LocateFixed size={16} />}
                {locating ? "Detecting your location..." : "USE MY CURRENT LOCATION"}
              </button>

              {locationMessage && (
                <p className="mb-3 flex items-start gap-2 text-[10px] leading-5 text-[#756d64]">
                  <MapPin size={13} className="mt-0.5 shrink-0 text-brand-burgundy" />
                  {locationMessage}
                </p>
              )}

              <label className={labelClass}>Search your area, building or locality
                <div className="relative mt-1.5" ref={searchRef}>
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#938a80]" />
                  <input
                    value={search}
                    onChange={event => {
                      setSearch(event.target.value)
                      setSelectedLocation(false)
                    }}
                    onFocus={() => suggestions.length && setShowSuggestions(true)}
                    placeholder="Try: Sector 56, Gurugram"
                    className={`${inputClass} mt-0 pl-9 pr-10`}
                    autoComplete="off"
                  />
                  {searching && <LoaderCircle size={16} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-brand-burgundy" />}
                  {showSuggestions && suggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full z-30 mt-1 max-h-64 overflow-y-auto rounded-lg border border-[#e9e2d9] bg-white shadow-xl">
                      {suggestions.map(result => (
                        <button
                          type="button"
                          key={result.place_id}
                          onClick={() => applyAddress(result)}
                          className="flex w-full items-start gap-3 border-b border-[#f0ece7] px-3 py-3 text-left text-xs text-[#4c443d] transition last:border-0 hover:bg-[#fbf3f1]"
                        >
                          <MapPin size={15} className="mt-0.5 shrink-0 text-brand-burgundy" />
                          <span>{result.display_name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </label>

              {selectedLocation && (
                <p className="mt-2 flex items-center gap-1.5 text-[10px] text-green-700">
                  <CheckCircle2 size={13} /> Location selected. Please check the details below.
                </p>
              )}

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className={`${labelClass} sm:col-span-2`}>Flat, house no., building, street *
                  <input required name="address" value={form.address} onChange={updateField} placeholder="House / flat number, street name" className={inputClass} />
                </label>

                <label className={labelClass}>Area / landmark
                  <input name="landmark" value={form.landmark} onChange={updateField} placeholder="Locality or nearby landmark" className={inputClass} />
                </label>

                <label className={labelClass}>PIN code *
                  <div className="relative">
                    <input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} name="pincode" value={form.pincode} onChange={updateField} placeholder="6-digit PIN code" className={inputClass} />
                    {pincodeLoading && <LoaderCircle size={15} className="absolute right-3 top-4 animate-spin text-brand-burgundy" />}
                  </div>
                </label>

                <label className={labelClass}>City / District *
                  <input required name="city" value={form.city} onChange={updateField} placeholder="City" className={inputClass} />
                </label>

                <label className={labelClass}>State *
                  <input required name="state" value={form.state} onChange={updateField} placeholder="State" className={inputClass} />
                </label>
              </div>
              <p className="mt-3 text-[9px] leading-4 text-[#938a80]">All address fields are editable. Please verify your house number and PIN code before continuing.</p>
            </section>

            {/* PAYMENT */}
            <section className="rounded-xl border border-[#e9e2d9] bg-white p-4 md:p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-dark text-[10px] text-white">03</span>
                <h2 className="text-sm font-semibold text-[#29241f]">Payment preference</h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 transition ${payment === "cod" ? "border-brand-burgundy bg-[#fbf3f1]" : "border-[#e9e2d9] hover:border-[#c9b8ad]"}`}>
                  <input type="radio" name="payment" checked={payment === "cod"} onChange={() => setPayment("cod")} />
                  <Truck size={18} className="text-brand-burgundy" />
                  <span><span className="block text-xs font-semibold">Cash on Delivery</span><span className="mt-1 block text-[10px] text-[#8d837a]">Pay when delivered</span></span>
                </label>
                <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3.5 transition ${payment === "online" ? "border-brand-burgundy bg-[#fbf3f1]" : "border-[#e9e2d9] hover:border-[#c9b8ad]"}`}>
                  <input type="radio" name="payment" checked={payment === "online"} onChange={() => setPayment("online")} />
                  <CreditCard size={18} className="text-brand-burgundy" />
                  <span><span className="block text-xs font-semibold">Online Payment</span><span className="mt-1 block text-[10px] text-[#8d837a]">Preview only Â· Not connected</span></span>
                </label>
              </div>
            </section>

            {/* COUPON */}
            <section className="rounded-xl border border-[#e9e2d9] bg-white p-4 md:p-5">
              <h2 className="mb-3 text-sm font-semibold text-[#29241f]">Apply discount coupon</h2>
              <div className="flex flex-wrap gap-2">
                <input
                  value={couponInput}
                  onChange={event => setCouponInput(event.target.value.toUpperCase())}
                  disabled={!!coupon}
                  placeholder="Enter coupon code"
                  className="min-w-0 flex-1 rounded-lg border border-[#ded5c9] px-3 py-3 text-sm uppercase outline-none focus:border-[#8b5960]"
                />
                {coupon
                  ? <button type="button" onClick={removeCoupon} className="rounded-lg border border-[#8b5960] px-4 py-3 text-xs font-semibold text-[#8b5960]">REMOVE</button>
                  : <button type="submit" disabled={couponBusy || !couponInput.trim()} className="rounded-lg bg-brand-dark px-5 py-3 text-xs font-semibold text-white disabled:opacity-50">{couponBusy ? "CHECKING..." : "APPLY"}</button>}
              </div>
              {couponMessage && <p className={`mt-2 text-[11px] ${coupon ? "text-green-700" : "text-[#8b5960]"}`}>{couponMessage}</p>}
              {coupon && <p className="mt-2 text-[11px] text-green-700">Applied: {coupon.code} · Saving {money(discountAmount)}</p>}
            </section>
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}

            <button type="submit" disabled={placing} className="w-full rounded-lg bg-brand-dark px-5 py-4 text-xs font-semibold tracking-[0.15em] text-white transition hover:bg-brand-burgundy disabled:cursor-not-allowed disabled:opacity-50">
              {placing ? "PLEASE WAIT..." : "CONTINUE â€” PLACE ORDER"}
            </button>
            <p className="text-center text-[9px] text-[#948b82]">Frontend preview only Â· No payment will be collected.</p>
          </div>

          {/* ORDER SUMMARY */}
          <aside className="h-fit overflow-hidden rounded-xl border border-[#e9e2d9] bg-white lg:sticky lg:top-6">
            <div className="bg-brand-dark px-5 py-4 text-white">
              <p className="text-[8px] tracking-[0.2em] text-[#f1d9d4]">LAKHNAVI LIBAAS</p>
              <h2 className="mt-1 font-display text-2xl">Your Order</h2>
            </div>
            <div className="p-5">
              <p className="text-[10px] text-[#8c837a]">{items.reduce((n, item) => n + item.quantity, 0)} item(s) in your bag</p>
              <div className="mt-4 space-y-4">
                {items.map((item, index) => (
                  <div key={`${item.id}-${item.size}-${index}`} className="flex gap-3">
                    <img src={item.image} alt={item.name} className="h-20 w-16 rounded-md bg-[#f2eee8] object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base leading-snug">{item.name}</p>
                      <p className="mt-1 text-[9px] text-[#8c837a]">Size: {item.size || "N/A"} Â· Qty: {item.quantity}</p>
                      <p className="mt-2 text-xs font-semibold">{money(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 border-t border-dashed border-[#e5ded5] pt-5 text-xs">
                <div className="flex justify-between"><span className="text-[#817970]">Subtotal</span><span>{money(subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-[#817970]">Shipping</span><span>{shipping === 0 ? "Complimentary" : money(shipping)}</span></div>
                {discountAmount > 0 && <div className="flex justify-between text-green-700"><span>Coupon ({coupon.code})</span><span>-{money(discountAmount)}</span></div>}
                <div className="flex justify-between border-t border-[#e9e2d9] pt-4 text-base font-semibold"><span>Total</span><span>{money(total)}</span></div>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg bg-[#f8f5ef] p-3 text-[10px] leading-5 text-[#817970]">
                <Lock size={14} className="mt-0.5 shrink-0 text-brand-burgundy" />
                <p>Your order is securely processed. Online payments are verified by Razorpay.</p>
              </div>
              <Link to="/cart" className="mt-4 block text-center text-[10px] text-brand-burgundy hover:underline">Edit shopping bag</Link>
            </div>
          </aside>
        </form>
      </div>
    </main>
  )
}

