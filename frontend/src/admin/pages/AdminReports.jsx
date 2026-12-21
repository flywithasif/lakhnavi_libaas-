import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Download, Search, IndianRupee, ShoppingBag, TrendingUp, ChevronLeft, ChevronRight, X } from "lucide-react";
import { api } from "../../lib/api";

const money = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(n || 0));
const nice = s => String(s || "unknown").replace(/([A-Z])/g, " $1").replace(/^\w/, c => c.toUpperCase());
const dateText = d => d ? new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—";

function Metric({ title, value, note, Icon }) {
  return <div className="rounded-xl border border-[#ECE7DE] bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between"><p className="text-[10px] font-semibold tracking-[0.13em] text-[#8A877F]">{title}</p><span className="rounded-lg bg-[#F7F3EC] p-2 text-[#A17D50]"><Icon size={18}/></span></div>
    <p className="mt-5 font-serif text-2xl text-[#071A32]">{value}</p><p className="mt-2 text-xs text-[#A09A90]">{note}</p>
  </div>;
}
function csvDownload(rows) {
  const csv = rows.map(row => row.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a"); a.href = url; a.download = "lakhnavi-libaas-reports.csv";
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}

export default function AdminReports() {
  const [filters, setFilters] = useState({ search: "", from: "", to: "", status: "all", paymentStatus: "all" });
  const [applied, setApplied] = useState({ search: "", from: "", to: "", status: "all", paymentStatus: "all" });
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async (p, f) => {
    setLoading(true); setError("");
    try {
      const result = await api.reports({ ...f, page: p, limit: 20 });
      setData(result); setPage(result.pagination?.page || p);
    } catch (e) { setError(e.message || "Could not load reports."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(1, applied); }, [applied, load]);

  const orders = data?.orders || [];
  const summary = data?.summary || {};
  const pagination = data?.pagination || { page: 1, pages: 1, total: 0 };

  function apply(e) {
    e.preventDefault();
    if (filters.from && filters.to && filters.from > filters.to) { setError("From date cannot be after To date."); return; }
    setPage(1); setApplied({ ...filters });
  }
  function reset() {
    const clean = { search: "", from: "", to: "", status: "all", paymentStatus: "all" };
    setFilters(clean); setPage(1); setApplied(clean);
  }
  function exportCsv() {
    csvDownload([
      ["Order", "Customer", "Email", "Phone", "Created", "Items", "Subtotal", "Shipping", "Discount", "Total", "Method", "Payment Status", "Order Status", "Products"],
      ...orders.map(o => [o.orderNumber, o.customer, o.email, o.phone, dateText(o.createdAt), o.items, o.subtotal, o.shipping, o.discount, o.total, o.paymentMethod, o.paymentStatus, o.orderStatus, (o.productNames || []).join(" | ")])
    ]);
  }

  return <div className="space-y-7">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE PERFORMANCE</p><h1 className="font-serif text-3xl text-[#071A32] md:text-[34px]">Reports</h1><p className="mt-2 text-sm text-[#8A877F]">Live order and sales reports from MongoDB.</p></div>
      <div className="flex gap-2">
        <button onClick={() => load(page, applied)} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-[#DED8CE] bg-white px-3 py-2.5 text-xs font-semibold disabled:opacity-50"><RefreshCw size={14} className={loading ? "animate-spin" : ""}/> Refresh</button>
        <button onClick={exportCsv} disabled={!orders.length} className="inline-flex items-center gap-2 rounded-lg bg-[#071A32] px-3 py-2.5 text-xs font-semibold text-white disabled:opacity-40"><Download size={14}/> Export CSV</button>
      </div>
    </div>
    {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric title="TOTAL ORDERS" value={loading ? "…" : summary.totalOrders ?? 0} note="Matching selected filters" Icon={ShoppingBag}/>
      <Metric title="GROSS SALES" value={loading ? "…" : money(summary.grossSales)} note="All matching order totals" Icon={IndianRupee}/>
      <Metric title="COLLECTED REVENUE" value={loading ? "…" : money(summary.collectedRevenue)} note="Paid + delivered COD orders" Icon={TrendingUp}/>
      <Metric title="AVERAGE ORDER VALUE" value={loading ? "…" : money(summary.averageOrderValue)} note="Average order total" Icon={IndianRupee}/>
    </div>

    <form onSubmit={apply} className="rounded-xl border border-[#ECE7DE] bg-white p-5">
      <div className="mb-4 flex items-center gap-2"><Search size={17} className="text-[#A17D50]"/><h2 className="font-serif text-xl text-[#071A32]">Filter reports</h2></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <label className="text-xs text-[#77736B]">Search order/customer<input value={filters.search} onChange={e=>setFilters({...filters,search:e.target.value})} placeholder="Order no., name, email, phone" className="mt-1 w-full rounded-lg border border-[#DED8CE] px-3 py-2.5 text-sm"/></label>
        <label className="text-xs text-[#77736B]">From<input type="date" value={filters.from} onChange={e=>setFilters({...filters,from:e.target.value})} className="mt-1 w-full rounded-lg border border-[#DED8CE] px-3 py-2.5 text-sm"/></label>
        <label className="text-xs text-[#77736B]">To<input type="date" value={filters.to} onChange={e=>setFilters({...filters,to:e.target.value})} className="mt-1 w-full rounded-lg border border-[#DED8CE] px-3 py-2.5 text-sm"/></label>
        <label className="text-xs text-[#77736B]">Order status<select value={filters.status} onChange={e=>setFilters({...filters,status:e.target.value})} className="mt-1 w-full rounded-lg border border-[#DED8CE] bg-white px-3 py-2.5 text-sm"><option value="all">All statuses</option>{["placed","confirmed","processing","shipped","delivered","cancelled","returned"].map(x=><option key={x} value={x}>{nice(x)}</option>)}</select></label>
        <label className="text-xs text-[#77736B]">Payment status<select value={filters.paymentStatus} onChange={e=>setFilters({...filters,paymentStatus:e.target.value})} className="mt-1 w-full rounded-lg border border-[#DED8CE] bg-white px-3 py-2.5 text-sm"><option value="all">All payments</option>{["pending","paid","failed","refunded"].map(x=><option key={x} value={x}>{nice(x)}</option>)}</select></label>
      </div>
      <div className="mt-4 flex gap-2"><button type="submit" className="rounded-lg bg-[#071A32] px-5 py-2.5 text-xs font-semibold text-white">Apply filters</button><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-[#DED8CE] px-4 py-2.5 text-xs"><X size={14}/> Reset</button></div>
    </form>

    <section className="overflow-hidden rounded-xl border border-[#ECE7DE] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE5] px-5 py-4"><div><h2 className="font-serif text-xl text-[#071A32]">Order report</h2><p className="mt-1 text-xs text-[#969087]">{pagination.total || 0} records · Page {pagination.page || 1} of {pagination.pages || 1}</p></div><span className="text-xs text-[#969087]">Collected orders: {summary.collectedOrders || 0}</span></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[1050px] text-left text-xs">
        <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]"><tr>{["ORDER","CUSTOMER","DATE","ITEMS","TOTAL","METHOD","PAYMENT","ORDER STATUS"].map(x=><th key={x} className="px-4 py-3">{x}</th>)}</tr></thead>
        <tbody>
          {orders.map(o=><tr key={o.id} className="border-t border-[#F1EEE8] align-top">
            <td className="px-4 py-4 font-semibold text-[#071A32]">{o.orderNumber || String(o.id).slice(-8)}</td>
            <td className="px-4 py-4"><p className="font-medium">{o.customer}</p><p className="mt-1 text-[10px] text-[#969087]">{o.email || o.phone || "—"}</p></td>
            <td className="whitespace-nowrap px-4 py-4">{dateText(o.createdAt)}</td><td className="px-4 py-4">{o.items}</td><td className="px-4 py-4 font-semibold">{money(o.total)}</td><td className="px-4 py-4 uppercase">{o.paymentMethod || "—"}</td><td className="px-4 py-4">{nice(o.paymentStatus)}</td><td className="px-4 py-4">{nice(o.orderStatus)}</td>
          </tr>)}
          {!loading && !orders.length && <tr><td colSpan="8" className="px-5 py-12 text-center text-sm text-[#969087]">No MongoDB orders match these filters.</td></tr>}
          {loading && <tr><td colSpan="8" className="px-5 py-12 text-center text-sm text-[#969087]">Loading reports…</td></tr>}
        </tbody>
      </table></div>
      <div className="flex items-center justify-between border-t border-[#F0ECE5] px-5 py-4"><p className="text-xs text-[#969087]">Showing {orders.length} records on this page</p><div className="flex gap-2">
        <button onClick={()=>load(Math.max(1,page-1),applied)} disabled={loading || page<=1} className="inline-flex items-center gap-1 rounded-lg border border-[#DED8CE] px-3 py-2 text-xs disabled:opacity-40"><ChevronLeft size={14}/> Previous</button>
        <button onClick={()=>load(Math.min(pagination.pages||1,page+1),applied)} disabled={loading || page>=(pagination.pages||1)} className="inline-flex items-center gap-1 rounded-lg border border-[#DED8CE] px-3 py-2 text-xs disabled:opacity-40">Next <ChevronRight size={14}/></button>
      </div></div>
    </section>
    <section className="rounded-xl border border-[#ECE7DE] bg-white p-5"><h2 className="font-serif text-xl text-[#071A32]">Order status breakdown</h2><div className="mt-4 flex flex-wrap gap-2">{(data?.orderStatuses||[]).map(x=><span key={x.status} className="rounded-lg bg-[#F7F3EC] px-3 py-2 text-xs">{nice(x.status)}: <strong>{x.count}</strong></span>)}{!data?.orderStatuses?.length && <p className="text-sm text-[#969087]">No status data.</p>}</div></section>
    <p className="text-[11px] text-[#969087]">Source: MongoDB Order collection. CSV exports the currently displayed page. Collected revenue counts paid orders and COD orders marked delivered; gross sales includes all matching order totals.</p>
  </div>;
}
