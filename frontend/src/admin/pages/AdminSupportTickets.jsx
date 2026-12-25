import { useEffect, useState } from "react"
import { apiRequest } from "../../lib/api"

const statuses = ["Open", "In Progress", "Resolved", "Closed"]

export default function AdminSupportTickets() {
  const [tickets, setTickets] = useState([])
  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [reply, setReply] = useState("")
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState("")

  async function loadTickets() {
    setLoading(true)
    setNotice("")
    try {
      const query = new URLSearchParams({ status: filter, search })
      const data = await apiRequest(`/tickets/admin/all?${query}`)
      setTickets(data.tickets || [])
      setSelected(current => current
        ? (data.tickets || []).find(t => t._id === current._id) || null
        : null)
    } catch (error) {
      setNotice(error.message || "Tickets load nahi ho sake.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTickets()
  }, [filter])

  async function sendReply(event) {
    event.preventDefault()
    if (!selected || !reply.trim()) return
    setBusy(true)
    setNotice("")
    try {
      const data = await apiRequest(`/tickets/${selected._id}/replies`, {
        method: "POST",
        body: JSON.stringify({ message: reply.trim() })
      })
      setSelected(data.ticket)
      setReply("")
      await loadTickets()
      setSelected(data.ticket)
      setNotice("Reply sent successfully.")
    } catch (error) {
      setNotice(error.message || "Reply send nahi hua.")
    } finally {
      setBusy(false)
    }
  }

  async function updateStatus(status) {
    if (!selected) return
    setBusy(true)
    setNotice("")
    try {
      const data = await apiRequest(`/tickets/${selected._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      })
      setSelected(data.ticket)
      await loadTickets()
      setSelected(data.ticket)
      setNotice("Ticket status updated.")
    } catch (error) {
      setNotice(error.message || "Status update nahi hua.")
    } finally {
      setBusy(false)
    }
  }

  const moneyDate = date => date
    ? new Date(date).toLocaleString("en-IN")
    : "—"

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">CUSTOMER CARE</p>
          <h1 className="font-serif text-3xl text-[#071A32]">Support Tickets</h1>
          <p className="mt-2 text-sm text-[#8A877F]">Customer queries and support conversations · MongoDB</p>
        </div>
        <button onClick={loadTickets} disabled={loading}
          className="rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white disabled:opacity-50">
          {loading ? "Loading..." : "Refresh Tickets"}
        </button>
      </div>

      {notice && <p className="rounded-lg border border-[#ECE7DE] bg-white p-3 text-sm">{notice}</p>}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["Total tickets", tickets.length],
          ["Open tickets", tickets.filter(t => t.status === "Open").length],
          ["In progress", tickets.filter(t => t.status === "In Progress").length]
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-[#ECE7DE] bg-white p-5">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="mt-2 font-serif text-2xl text-[#071A32]">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_1.1fr]">
        <section className="rounded-xl border border-[#ECE7DE] bg-white p-4">
          <div className="mb-4 flex flex-wrap gap-2">
            <input value={search} onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === "Enter" && loadTickets()}
              placeholder="Search ticket, customer or order..."
              className="min-w-0 flex-1 rounded-lg border p-3 text-xs" />
            <button onClick={loadTickets} className="rounded-lg border px-4 text-xs">Search</button>
          </div>

          <select value={filter} onChange={e => setFilter(e.target.value)}
            className="mb-4 w-full rounded-lg border bg-white p-3 text-xs">
            <option value="all">All tickets</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {loading && <p className="p-6 text-center text-sm text-gray-500">Loading tickets...</p>}
          {!loading && !tickets.length && <p className="p-8 text-center text-sm text-gray-500">No tickets found.</p>}

          <div className="max-h-[650px] space-y-2 overflow-y-auto">
            {tickets.map(ticket => (
              <button key={ticket._id} onClick={() => setSelected(ticket)}
                className={`w-full rounded-lg border p-4 text-left transition ${selected?._id === ticket._id ? "border-[#A17D50] bg-[#FAF9F6]" : "border-[#EEEAE3] hover:bg-[#FAF9F6]"}`}>
                <div className="flex justify-between gap-2">
                  <b className="text-sm text-[#071A32]">{ticket.subject}</b>
                  <span className="text-[10px] text-[#A17D50]">{ticket.status}</span>
                </div>
                <p className="mt-2 text-xs text-gray-500">{ticket.customerName} · {ticket.customerEmail}</p>
                <p className="mt-1 text-[10px] text-gray-400">{ticket.category} · {moneyDate(ticket.createdAt)}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#ECE7DE] bg-white p-5">
          {!selected ? (
            <div className="flex min-h-64 items-center justify-center text-center text-sm text-gray-400">
              Select a ticket to view its details and reply.
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#A17D50]">TICKET DETAILS</p>
                <h2 className="mt-2 font-serif text-2xl text-[#071A32]">{selected.subject}</h2>
                <p className="mt-2 text-xs text-gray-500">{selected.customerName} · {selected.customerEmail}</p>
                <p className="mt-1 text-xs text-gray-500">{selected.category} · {moneyDate(selected.createdAt)}</p>
                {selected.orderId && <p className="mt-2 text-xs">Order ID: {selected.orderId}</p>}
              </div>

              <div className="rounded-lg bg-[#FAF9F6] p-4">
                <p className="mb-2 text-[10px] font-semibold tracking-widest text-[#A17D50]">CUSTOMER MESSAGE</p>
                <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">{selected.message}</p>
              </div>

              <label className="block text-xs font-medium text-[#071A32]">
                Ticket status
                <select disabled={busy} value={selected.status}
                  onChange={e => updateStatus(e.target.value)}
                  className="mt-2 w-full rounded-lg border bg-white p-3">
                  {statuses.map(s => <option key={s}>{s}</option>)}
                </select>
              </label>

              <div className="space-y-3 border-t pt-4">
                <p className="text-[10px] font-semibold tracking-widest text-[#A17D50]">CONVERSATION</p>
                {(selected.replies || []).map((item, index) => (
                  <div key={item._id || index} className="rounded-lg border p-3">
                    <p className="text-xs font-semibold text-[#071A32]">
                      {item.sender === "admin" ? "Support Team" : item.senderName}
                    </p>
                    <p className="mt-2 whitespace-pre-wrap text-sm">{item.message}</p>
                    <p className="mt-2 text-[10px] text-gray-400">{moneyDate(item.createdAt)}</p>
                  </div>
                ))}
                {!selected.replies?.length && <p className="text-xs text-gray-400">No replies yet.</p>}
              </div>

              <form onSubmit={sendReply} className="space-y-3 border-t pt-4">
                <label className="block text-xs font-medium text-[#071A32]">Reply to customer</label>
                <textarea required rows="4" maxLength={5000} value={reply}
                  onChange={e => setReply(e.target.value)}
                  placeholder="Write your support response..."
                  className="w-full rounded-lg border p-3 text-sm" />
                <button disabled={busy || !reply.trim()}
                  className="rounded-lg bg-[#071A32] px-6 py-3 text-xs font-semibold text-white disabled:opacity-50">
                  {busy ? "Please wait..." : "Send Reply"}
                </button>
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
