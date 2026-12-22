import { useEffect, useState } from "react"
import { Plus, Pencil, Trash2, X, Save, RefreshCw } from "lucide-react"
import { apiRequest } from "../../lib/api"

const emptyForm = {
  code: "", title: "", description: "", type: "percentage",
  value: "", minOrder: "0", maxDiscount: "0", usageLimit: "0",
  startsAt: "", expiresAt: "", isActive: true
}
const money = value => "\u20B9" + Number(value || 0).toLocaleString("en-IN")

export default function Discounts() {
  const [rows, setRows] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [modal, setModal] = useState(false)
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState("")
  const [search, setSearch] = useState("")

  async function load() {
    setLoading(true)
    try {
      const data = await apiRequest("/discounts")
      setRows(Array.isArray(data.discounts) ? data.discounts : [])
    } catch (e) {
      setNotice(e.message || "Coupons load nahi hue. Admin login check karein.")
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  function openCreate() {
    setEditing(null)
    setForm({ ...emptyForm })
    setNotice("")
    setModal(true)
  }

  function openEdit(row) {
    setEditing(row._id)
    setForm({
      code: row.code || "",
      title: row.title || "",
      description: row.description || "",
      type: row.type || "percentage",
      value: String(row.value ?? ""),
      minOrder: String(row.minOrder ?? 0),
      maxDiscount: String(row.maxDiscount ?? 0),
      usageLimit: String(row.usageLimit ?? 0),
      startsAt: row.startsAt ? new Date(row.startsAt).toISOString().slice(0, 16) : "",
      expiresAt: row.expiresAt ? new Date(row.expiresAt).toISOString().slice(0, 16) : "",
      isActive: row.isActive !== false
    })
    setNotice("")
    setModal(true)
  }

  async function save(event) {
    event.preventDefault()
    setBusy(true)
    setNotice("")
    const payload = {
      ...form,
      code: form.code.trim().toUpperCase(),
      value: Number(form.value),
      minOrder: Number(form.minOrder || 0),
      maxDiscount: Number(form.maxDiscount || 0),
      usageLimit: Number(form.usageLimit || 0),
      startsAt: form.startsAt ? new Date(form.startsAt).toISOString() : new Date().toISOString(),
      expiresAt: form.expiresAt ? new Date(form.expiresAt).toISOString() : null
    }
    try {
      await apiRequest(editing ? `/discounts/${editing}` : "/discounts", {
        method: editing ? "PATCH" : "POST",
        body: JSON.stringify(payload)
      })
      setModal(false)
      setNotice(editing ? "Coupon updated successfully." : "Coupon created successfully.")
      await load()
    } catch (e) {
      setNotice(e.message || "Coupon save nahi hua.")
    } finally { setBusy(false) }
  }

  async function toggle(row) {
    try {
      await apiRequest(`/discounts/${row._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !row.isActive })
      })
      await load()
    } catch (e) { setNotice(e.message || "Status update nahi hua.") }
  }

  async function remove(row) {
    if (!window.confirm(`Delete coupon ${row.code}?`)) return
    try {
      await apiRequest(`/discounts/${row._id}`, { method: "DELETE" })
      setNotice("Coupon deleted.")
      await load()
    } catch (e) { setNotice(e.message || "Coupon delete nahi hua.") }
  }

  const visible = rows.filter(row =>
    `${row.code} ${row.title} ${row.description}`.toLowerCase().includes(search.toLowerCase())
  )

  const field = "w-full rounded-lg border border-[#e5dfd5] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#9b7770]"

  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MARKETING</p>
        <h1 className="font-serif text-3xl text-[#071A32]">Discounts & Coupons</h1>
        <p className="mt-2 text-sm text-[#8A877F]">Manage promotional codes and coupon rules.</p>
      </div>
      <div className="flex gap-2">
        <button onClick={load} className="rounded-lg border border-[#e5dfd5] bg-white p-3" title="Refresh"><RefreshCw size={16}/></button>
        <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white"><Plus size={15}/> Create Coupon</button>
      </div>
    </div>

    {notice && <p role="status" className="rounded-lg border border-[#e8e0d6] bg-white p-3 text-sm">{notice}</p>}

    <div className="rounded-xl border border-[#ECE7DE] bg-white p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search coupon code..." className={`${field} max-w-sm`}/>
        <span className="text-xs text-[#8A877F]">{visible.length} coupon(s)</span>
      </div>
      {loading ? <p className="p-8 text-center text-sm text-gray-500">Loading coupons...</p> :
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>{["CODE / TITLE","DISCOUNT","MINIMUM ORDER","USAGE","STATUS","ACTIONS"].map(x => <th key={x} className="px-4 py-3">{x}</th>)}</tr>
            </thead>
            <tbody>
              {visible.map(row => <tr key={row._id} className="border-t border-[#F1EEE8]">
                <td className="px-4 py-4"><strong className="text-[#071A32]">{row.code}</strong><p className="mt-1 text-gray-500">{row.title}</p></td>
                <td className="px-4 py-4">{row.type === "percentage" ? `${row.value}%` : money(row.value)}</td>
                <td className="px-4 py-4">{money(row.minOrder)}</td>
                <td className="px-4 py-4">{row.usedCount || 0} / {row.usageLimit || "Unlimited"}</td>
                <td className="px-4 py-4">
                  <button onClick={() => toggle(row)} className={`rounded-full px-3 py-1 text-[10px] ${row.isActive ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                    {row.isActive ? "Active" : "Inactive"}
                  </button>
                  <p className="mt-1 text-[10px] text-gray-400">{row.status}</p>
                </td>
                <td className="px-4 py-4">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(row)} className="rounded border p-2" title="Edit"><Pencil size={14}/></button>
                    <button onClick={() => remove(row)} className="rounded border p-2 text-red-600" title="Delete"><Trash2 size={14}/></button>
                  </div>
                </td>
              </tr>)}
              {!visible.length && <tr><td colSpan="6" className="p-8 text-center text-gray-500">No coupons found.</td></tr>}
            </tbody>
          </table>
        </div>
      }
    </div>

    {modal && <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <form onSubmit={save} className="my-8 w-full max-w-2xl space-y-4 rounded-xl bg-white p-5 shadow-2xl md:p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-[#071A32]">{editing ? "Edit Coupon" : "Create Coupon"}</h2>
          <button type="button" onClick={() => setModal(false)}><X size={20}/></button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs">Coupon code *
            <input required maxLength="30" value={form.code} onChange={e => setForm({...form,code:e.target.value.toUpperCase()})} placeholder="WELCOME10" className={field}/>
          </label>
          <label className="text-xs">Display title *
            <input required value={form.title} onChange={e => setForm({...form,title:e.target.value})} placeholder="Welcome offer" className={field}/>
          </label>
          <label className="text-xs">Discount type
            <select value={form.type} onChange={e => setForm({...form,type:e.target.value})} className={field}><option value="percentage">Percentage</option><option value="fixed">Fixed amount</option></select>
          </label>
          <label className="text-xs">Discount value *
            <input required type="number" min="0.01" max={form.type === "percentage" ? 100 : undefined} step="0.01" value={form.value} onChange={e => setForm({...form,value:e.target.value})} className={field}/>
          </label>
          <label className="text-xs">Minimum order value
            <input type="number" min="0" value={form.minOrder} onChange={e => setForm({...form,minOrder:e.target.value})} className={field}/>
          </label>
          <label className="text-xs">Maximum discount (0 = no cap)
            <input type="number" min="0" value={form.maxDiscount} onChange={e => setForm({...form,maxDiscount:e.target.value})} className={field}/>
          </label>
          <label className="text-xs">Usage limit (0 = unlimited)
            <input type="number" min="0" value={form.usageLimit} onChange={e => setForm({...form,usageLimit:e.target.value})} className={field}/>
          </label>
          <label className="text-xs">Starts at
            <input type="datetime-local" value={form.startsAt} onChange={e => setForm({...form,startsAt:e.target.value})} className={field}/>
          </label>
          <label className="text-xs">Expires at (optional)
            <input type="datetime-local" value={form.expiresAt} onChange={e => setForm({...form,expiresAt:e.target.value})} className={field}/>
          </label>
          <label className="flex items-center gap-2 self-end pb-3 text-xs"><input type="checkbox" checked={form.isActive} onChange={e => setForm({...form,isActive:e.target.checked})}/> Coupon active</label>
        </div>
        <label className="block text-xs">Description
          <textarea rows="2" value={form.description} onChange={e => setForm({...form,description:e.target.value})} className={field}/>
        </label>
        <div className="flex justify-end gap-2 border-t pt-4">
          <button type="button" onClick={() => setModal(false)} className="rounded-lg border px-4 py-3 text-xs">Cancel</button>
          <button disabled={busy} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-5 py-3 text-xs text-white disabled:opacity-50"><Save size={14}/>{busy ? "Saving..." : "Save Coupon"}</button>
        </div>
      </form>
    </div>}
  </div>
}
