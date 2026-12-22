import { useCallback, useEffect, useMemo, useState } from "react"
import { Search, RefreshCw, Package, AlertTriangle, CheckCircle2, XCircle, Save } from "lucide-react"
import { apiRequest } from "../../lib/api"

const money = value => "₹" + Number(value || 0).toLocaleString("en-IN")
const LOW_STOCK_LIMIT = 5

export default function Inventory() {
  const [products, setProducts] = useState([])
  const [drafts, setDrafts] = useState({})
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState("")
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  const loadInventory = useCallback(async () => {
    setLoading(true)
    setError("")
    try {
      const data = await apiRequest("/products/admin-list?status=all")
      const list = Array.isArray(data.products) ? data.products : []
      setProducts(list)
      setDrafts(Object.fromEntries(list.map(p => [p.id, String(p.stock ?? 0)])))
    } catch (e) {
      setError(e.message || "Inventory load nahi ho paayi. Admin login check karein.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadInventory() }, [loadInventory])

  const activeProducts = products.filter(p => p.status !== "Archived")
  const totalUnits = activeProducts.reduce((sum, p) => sum + Number(p.stock || 0), 0)
  const lowStock = activeProducts.filter(p => Number(p.stock || 0) > 0 && Number(p.stock || 0) <= LOW_STOCK_LIMIT).length
  const outOfStock = activeProducts.filter(p => Number(p.stock || 0) === 0).length

  const visibleProducts = useMemo(() => products.filter(p => {
    const qty = Number(p.stock || 0)
    const archived = p.status === "Archived"
    const matchesFilter =
      filter === "all" ||
      (filter === "low" && !archived && qty > 0 && qty <= LOW_STOCK_LIMIT) ||
      (filter === "out" && !archived && qty === 0) ||
      (filter === "healthy" && !archived && qty > LOW_STOCK_LIMIT) ||
      (filter === "archived" && archived)
    const term = search.trim().toLowerCase()
    const matchesSearch = !term || [p.name, p.sku, p.category].join(" ").toLowerCase().includes(term)
    return matchesFilter && matchesSearch
  }), [products, search, filter])

  async function saveStock(product) {
    const raw = drafts[product.id]
    const stock = Number(raw)
    if (raw === "" || !Number.isInteger(stock) || stock < 0) {
      setError("Stock quantity 0 ya usse bada whole number hona chahiye.")
      return
    }
    if (stock === Number(product.stock || 0)) {
      setNotice("Is product ka stock pehle se same hai.")
      return
    }

    setSaving(product.id)
    setError("")
    setNotice("")
    try {
      const data = await apiRequest(`/products/${encodeURIComponent(product.id)}/stock`, {
        method: "PATCH",
        body: JSON.stringify({ stock })
      })
      setProducts(current => current.map(p => p.id === product.id ? data.product : p))
      setDrafts(current => ({ ...current, [product.id]: String(data.product.stock) }))
      setNotice(`${product.name}: stock successfully updated.`)
    } catch (e) {
      setError(e.message || "Stock update nahi hua.")
    } finally {
      setSaving("")
    }
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p>
          <h1 className="font-serif text-3xl text-[#071A32]">Inventory</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Live product stock · MongoDB inventory management</p>
        </div>
        <button onClick={loadInventory} disabled={loading} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white disabled:opacity-50">
          <RefreshCw size={14} /> {loading ? "Refreshing..." : "Refresh Inventory"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "ACTIVE PRODUCTS", value: activeProducts.length, icon: Package },
          { label: "TOTAL UNITS", value: totalUnits.toLocaleString("en-IN"), icon: CheckCircle2 },
          { label: "LOW STOCK (1–5)", value: lowStock, icon: AlertTriangle },
          { label: "OUT OF STOCK", value: outOfStock, icon: XCircle }
        ].map(item => {
          const Icon = item.icon
          return (
            <div key={item.label} className="rounded-xl border border-[#ECE7DE] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold tracking-wider text-[#89847B]">{item.label}</p>
                <Icon size={18} className="text-[#A17D50]" />
              </div>
              <p className="mt-3 text-3xl font-semibold text-[#071A32]">{item.value}</p>
            </div>
          )
        })}
      </div>

      {error && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {notice && <p className="rounded-lg border border-[#E8E0D6] bg-white p-3 text-sm text-[#725B3F]">{notice}</p>}

      <div className="rounded-xl border border-[#ECE7DE] bg-white p-4">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Search size={17} className="text-[#8A877F]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search product, SKU or category..." className="min-w-[180px] flex-1 bg-transparent py-2 text-sm outline-none" />
          <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded border border-[#EAE5DC] bg-white p-2 text-xs">
            <option value="all">All products</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
            <option value="healthy">Healthy stock</option>
            <option value="archived">Archived</option>
          </select>
          <span className="text-xs text-[#8A877F]">{visibleProducts.length} products</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-xs">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>
                {["PRODUCT", "CATEGORY", "PRICE", "CURRENT STOCK", "STOCK STATUS", "UPDATE STOCK"].map(x => <th key={x} className="px-4 py-3">{x}</th>)}
              </tr>
            </thead>
            <tbody>
              {visibleProducts.map(p => {
                const qty = Number(p.stock || 0)
                const archived = p.status === "Archived"
                const status = archived ? "Archived" : qty === 0 ? "Out of stock" : qty <= LOW_STOCK_LIMIT ? "Low stock" : "Healthy"
                const statusClass = archived || qty === 0 ? "bg-red-50 text-red-700" : qty <= LOW_STOCK_LIMIT ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-700"
                return (
                  <tr key={p.id} className="border-t border-[#F1EEE8]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.image && <img src={p.image} alt="" className="h-12 w-10 rounded object-cover" />}
                        <div>
                          <p className="font-medium text-[#071A32]">{p.name}</p>
                          <p className="mt-1 text-[10px] text-gray-500">SKU: {p.sku || "—"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{p.category || "—"}</td>
                    <td className="px-4 py-3 font-semibold">{money(p.price)}</td>
                    <td className="px-4 py-3 font-semibold tabular-nums">{qty}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${statusClass}`}>{status}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <input
                          aria-label={`Stock quantity for ${p.name}`}
                          type="number"
                          min="0"
                          step="1"
                          disabled={archived}
                          value={drafts[p.id] ?? String(qty)}
                          onChange={e => setDrafts(current => ({ ...current, [p.id]: e.target.value }))}
                          className="w-20 rounded border border-[#EAE5DC] px-2 py-2 text-sm disabled:bg-gray-100"
                        />
                        <button
                          onClick={() => saveStock(p)}
                          disabled={archived || saving === p.id || Number(drafts[p.id]) === qty}
                          className="flex items-center gap-1 rounded bg-[#071A32] px-3 py-2 text-[10px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Save size={12} /> {saving === p.id ? "Saving..." : "Save"}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {!loading && visibleProducts.length === 0 && (
                <tr><td colSpan="6" className="p-10 text-center text-gray-500">No matching products found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {loading && <p className="py-8 text-center text-sm text-gray-500">Loading live inventory...</p>}
        <p className="mt-4 text-[10px] text-[#89847B]">Low stock threshold: {LOW_STOCK_LIMIT} units or fewer. Archived products cannot be edited here.</p>
      </div>
    </div>
  )
}
