import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../lib/api"

export default function RaiseTicket() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    category: "Order issue",
    subject: "",
    orderId: "",
    message: ""
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const update = (key, value) =>
    setForm(current => ({ ...current, [key]: value }))

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError("")
    try {
      await api.supportTickets.create(form)
      navigate("/account/tickets")
    } catch (err) {
      setError(err.message || "Ticket submit nahi hua.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="bg-white border border-[#ECE7DE] rounded-2xl p-6 space-y-4">
      <div>
        <p className="text-[10px] tracking-[0.22em] text-[#A17D50] mb-2">CUSTOMER CARE</p>
        <h2 className="font-serif text-2xl text-[#071A32]">Raise a Support Ticket</h2>
        <p className="text-sm text-gray-500 mt-2">Our support team will review your query and respond here.</p>
      </div>

      <label className="block text-xs text-[#555]">
        Category
        <select className="block w-full border rounded-lg p-3 mt-2 bg-white"
          value={form.category} onChange={e => update("category", e.target.value)}>
          {["Order issue","Payment issue","Delivery issue","Return or exchange","Product query","Account issue","Other"].map(x =>
            <option key={x}>{x}</option>
          )}
        </select>
      </label>

      <label className="block text-xs text-[#555]">
        Subject
        <input required maxLength={150} value={form.subject}
          onChange={e => update("subject", e.target.value)}
          className="block w-full border rounded-lg p-3 mt-2" />
      </label>

      <label className="block text-xs text-[#555]">
        Order ID (optional)
        <input value={form.orderId} onChange={e => update("orderId", e.target.value)}
          className="block w-full border rounded-lg p-3 mt-2" />
      </label>

      <label className="block text-xs text-[#555]">
        Description
        <textarea required minLength={10} maxLength={5000} rows="5"
          value={form.message} onChange={e => update("message", e.target.value)}
          className="block w-full border rounded-lg p-3 mt-2" />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button disabled={busy}
        className="bg-[#071A32] text-white rounded-full px-7 py-3 text-xs disabled:opacity-50">
        {busy ? "Submitting..." : "Submit Ticket"}
      </button>
    </form>
  )
}
