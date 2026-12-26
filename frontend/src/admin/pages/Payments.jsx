import { useCallback, useEffect, useMemo, useState } from "react"
import { RefreshCw, Search, IndianRupee, CreditCard, Clock3, RotateCcw, ShieldCheck } from "lucide-react"
import { apiRequest } from "../../lib/api"

const money = value => "?" + Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })
const dateText = value => value ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "?"

function Metric({ title, value, note, Icon }) {
  return <div className="rounded-xl border border-[#ECE7DE] bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between">
      <p className="text-[10px] font-semibold tracking-[0.13em] text-[#8A877F]">{title}</p>
      <span className="rounded-lg bg-[#F7F3EC] p-2 text-[#A17D50]"><Icon size={18}/></span>
    </div>
    <p className="mt-5 font-serif text-2xl text-[#071A32]">{value}</p>
    <p className="mt-2 text-xs text-[#A09A90]">{note}</p>
  </div>
}

export default function Payments() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [method, setMethod] = useState("all")
  const [busyId, setBusyId] = useState("")

  const loadOrders = useCallback(async (quiet = false) => {
    if (quiet) setRefreshing(true)
    else setLoading(true)
    setError("")
    try {
      const data = await apiRequest("/orders?page=1&limit=100")
      const rows = Array.isArray(data) ? data : (data.orders || data.data?.orders || [])
      setOrders(rows)
    } catch (err) {
      setError(err.message || "Unable to load payment records.")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => { loadOrders() }, [loadOrders])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return orders.filter(order => {
      const matchesSearch = !q || [
        order.orderNumber, order.customer?.name, order.customer?.email,
        order.customer?.phone, order.razorpayPaymentId, order.razorpayOrderId
      ].some(value => String(value || "").toLowerCase().includes(q))
      const matchesStatus = status === "all" || order.paymentStatus === status
      const matchesMethod = method === "all" || order.paymentMethod === method
      return matchesSearch && matchesStatus && matchesMethod
    })
  }, [orders, search, status, method])

  const stats = useMemo(() => ({
    collected: orders.filter(o => o.paymentStatus === "paid" || o.paymentStatus === "refunded")
      .reduce((sum, o) => sum + Math.max(0, Number(o.total || 0) - Number(o.refund?.amount || 0)), 0),
    paid: orders.filter(o => o.paymentStatus === "paid").length,
    pending: orders.filter(o => o.paymentStatus === "pending").length,
    refunded: orders.filter(o => o.paymentStatus === "refunded").length
  }), [orders])

  async function refundOrder(order) {
    const remaining = Math.max(0, Number(order.total || 0) - Number(order.refund?.amount || 0))
    if (remaining <= 0) return
    const entered = window.prompt("Enter refund amount in INR. Remaining refundable: " + money(remaining), String(remaining))
    if (entered === null) return
    const amount = Number(entered)
    if (!Number.isFinite(amount) || amount <= 0 || amount > remaining) {
      window.alert("Please enter a valid amount within the remaining refundable balance.")
      return
    }
    const note = window.prompt("Refund note (optional):", "") || ""
    if (!window.confirm("Submit Razorpay refund of " + money(amount) + " for " + order.orderNumber + "?")) return

    setBusyId(String(order._id))
    try {
      await apiRequest("/orders/" + encodeURIComponent(order._id) + "/refund", {
        method: "POST",
        body: JSON.stringify({ amount, note })
      })
      window.alert("Refund request submitted to Razorpay. The final status will update after gateway confirmation.")
      await loadOrders(true)
    } catch (err) {
      window.alert(err.message || "Refund could not be submitted.")
    } finally {
      setBusyId("")
    }
  }

  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A17D50]">FINANCE & TRANSACTIONS</p>
        <h1 className="mt-2 font-serif text-3xl text-[#071A32]">Payments</h1>
        <p className="mt-2 text-sm text-[#8A877F]">Live order payment records from your store database.</p>
      </div>
      <button onClick={() => loadOrders(true)} disabled={refreshing} className="inline-flex items-center gap-2 rounded-lg border border-[#E5DED4] bg-white px-4 py-2.5 text-xs font-semibold text-[#071A32] hover:bg-[#F8F5EF] disabled:opacity-50">
        <RefreshCw size={15} className={refreshing ? "animate-spin" : ""}/> Refresh
      </button>
    </div>

    {error && <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric title="NET COLLECTED" value={money(stats.collected)} note="Paid orders less recorded refunds" Icon={IndianRupee}/>
      <Metric title="PAID ORDERS" value={stats.paid} note="Successfully verified payments" Icon={ShieldCheck}/>
      <Metric title="PAYMENT PENDING" value={stats.pending} note="Awaiting payment confirmation" Icon={Clock3}/>
      <Metric title="FULLY REFUNDED" value={stats.refunded} note="Orders marked as refunded" Icon={RotateCcw}/>
    </div>

    <div className="rounded-xl border border-[#ECE7DE] bg-white p-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999187]"/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search order, customer, payment ID..." className="w-full rounded-lg border border-[#E8E1D7] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#B99767]"/>
        </div>
        <select value={status} onChange={e => setStatus(e.target.value)} className="rounded-lg border border-[#E8E1D7] bg-white px-3 py-2.5 text-sm">
          <option value="all">All payment statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
        <select value={method} onChange={e => setMethod(e.target.value)} className="rounded-lg border border-[#E8E1D7] bg-white px-3 py-2.5 text-sm">
          <option value="all">All methods</option>
          <option value="razorpay">Razorpay</option>
          <option value="cod">Cash on Delivery</option>
        </select>
      </div>
    </div>

    <div className="overflow-hidden rounded-xl border border-[#ECE7DE] bg-white">
      <div className="flex items-center justify-between border-b border-[#EEE8DF] px-5 py-4">
        <div>
          <h2 className="font-serif text-xl text-[#071A32]">Transaction history</h2>
          <p className="mt-1 text-xs text-[#999187]">{filtered.length} records shown ? latest 100 orders loaded</p>
        </div>
        <CreditCard size={20} className="text-[#A17D50]"/>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] text-left text-xs">
          <thead className="bg-[#F8F5EF] text-[10px] tracking-wider text-[#817970]">
            <tr>
              <th className="px-4 py-3">ORDER / DATE</th>
              <th className="px-4 py-3">CUSTOMER</th>
              <th className="px-4 py-3">METHOD</th>
              <th className="px-4 py-3">ORDER AMOUNT</th>
              <th className="px-4 py-3">PAYMENT STATUS</th>
              <th className="px-4 py-3">GATEWAY REFERENCE</th>
              <th className="px-4 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan="7" className="p-10 text-center text-[#8A877F]">Loading payment records...</td></tr>}
            {!loading && filtered.map(order => {
              const paid = order.paymentStatus === "paid"
              const refunded = order.paymentStatus === "refunded"
              const canRefund = order.paymentMethod === "razorpay" && paid && Number(order.total || 0) > Number(order.refund?.amount || 0)
              return <tr key={order._id} className="border-t border-[#F0EBE4] align-top hover:bg-[#FCFAF7]">
                <td className="px-4 py-4">
                  <p className="font-semibold text-[#071A32]">{order.orderNumber || order._id}</p>
                  <p className="mt-1 text-[10px] text-[#999187]">{dateText(order.createdAt)}</p>
                </td>
                <td className="px-4 py-4">
                  <p className="font-medium text-[#071A32]">{order.customer?.name || "?"}</p>
                  <p className="mt-1 text-[10px] text-[#999187]">{order.customer?.email || "?"}</p>
                </td>
                <td className="px-4 py-4">{order.paymentMethod === "razorpay" ? "Razorpay" : "Cash on Delivery"}</td>
                <td className="px-4 py-4">
                  <p className="font-semibold text-[#071A32]">{money(order.total)}</p>
                  {Number(order.refund?.amount || 0) > 0 && <p className="mt-1 text-[10px] text-[#8A877F]">Refund: {money(order.refund.amount)}</p>}
                </td>
                <td className="px-4 py-4">
                  <span className={"inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold " + (paid ? "bg-green-50 text-green-700" : refunded ? "bg-purple-50 text-purple-700" : order.paymentStatus === "failed" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700")}>{String(order.paymentStatus || "unknown").toUpperCase()}</span>
                </td>
                <td className="max-w-[180px] break-all px-4 py-4 text-[10px] text-[#817970]">{order.razorpayPaymentId || order.razorpayOrderId || "?"}</td>
                <td className="px-4 py-4">
                  {canRefund ? <button disabled={busyId === String(order._id)} onClick={() => refundOrder(order)} className="rounded-lg border border-[#D9C39F] px-3 py-2 text-[10px] font-semibold text-[#80633D] hover:bg-[#F8F2E8] disabled:opacity-50">{busyId === String(order._id) ? "Processing..." : "Refund"}</button> : <span className="text-[10px] text-[#AAA39A]">?</span>}
                </td>
              </tr>
            })}
            {!loading && !filtered.length && <tr><td colSpan="7" className="p-10 text-center text-sm text-[#8A877F]">{error ? "Payment records could not be loaded." : "No matching payment records found."}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
    <p className="text-[11px] leading-5 text-[#999187]">Refunds are submitted through Razorpay. A refund may remain processing until Razorpay confirms the final result. COD payments are not refundable through this gateway action.</p>
  </div>
}
