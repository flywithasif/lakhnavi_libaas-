import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Search, Package, IndianRupee, ShoppingBag, RefreshCw } from "lucide-react"

const statuses = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"]

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`

function readOrders() {
  try {
    return JSON.parse(window.localStorage.getItem("lakhnavi-orders") || "[]")
  } catch {
    return []
  }
}

export default function AdminOrders() {
  const [orders, setOrders] = useState(readOrders)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase()

    return orders.filter((order) => {
      const matchesSearch =
        !query ||
        order.id?.toLowerCase().includes(query) ||
        order.customer?.name?.toLowerCase().includes(query) ||
        order.customer?.phone?.includes(query)

      const matchesFilter = filter === "All" || order.status === filter
      return matchesSearch && matchesFilter
    })
  }, [orders, search, filter])

  const revenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + Number(order.total || 0), 0)

  function updateStatus(orderId, status) {
    const updated = orders.map((order) =>
      order.id === orderId ? { ...order, status } : order
    )
    setOrders(updated)
    window.localStorage.setItem("lakhnavi-orders", JSON.stringify(updated))
  }

  function refreshOrders() {
    setOrders(readOrders())
  }

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-brand-gold">LAKHNAVI LIBAAS</p>
            <h1 className="mt-2 font-display text-4xl">Order Management</h1>
            <p className="mt-2 text-sm text-brand-muted">Manage customer orders in this browser preview.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={refreshOrders} className="inline-flex items-center gap-2 border border-[#d9d0c4] px-4 py-3 text-xs">
              <RefreshCw size={14} /> Refresh
            </button>
            <Link to="/shop" className="bg-brand-dark px-4 py-3 text-xs text-white">View Store</Link>
          </div>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="border border-[#e5ddd1] bg-white p-6">
            <ShoppingBag size={20} className="text-brand-gold" />
            <p className="mt-5 text-xs text-brand-muted">Total orders</p>
            <p className="mt-1 font-display text-3xl">{orders.length}</p>
          </div>
          <div className="border border-[#e5ddd1] bg-white p-6">
            <IndianRupee size={20} className="text-brand-gold" />
            <p className="mt-5 text-xs text-brand-muted">Order value (excluding cancelled)</p>
            <p className="mt-1 font-display text-3xl">{money(revenue)}</p>
          </div>
          <div className="border border-[#e5ddd1] bg-white p-6">
            <Package size={20} className="text-brand-gold" />
            <p className="mt-5 text-xs text-brand-muted">Pending orders</p>
            <p className="mt-1 font-display text-3xl">{orders.filter((order) => order.status === "Pending").length}</p>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 border border-[#e5ddd1] bg-white p-4 md:flex-row">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order ID, customer or phone..." className="w-full border border-[#e5ddd1] py-3 pl-11 pr-4 text-sm outline-none focus:border-brand-gold" />
          </div>
          <select value={filter} onChange={(event) => setFilter(event.target.value)} className="border border-[#e5ddd1] bg-white px-4 py-3 text-sm outline-none">
            <option value="All">All statuses</option>
            {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </div>

        <div className="mt-5 overflow-x-auto border border-[#e5ddd1] bg-white">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-[#f0ebe2] text-[10px] uppercase tracking-wider text-brand-muted">
              <tr>
                <th className="p-4">Order</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Items</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-t border-[#eee8df] align-top">
                  <td className="p-4 font-medium">{order.id}</td>
                  <td className="p-4">
                    <p>{order.customer?.name}</p>
                    <p className="mt-1 text-xs text-brand-muted">{order.customer?.phone}</p>
                    <p className="text-xs text-brand-muted">{order.customer?.city}</p>
                  </td>
                  <td className="p-4 text-xs text-brand-muted">{new Date(order.createdAt).toLocaleDateString("en-IN")}</td>
                  <td className="p-4">{order.items?.reduce((sum, item) => sum + item.quantity, 0) || 0}</td>
                  <td className="p-4 font-medium">{money(order.total)}</td>
                  <td className="p-4 text-xs">{order.paymentMethod === "cod" ? "COD" : "Online preference"}</td>
                  <td className="p-4">
                    <select value={order.status || "Pending"} onChange={(event) => updateStatus(order.id, event.target.value)} className="border border-[#ded5c9] bg-white px-2 py-2 text-xs outline-none">
                      {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
              {!filteredOrders.length && (
                <tr>
                  <td colSpan="7" className="p-12 text-center text-sm text-brand-muted">
                    {orders.length ? "No orders match your search." : "No orders yet. Place a test order from the store to see it here."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs leading-6 text-brand-muted">
          Prototype limitation: this dashboard reads browser localStorage. It has no admin authentication, shared database, live notifications or server-side order records. Do not use it to manage real customer orders yet.
        </p>
      </div>
    </main>
  )
}
