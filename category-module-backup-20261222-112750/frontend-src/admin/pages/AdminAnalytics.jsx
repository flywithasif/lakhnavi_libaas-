import { useEffect, useMemo, useState } from "react";
import {
  IndianRupee, ShoppingBag, Users, Package, RefreshCw,
  TrendingUp, Download, AlertTriangle, BarChart3
} from "lucide-react";
import { api } from "../../lib/api";

const money = value => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(Number(value || 0));

const label = value => String(value || "Unknown")
  .replace(/([A-Z])/g, " $1")
  .replace(/^\w/, c => c.toUpperCase());

function Metric({ title, value, icon: Icon, note }) {
  return (
    <div className="rounded-xl border border-[#ECE7DE] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold tracking-[0.13em] text-[#8A877F]">{title}</p>
        <span className="rounded-lg bg-[#F7F3EC] p-2 text-[#A17D50]"><Icon size={18}/></span>
      </div>
      <p className="mt-5 font-serif text-2xl text-[#071A32]">{value}</p>
      <p className="mt-2 text-xs text-[#A09A90]">{note}</p>
    </div>
  );
}

export default function AdminAnalytics() {
  const [range, setRange] = useState("30d");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAnalytics(selectedRange = range) {
    setLoading(true);
    setError("");
    try {
      const result = await api.analytics(selectedRange);
      setData(result);
    } catch (err) {
      setError(err.message || "Analytics could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadAnalytics(range); }, [range]);

  const summary = data?.summary || {};
  const trend = data?.salesTrend || [];
  const maxRevenue = Math.max(1, ...trend.map(item => Number(item.revenue || 0)));
  const totalStatusOrders = (data?.orderStatuses || []).reduce((sum, x) => sum + x.count, 0);
  const totalPayments = (data?.paymentStatuses || []).reduce((sum, x) => sum + x.count, 0);

  const csvRows = useMemo(() => [
    ["Date", "Revenue", "Orders"],
    ...trend.map(x => [x.date, x.revenue, x.orders])
  ], [trend]);

  function exportCsv() {
    const csv = csvRows.map(row => row.map(value =>
      `"${String(value ?? "").replace(/"/g, '""')}"`
    ).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `lakhnavi-lib aas-sales-${range}.csv`.replaceAll(" ", "");
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE PERFORMANCE</p>
          <h1 className="font-serif text-3xl text-[#071A32] md:text-[34px]">Analytics</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Sales and store performance calculated from MongoDB.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select value={range} onChange={e => setRange(e.target.value)}
            className="rounded-lg border border-[#DED8CE] bg-white px-3 py-2.5 text-xs text-[#071A32]">
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="12m">Last 12 months</option>
          </select>
          <button onClick={() => loadAnalytics()} disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DED8CE] bg-white px-3 py-2.5 text-xs font-semibold text-[#071A32] disabled:opacity-50">
            <RefreshCw size={14} className={loading ? "animate-spin" : ""}/> Refresh
          </button>
          <button onClick={exportCsv} disabled={!trend.length}
            className="inline-flex items-center gap-2 rounded-lg bg-[#071A32] px-3 py-2.5 text-xs font-semibold text-white disabled:opacity-40">
            <Download size={14}/> Export CSV
          </button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        {error}<p className="mt-1 text-xs">Check backend, MongoDB connection and admin login.</p>
      </div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric title="COLLECTED REVENUE" value={loading ? "Loading…" : money(summary.revenue)} icon={IndianRupee} note="Paid orders + delivered COD"/>
        <Metric title="TOTAL ORDERS" value={loading ? "…" : summary.totalOrders ?? 0} icon={ShoppingBag} note="Orders in selected period"/>
        <Metric title="NEW CUSTOMERS" value={loading ? "…" : summary.newCustomers ?? 0} icon={Users} note="Registered in selected period"/>
        <Metric title="AVERAGE ORDER VALUE" value={loading ? "…" : money(summary.averageOrderValue)} icon={TrendingUp} note="Average order total in period"/>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Metric title="ALL CUSTOMERS" value={loading ? "…" : summary.totalCustomers ?? 0} icon={Users} note="Active customer accounts"/>
        <Metric title="ACTIVE PRODUCTS" value={loading ? "…" : summary.totalProducts ?? 0} icon={Package} note="Active catalogue products"/>
        <Metric title="LOW STOCK" value={loading ? "…" : summary.lowStockProducts ?? 0} icon={AlertTriangle} note="Products with stock of 5 or less"/>
      </div>

      <section className="rounded-xl border border-[#ECE7DE] bg-white p-5 md:p-6">
        <div className="flex items-center gap-2">
          <BarChart3 size={18} className="text-[#A17D50]"/>
          <div>
            <h2 className="font-serif text-xl text-[#071A32]">Sales trend</h2>
            <p className="mt-1 text-xs text-[#969087]">Collected revenue grouped by date or month.</p>
          </div>
        </div>
        {trend.length ? <>
          <div className="mt-8 flex h-56 items-end gap-1 border-b border-l border-[#EEE9E0] px-2">
            {trend.map(item => <div key={item.date} title={`${item.date}: ${money(item.revenue)} · ${item.orders} orders`}
              className="group flex h-full min-w-0 flex-1 items-end">
              <div style={{ height: `${Math.max(2, Number(item.revenue || 0) / maxRevenue * 100)}%` }}
                className="w-full rounded-t-sm bg-[#D9BD91] transition-colors group-hover:bg-[#071A32]"/>
            </div>)}
          </div>
          <div className="mt-3 flex justify-between gap-2 text-[10px] text-[#969087]">
            <span>{trend[0]?.date}</span><span>{trend[trend.length - 1]?.date}</span>
          </div>
        </> : <div className="mt-6 rounded-lg bg-[#FAF9F6] p-10 text-center text-sm text-[#969087]">
          {loading ? "Loading sales trend…" : "No collected sales in this period."}
        </div>}
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-xl border border-[#ECE7DE] bg-white p-5">
          <h2 className="font-serif text-xl text-[#071A32]">Order status</h2>
          <p className="mt-1 text-xs text-[#969087]">Orders created during selected period.</p>
          <div className="mt-5 space-y-4">
            {(data?.orderStatuses || []).map(item => <div key={item.status}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-[#55534E]">{label(item.status)}</span><strong>{item.count}</strong>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#F1EEE8]">
                <div className="h-full rounded-full bg-[#D9BD91]" style={{ width: `${totalStatusOrders ? item.count / totalStatusOrders * 100 : 0}%` }}/>
              </div>
            </div>)}
            {!loading && !totalStatusOrders && <p className="text-sm text-[#969087]">No orders in this period.</p>}
          </div>
        </section>

        <section className="rounded-xl border border-[#ECE7DE] bg-white p-5">
          <h2 className="font-serif text-xl text-[#071A32]">Payment status</h2>
          <p className="mt-1 text-xs text-[#969087]">Payment records in selected period.</p>
          <div className="mt-5 space-y-4">
            {(data?.paymentStatuses || []).map(item => <div key={item.status}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-[#55534E]">{label(item.status)}</span><strong>{item.count}</strong>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#F1EEE8]">
                <div className="h-full rounded-full bg-[#071A32]" style={{ width: `${totalPayments ? item.count / totalPayments * 100 : 0}%` }}/>
              </div>
            </div>)}
            {!loading && !totalPayments && <p className="text-sm text-[#969087]">No payment records in this period.</p>}
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-[#ECE7DE] bg-white">
        <div className="border-b border-[#F0ECE5] px-5 py-5">
          <h2 className="font-serif text-xl text-[#071A32]">Top-selling products</h2>
          <p className="mt-1 text-xs text-[#969087]">Ranked by units sold from collected orders.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr><th className="px-5 py-3">PRODUCT</th><th className="px-5 py-3">UNITS SOLD</th><th className="px-5 py-3">ITEM REVENUE</th></tr>
            </thead>
            <tbody>
              {(data?.topProducts || []).map((item, index) => <tr key={item.id || `${item.name}-${index}`} className="border-t border-[#F1EEE8]">
                <td className="px-5 py-4 font-medium text-[#071A32]">{item.name}</td>
                <td className="px-5 py-4">{item.quantity}</td>
                <td className="px-5 py-4 font-semibold">{money(item.revenue)}</td>
              </tr>)}
              {!loading && !(data?.topProducts || []).length && <tr><td colSpan="3" className="px-5 py-9 text-center text-[#969087]">No product sales found in this period.</td></tr>}
              {loading && <tr><td colSpan="3" className="px-5 py-9 text-center text-[#969087]">Loading product performance…</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-[11px] text-[#969087]">
        Updated from live database records. Revenue counts paid orders and delivered COD orders; visitor conversion analytics are not included because website traffic tracking is not connected.
      </p>
    </div>
  );
}
