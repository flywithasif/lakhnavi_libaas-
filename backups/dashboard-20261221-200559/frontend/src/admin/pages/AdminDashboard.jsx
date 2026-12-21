import {
  IndianRupee, ShoppingBag, Users, TrendingUp,
  ArrowUpRight, ArrowDownRight, MoreHorizontal
} from "lucide-react"

const stats = [
  { label: "TOTAL REVENUE", value: "₹8,42,500", change: "+12.8%", up: true, icon: IndianRupee },
  { label: "TOTAL ORDERS", value: "1,284", change: "+8.2%", up: true, icon: ShoppingBag },
  { label: "TOTAL CUSTOMERS", value: "946", change: "+5.4%", up: true, icon: Users },
  { label: "CONVERSION RATE", value: "3.42%", change: "-0.6%", up: false, icon: TrendingUp }
]

const orders = [
  { id: "#LL-1082", customer: "Ananya Sharma", product: "Ivory Chikankari Suit", date: "19 Dec 2026", amount: "₹4,999", status: "Processing" },
  { id: "#LL-1081", customer: "Meera Kapoor", product: "Rose Pink Anarkali", date: "19 Dec 2026", amount: "₹6,499", status: "Shipped" },
  { id: "#LL-1080", customer: "Sana Khan", product: "Classic Lucknowi Saree", date: "18 Dec 2026", amount: "₹8,999", status: "Delivered" },
  { id: "#LL-1079", customer: "Riya Verma", product: "Pastel Festive Suit", date: "18 Dec 2026", amount: "₹3,799", status: "Pending" },
  { id: "#LL-1078", customer: "Ayesha Ali", product: "Navy Embroidered Set", date: "17 Dec 2026", amount: "₹5,499", status: "Delivered" }
]

const bars = [34, 48, 40, 66, 52, 78, 61, 88, 70, 96, 74, 84]

export default function AdminDashboard() {
  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE OVERVIEW</p>
          <h1 className="font-serif text-3xl text-[#071A32] md:text-[34px]">Dashboard</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Welcome back. Here is what is happening with your store.</p>
        </div>
        <button type="button" className="rounded-lg border border-[#DED8CE] bg-white px-4 py-2.5 text-xs font-semibold text-[#071A32] hover:bg-[#F7F3EC]">
          Last 30 days ↓
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, change, up, icon: Icon }) => (
          <div key={label} className="rounded-xl border border-[#ECE7DE] bg-white p-5 shadow-[0_3px_16px_rgba(7,26,50,0.025)]">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold tracking-[0.13em] text-[#8A877F]">{label}</p>
              <span className="rounded-lg bg-[#F7F3EC] p-2 text-[#A17D50]"><Icon size={18} /></span>
            </div>
            <h2 className="mt-5 font-serif text-[28px] text-[#071A32]">{value}</h2>
            <p className={`mt-2 flex items-center gap-1 text-xs ${up ? "text-emerald-700" : "text-rose-600"}`}>
              {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {change} <span className="text-[#A09A90]">vs last month</span>
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <section className="rounded-xl border border-[#ECE7DE] bg-white p-5 md:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-serif text-xl text-[#071A32]">Revenue Overview</h2>
              <p className="mt-1 text-xs text-[#969087]">Monthly sales performance · Demo data</p>
            </div>
            <button type="button" aria-label="More revenue options" className="text-[#8A877F]"><MoreHorizontal size={20} /></button>
          </div>
          <div className="mt-7 flex h-[210px] items-end gap-2 border-b border-l border-[#EEE9E0] px-3 pb-0 pt-4">
            {bars.map((height, index) => (
              <div key={index} className="group flex h-full flex-1 items-end">
                <div style={{ height: `${height}%` }} className="w-full rounded-t-sm bg-[#D9BD91] transition-colors group-hover:bg-[#071A32]" />
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[10px] text-[#A09A90]">
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => <span key={month}>{month}</span>)}
          </div>
        </section>

        <section className="rounded-xl border border-[#ECE7DE] bg-[#071A32] p-6 text-white">
          <p className="text-[10px] tracking-[0.2em] text-[#D9BD91]">STORE SNAPSHOT</p>
          <h2 className="mt-3 font-serif text-2xl">Your store at a glance</h2>
          <div className="mt-7 space-y-5">
            {[
              ["Products listed", "248", "bg-[#D9BD91]", 82],
              ["Orders fulfilled", "86%", "bg-[#D9BD91]", 86],
              ["Customer satisfaction", "94%", "bg-[#D9BD91]", 94]
            ].map(([label, value, color, width]) => (
              <div key={label}>
                <div className="mb-2 flex justify-between text-xs"><span className="text-white/65">{label}</span><span>{value}</span></div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/15"><div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-7 border-t border-white/10 pt-4 text-[10px] text-white/40">Illustrative figures for frontend preview only.</p>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-[#ECE7DE] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE5] px-5 py-5 md:px-6">
          <div>
            <h2 className="font-serif text-xl text-[#071A32]">Recent Orders</h2>
            <p className="mt-1 text-xs text-[#969087]">Latest activity from your store · Sample records</p>
          </div>
          <a href="/admin/orders" className="text-xs font-semibold text-[#A17D50] hover:text-[#071A32]">View all orders →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>{["ORDER ID", "CUSTOMER", "PRODUCT", "DATE", "AMOUNT", "STATUS"].map((heading) => <th key={heading} className="px-5 py-3 font-semibold">{heading}</th>)}</tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-[#F1EEE8] text-xs">
                  <td className="px-5 py-4 font-semibold text-[#071A32]">{order.id}</td>
                  <td className="px-5 py-4 text-[#4D5156]">{order.customer}</td>
                  <td className="px-5 py-4 text-[#77736B]">{order.product}</td>
                  <td className="px-5 py-4 text-[#77736B]">{order.date}</td>
                  <td className="px-5 py-4 font-semibold text-[#071A32]">{order.amount}</td>
                  <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[10px] ${order.status === "Delivered" ? "bg-emerald-50 text-emerald-700" : order.status === "Shipped" ? "bg-blue-50 text-blue-700" : order.status === "Pending" ? "bg-amber-50 text-amber-700" : "bg-[#F7F0E5] text-[#96713E]"}`}>{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
