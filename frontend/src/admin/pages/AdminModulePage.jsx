import { useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { Search, Plus, Pencil, Trash2, X, Save } from "lucide-react"
import { moduleConfig } from "../data/modules"
import { useStoreData } from "../../context/StoreDataContext"

const emptyProduct = {
  name: "",
  category: "Chikankari",
  price: "",
  oldPrice: "",
  image: "",
  tag: "New Arrival",
  stock: "0",
  status: "Active"
}

const money = value => "₹" + Number(value || 0).toLocaleString("en-IN")

export default function AdminModulePage() {
  const { section } = useParams()
  const config = moduleConfig[section]
  const { products, addProduct, updateProduct, deleteProduct, orders, updateOrderStatus } = useStoreData()
  const [search, setSearch] = useState("")
  const [modal, setModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyProduct)

  const filteredProducts = useMemo(() =>
    products.filter(p =>
      [p.name, p.category, p.tag].join(" ").toLowerCase().includes(search.toLowerCase())
    ), [products, search])

  if (!config) {
    return <div className="rounded-xl border bg-white p-10 text-center">Page not found</div>
  }

  function openAdd() {
    setEditingId(null)
    setForm(emptyProduct)
    setModal(true)
  }

  function openEdit(product) {
    setEditingId(product.id)
    setForm({
      ...emptyProduct,
      ...product,
      price: String(product.price ?? ""),
      oldPrice: String(product.oldPrice ?? ""),
      stock: String(product.stock ?? "0")
    })
    setModal(true)
  }

  function submitProduct(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.price || Number(form.price) <= 0) {
      window.alert("Product name aur valid price required hai.")
      return
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      stock: Math.max(0, Number(form.stock) || 0)
    }

    if (editingId !== null) updateProduct(editingId, payload)
    else addProduct(payload)

    setModal(false)
    setForm(emptyProduct)
  }

  if (section === "products") {
    return (
      <div className="space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p>
            <h1 className="font-serif text-3xl text-[#071A32]">Products</h1>
            <p className="mt-2 text-sm text-[#8A877F]">Manage products shown on your customer website.</p>
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white">
            <Plus size={15}/> Add Product
          </button>
        </div>

        <div className="rounded-xl border border-[#ECE7DE] bg-white p-4">
          <div className="mb-5 flex items-center gap-3">
            <Search size={17} className="text-[#8A877F]"/>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="w-full bg-transparent py-2 text-sm outline-none"/>
            <span className="whitespace-nowrap text-xs text-[#8A877F]">{filteredProducts.length} products</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-xs">
              <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
                <tr>{["PRODUCT","CATEGORY","PRICE","STOCK","STATUS","ACTIONS"].map(x => <th key={x} className="px-4 py-3">{x}</th>)}</tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => (
                  <tr key={product.id} className="border-t border-[#F1EEE8]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.image && <img src={product.image} alt="" className="h-12 w-10 rounded object-cover"/>}
                        <span className="font-medium text-[#071A32]">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{product.category}</td>
                    <td className="px-4 py-3 font-semibold">{money(product.price)}</td>
                    <td className="px-4 py-3">{product.stock ?? "—"}</td>
                    <td className="px-4 py-3">{product.status || "Active"}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button title="Edit" onClick={() => openEdit(product)}><Pencil size={15}/></button>
                        <button title="Delete" onClick={() => {
                          if (window.confirm(`Delete ${product.name}?`)) deleteProduct(product.id)
                        }} className="text-red-600"><Trash2 size={15}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!filteredProducts.length && <tr><td colSpan="6" className="p-8 text-center text-[#89847B]">No products found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {modal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
            <form onSubmit={submitProduct} className="max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-[#071A32]">{editingId !== null ? "Edit Product" : "Add Product"}</h2>
                <button type="button" onClick={() => setModal(false)}><X size={20}/></button>
              </div>
              <label className="block text-xs">Product name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} className="mt-1 w-full rounded border p-3"/></label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs">Category<select value={form.category} onChange={e => setForm({...form,category:e.target.value})} className="mt-1 w-full rounded border bg-white p-3">{["Chikankari","Sarees","Anarkali","Festive","Accessories"].map(x=><option key={x}>{x}</option>)}</select></label>
                <label className="text-xs">Tag<select value={form.tag} onChange={e => setForm({...form,tag:e.target.value})} className="mt-1 w-full rounded border bg-white p-3">{["New Arrival","Bestseller","Last Pieces","Regular"].map(x=><option key={x}>{x}</option>)}</select></label>
                <label className="text-xs">Price (₹)<input required type="number" min="1" value={form.price} onChange={e => setForm({...form,price:e.target.value})} className="mt-1 w-full rounded border p-3"/></label>
                <label className="text-xs">Old price (₹)<input type="number" min="0" value={form.oldPrice} onChange={e => setForm({...form,oldPrice:e.target.value})} className="mt-1 w-full rounded border p-3"/></label>
                <label className="text-xs">Stock<input type="number" min="0" value={form.stock} onChange={e => setForm({...form,stock:e.target.value})} className="mt-1 w-full rounded border p-3"/></label>
                <label className="text-xs">Status<select value={form.status} onChange={e => setForm({...form,status:e.target.value})} className="mt-1 w-full rounded border bg-white p-3"><option>Active</option><option>Draft</option><option>Archived</option></select></label>
              </div>
              <label className="block text-xs">Product image URL<input value={form.image} onChange={e => setForm({...form,image:e.target.value})} placeholder="https://..." className="mt-1 w-full rounded border p-3"/></label>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)} className="border px-5 py-3 text-xs">Cancel</button>
                <button type="submit" className="flex items-center gap-2 bg-[#071A32] px-5 py-3 text-xs text-white"><Save size={15}/> Save Product</button>
              </div>
            </form>
          </div>
        )}
      </div>
    )
  }

  if (section === "orders") {
    return (
      <div className="space-y-6">
        <div><h1 className="font-serif text-3xl text-[#071A32]">Orders</h1><p className="mt-2 text-sm text-[#8A877F]">Customer orders saved in this browser.</p></div>
        <div className="overflow-x-auto rounded-xl border bg-white p-4">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead><tr>{["ORDER","CUSTOMER","DATE","TOTAL","STATUS","UPDATE"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead>
            <tbody>{orders.map(order=><tr key={order.id} className="border-t">
              <td className="p-3 font-semibold">{order.id}</td>
              <td className="p-3">{order.customer?.name || "Customer"}</td>
              <td className="p-3">{new Date(order.createdAt).toLocaleDateString("en-IN")}</td>
              <td className="p-3">{money(order.total)}</td>
              <td className="p-3">{order.status}</td>
              <td className="p-3"><select value={order.status || "Pending"} onChange={e=>updateOrderStatus(order.id,e.target.value)} className="rounded border bg-white p-2"><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></td>
            </tr>)}
            {!orders.length && <tr><td colSpan="6" className="p-8 text-center text-gray-500">Abhi koi customer order nahi hai.</td></tr>}</tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-7">
      <div>
        <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p>
        <h1 className="font-serif text-3xl text-[#071A32]">{config.title}</h1>
        <p className="mt-2 text-sm text-[#8A877F]">{config.description}</p>
      </div>
      <div className="rounded-xl border border-[#ECE7DE] bg-white p-6 text-sm text-[#77736B]">
        This section will be connected in the next frontend implementation phase.
      </div>
    </div>
  )
}
