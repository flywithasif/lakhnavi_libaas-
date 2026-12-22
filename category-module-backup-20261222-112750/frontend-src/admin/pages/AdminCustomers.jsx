import { useEffect, useState } from "react";
import { Search, RefreshCw, Users, UserCheck, ShoppingBag, X, Eye, ShieldCheck } from "lucide-react";
import { apiRequest } from "../../lib/api";

const money = value => "₹" + Number(value || 0).toLocaleString("en-IN");
const date = value => value ? new Date(value).toLocaleDateString("en-IN") : "—";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [summary, setSummary] = useState({});
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [details, setDetails] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [busyId, setBusyId] = useState("");

  async function loadCustomers() {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page, limit: 20, search, type, status });
      const data = await apiRequest("/admin/customers?" + params.toString());
      setCustomers(data.customers || []);
      setSummary(data.summary || {});
      setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
    } catch (e) {
      setError(e.message || "Customers load nahi ho sake.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(loadCustomers, 300);
    return () => clearTimeout(timer);
  }, [page, search, type, status]);

  async function openDetails(customer) {
    setSelected(customer);
    setDetails(null);
    setDetailLoading(true);
    try {
      const data = await apiRequest("/admin/customers/" + encodeURIComponent(customer.email));
      setDetails(data);
    } catch (e) {
      setError(e.message || "Customer details load nahi hue.");
    } finally {
      setDetailLoading(false);
    }
  }

  async function changeStatus(customer) {
    const next = customer.isActive ? "inactive" : "active";
    if (!window.confirm(`${customer.name} ko ${next} karna hai?`)) return;
    setBusyId(customer.id);
    setError("");
    try {
      await apiRequest(`/admin/customers/${encodeURIComponent(customer.id)}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: next })
      });
      await loadCustomers();
      if (selected?.email === customer.email) {
        setSelected({ ...customer, isActive: next === "active" });
      }
    } catch (e) {
      setError(e.message || "Status update nahi hua.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p>
          <h1 className="font-serif text-3xl text-[#071A32]">Customers</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Registered accounts and guest checkout customers · MongoDB</p>
        </div>
        <button onClick={loadCustomers} disabled={loading} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white disabled:opacity-50">
          <RefreshCw size={14}/> {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {error && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total customers", summary.totalCustomers, Users],
          ["Registered", summary.registeredCustomers, UserCheck],
          ["Guest customers", summary.guestCustomers, Users],
          ["Total orders", summary.totalOrders, ShoppingBag]
        ].map(([label, value, Icon]) => (
          <div key={label} className="rounded-xl border border-[#ECE7DE] bg-white p-5">
            <div className="flex items-center justify-between text-[#8A877F]"><span className="text-xs">{label}</span><Icon size={18}/></div>
            <p className="mt-3 text-2xl font-semibold text-[#071A32]">{Number(value || 0).toLocaleString("en-IN")}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#ECE7DE] bg-white p-4">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Search size={17} className="text-[#8A877F]"/>
          <input value={search} onChange={e => {setSearch(e.target.value);setPage(1);}} placeholder="Search name, email or phone..." className="min-w-[200px] flex-1 bg-transparent py-2 text-sm outline-none"/>
          <select value={type} onChange={e => {setType(e.target.value);setPage(1);}} className="rounded-lg border border-[#EAE5DC] bg-white p-2 text-xs">
            <option value="all">All customers</option><option value="registered">Registered</option><option value="guest">Guest checkout</option>
          </select>
          <select value={status} onChange={e => {setStatus(e.target.value);setPage(1);}} className="rounded-lg border border-[#EAE5DC] bg-white p-2 text-xs">
            <option value="all">All account status</option><option value="active">Active</option><option value="inactive">Inactive</option>
          </select>
          <span className="text-xs text-[#8A877F]">{pagination.total || 0} customers</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-xs">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>{["CUSTOMER","CONTACT","TYPE / STATUS","ORDERS","COLLECTED SPEND","LAST ORDER","ACTIONS"].map(x=><th key={x} className="px-4 py-3">{x}</th>)}</tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id} className="border-t border-[#F1EEE8]">
                  <td className="px-4 py-4"><p className="font-semibold text-[#071A32]">{c.name}</p><p className="mt-1 text-[10px] text-gray-500">{date(c.createdAt)}</p></td>
                  <td className="px-4 py-4"><p>{c.email}</p><p className="mt-1 text-[10px] text-gray-500">{c.phone || "No phone"}</p></td>
                  <td className="px-4 py-4"><span className="rounded-full bg-[#F5F1EA] px-2 py-1 text-[10px]">{c.isRegistered ? "Registered" : "Guest"}</span><p className={`mt-2 text-[10px] ${c.isActive === false ? "text-red-600" : "text-green-700"}`}>{c.isRegistered ? (c.isActive ? "Active" : "Inactive") : "Guest account"}</p></td>
                  <td className="px-4 py-4">{c.totalOrders}</td>
                  <td className="px-4 py-4 font-semibold">{money(c.totalSpent)}</td>
                  <td className="px-4 py-4">{date(c.lastOrderAt)}</td>
                  <td className="px-4 py-4"><div className="flex items-center gap-3"><button title="View details" onClick={() => openDetails(c)} className="text-[#071A32]"><Eye size={16}/></button>{c.isRegistered && <button disabled={busyId === c.id} onClick={() => changeStatus(c)} className="text-[10px] text-[#A17D50] disabled:opacity-50">{busyId === c.id ? "Saving..." : c.isActive ? "Deactivate" : "Activate"}</button>}</div></td>
                </tr>
              ))}
              {!loading && !customers.length && <tr><td colSpan="7" className="p-10 text-center text-gray-500">No customers found.</td></tr>}
              {loading && <tr><td colSpan="7" className="p-10 text-center text-gray-500">Loading customers...</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#F1EEE8] pt-4">
          <p className="text-xs text-[#8A877F]">Page {pagination.page || page} of {pagination.pages || 1}</p>
          <div className="flex gap-2">
            <button disabled={page <= 1 || loading} onClick={() => setPage(p => p - 1)} className="rounded border px-3 py-2 text-xs disabled:opacity-40">Previous</button>
            <button disabled={page >= (pagination.pages || 1) || loading} onClick={() => setPage(p => p + 1)} className="rounded border px-3 py-2 text-xs disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-3" onMouseDown={e => {if(e.target === e.currentTarget){setSelected(null);setDetails(null);}}}>
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-5 shadow-2xl md:p-7">
            <div className="flex items-start justify-between border-b border-[#ECE7DE] pb-4">
              <div><p className="text-[10px] tracking-[0.2em] text-[#A17D50]">CUSTOMER PROFILE</p><h2 className="mt-2 font-serif text-2xl text-[#071A32]">{selected.name}</h2><p className="mt-1 text-xs text-gray-500">{selected.email}</p></div>
              <button onClick={() => {setSelected(null);setDetails(null);}}><X size={20}/></button>
            </div>
            {detailLoading && <p className="p-8 text-center text-sm">Loading profile...</p>}
            {details && <>
              <div className="grid gap-3 py-5 sm:grid-cols-3">
                <div className="rounded-lg bg-[#FAF9F6] p-3"><p className="text-[10px] text-gray-500">Phone</p><p className="mt-1 text-sm">{details.customer.phone || "—"}</p></div>
                <div className="rounded-lg bg-[#FAF9F6] p-3"><p className="text-[10px] text-gray-500">Total orders</p><p className="mt-1 text-sm">{details.customer.totalOrders}</p></div>
                <div className="rounded-lg bg-[#FAF9F6] p-3"><p className="text-[10px] text-gray-500">Collected spend</p><p className="mt-1 text-sm font-semibold">{money(details.customer.totalSpent)}</p></div>
              </div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#071A32]"><ShieldCheck size={16}/> Order history</div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-xs">
                  <thead className="bg-[#FAF9F6] text-[10px] text-gray-500"><tr>{["ORDER","DATE","TOTAL","PAYMENT","STATUS"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead>
                  <tbody>{(details.orders || []).map(o=><tr key={o._id} className="border-t"><td className="p-3 font-semibold">{o.orderNumber}</td><td className="p-3">{date(o.createdAt)}</td><td className="p-3">{money(o.total)}</td><td className="p-3 capitalize">{o.paymentMethod} / {o.paymentStatus}</td><td className="p-3 capitalize">{o.orderStatus}</td></tr>)}
                  {!details.orders?.length && <tr><td colSpan="5" className="p-6 text-center text-gray-500">No orders found for this customer.</td></tr>}</tbody>
                </table>
              </div>
            </>}
          </div>
        </div>
      )}
    </div>
  );
}
