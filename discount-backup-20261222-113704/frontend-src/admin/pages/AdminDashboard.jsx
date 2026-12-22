import { useEffect, useState } from "react";
import {
  IndianRupee, ShoppingBag, Users, Package,
  RefreshCw, AlertTriangle, ArrowUpRight
} from "lucide-react";
import { api } from "../../lib/api";

const money = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Number(value || 0));

const dateLabel = value => value
  ? new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
  : "—";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    try {
      setError("");
      setLoading(true);
      const result = await api.dashboard();
      setData(result);
    } catch (err) {
      setError(err.message || "Dashboard data could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadDashboard(); }, []);

  const stats = data?.stats;
  const cards = [
    { label: "COLLECTED REVENUE", value: money(stats?.totalRevenue), icon: IndianRupee },
    { label: "TOTAL ORDERS", value: stats?.totalOrders ?? "—", icon: ShoppingBag },
    { label: "CUSTOMERS", value: stats?.totalCustomers ?? "—", icon: Users },
    { label: "ACTIVE PRODUCTS", value: stats?.totalProducts ?? "—", icon: Package }
  ];

  const months = data?.monthlyRevenue || [];
  const maxRevenue = Math.max(...months.map(item => item.revenue), 1);

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE OVERVIEW</p>
          <h1 className="font-serif text-3xl text-[#071A32] md:text-[34px]">Dashboard</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Live store performance from your database.</p>
        </div>
        <button onClick={loadDashboard} disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-[#DED8CE] bg-white px-4 py-2.5 text-xs font-semibold text-[#071A32] hover:bg-[#F7F3EC] disabled:opacity-50">
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh data
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
          <p className="mt-1 text-xs">Check that the backend and MongoDB are running and that you are logged in as an admin.</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-xl border border-[#ECE7DE] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold tracking-[0.13em] text-[#8A877F]">{label}</p>
              <span className="rounded-lg bg-[#F7F3EC] p-2 text-[#A17D50]"><Icon size={18} /></span>
            </div>
            <h2 className="mt-5 font-serif text-[28px] text-[#071A32]">
              {loading ? "Loading…" : value}
            </h2>
            <p className="mt-2 text-xs text-[#A09A90]">Live database figure</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <section className="rounded-xl border border-[#ECE7DE] bg-white p-5 md:p-6">
          <h2 className="font-serif text-xl text-[#071A32]">Collected Revenue</h2>
          <p className="mt-1 text-xs text-[#969087]">Monthly revenue from paid and delivered COD orders</p>
          {months.length ? (
            <>
              <div className="mt-7 flex h-[210px] items-end gap-2 border-b border-l border-[#EEE9E0] px-3 pt-4">
                {months.map(item => (
                  <div key={item.month} className="group flex h-full min-w-0 flex-1 items-end" title={`${item.month}: ${money(item.revenue)}`}>
                    <div style={{ height: `${Math.max((item.revenue / maxRevenue) * 100, 2)}%` }}
                      className="w-full rounded-t-sm bg-[#D9BD91] transition-colors group-hover:bg-[#071A32]" />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-[#A09A90]">
                {months.map(item => <span key={item.month}>{item.month}</span>)}
              </div>
            </>
          ) : (
            <div className="mt-7 flex h-[210px] items-center justify-center rounded-lg bg-[#FAF9F6] text-sm text-[#969087]">
              {loading ? "Loading revenue…" : "No collected revenue records yet."}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#ECE7DE] bg-[#071A32] p-6 text-white">
          <p className="text-[10px] tracking-[0.2em] text-[#D9BD91]">INVENTORY SNAPSHOT</p>
          <h2 className="mt-3 font-serif text-2xl">Store inventory</h2>
          <div className="mt-7 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-sm text-white/65">Active products</span>
              <strong>{loading ? "…" : stats?.totalProducts ?? 0}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-white/65"><AlertTriangle size={15} /> Low stock (5 or less)</span>
              <strong>{loading ? "…" : stats?.lowStockProducts ?? 0}</strong>
            </div>
          </div>
          <p className="mt-7 border-t border-white/10 pt-4 text-[10px] text-white/45">Figures are calculated from active product records.</p>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-[#ECE7DE] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE5] px-5 py-5 md:px-6">
          <div>
            <h2 className="font-serif text-xl text-[#071A32]">Recent Orders</h2>
            <p className="mt-1 text-xs text-[#969087]">Latest orders stored in MongoDB</p>
          </div>
          <a href="/admin/orders" className="inline-flex items-center gap-1 text-xs font-semibold text-[#A17D50] hover:text-[#071A32]">
            View all orders <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>{["ORDER ID", "CUSTOMER", "PRODUCT", "DATE", "AMOUNT", "STATUS"].map(h => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {!loading && (data?.recentOrders || []).length === 0 && (
                <tr><td colSpan="6" className="px-5 py-10 text-center text-sm text-[#969087]">No orders found in the database.</td></tr>
              )}
              {(data?.recentOrders || []).map(order => (
                <tr key={order.id} className="border-t border-[#F1EEE8] text-xs">
                  <td className="px-5 py-4 font-semibold text-[#071A32]">{order.orderNumber}</td>
                  <td className="px-5 py-4 text-[#4D5156]">{order.customer}</td>
                  <td className="px-5 py-4 text-[#77736B]">{order.product}</td>
                  <td className="px-5 py-4 text-[#77736B]">{dateLabel(order.date)}</td>
                  <td className="px-5 py-4 font-semibold text-[#071A32]">{money(order.amount)}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-[#F7F0E5] px-2.5 py-1 text-[10px] text-[#96713E]">{order.status}</span>
                  </td>
                </tr>
              ))}
              {loading && <tr><td colSpan="6" className="px-5 py-8 text-center text-sm text-[#969087]">Loading orders…</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-xs text-[#969087]">Conversion rate: Not tracked — visitor and session analytics are not connected.</p>
    </div>
  );
}
