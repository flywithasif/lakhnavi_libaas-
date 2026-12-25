import { useEffect, useState } from "react"
import { api } from "../../lib/api"

export default function MyTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadTickets() {
    setLoading(true)
    setError("")
    try {
      const data = await api.supportTickets.mine()
      setTickets(Array.isArray(data.tickets) ? data.tickets : [])
    } catch (err) {
      setError(err.message || "Tickets load nahi ho sake.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadTickets() }, [])

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="text-[10px] tracking-[0.22em] text-[#A17D50] mb-2">CUSTOMER CARE</p>
          <h2 className="font-serif text-2xl text-[#071A32]">My Support Tickets</h2>
        </div>
        <button onClick={loadTickets} disabled={loading}
          className="border border-[#071A32] rounded-full px-5 py-2 text-xs text-[#071A32] disabled:opacity-50">
          Refresh
        </button>
      </div>

      {loading && <p className="bg-white border rounded-xl p-8 text-center text-sm text-gray-500">Loading your tickets...</p>}
      {error && <p className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">{error}</p>}

      {!loading && !error && !tickets.length &&
        <p className="bg-white border rounded-xl p-8 text-center text-sm text-gray-500">
          You have not raised any tickets yet.
        </p>
      }

      {!loading && tickets.map(ticket => (
        <article key={ticket._id} className="bg-white border border-[#ECE7DE] rounded-xl p-5 mb-3">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <h3 className="font-semibold text-[#071A32]">{ticket.subject}</h3>
              <p className="text-xs text-gray-500 mt-2">
                {ticket.category} · {new Date(ticket.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
            <span className="text-xs text-[#A17D4F] font-semibold">{ticket.status}</span>
          </div>

          {ticket.orderId && <p className="text-xs text-gray-500 mt-3">Order: {ticket.orderId}</p>}
          <p className="text-sm text-gray-700 mt-3 whitespace-pre-wrap">{ticket.message}</p>

          {!!ticket.replies?.length && (
            <div className="mt-4 border-t pt-4 space-y-3">
              <p className="text-[10px] tracking-widest text-[#A17D50]">CONVERSATION</p>
              {ticket.replies.map((reply, index) => (
                <div key={reply._id || index} className="rounded-lg bg-[#FAF9F6] p-3">
                  <div className="flex justify-between gap-2 text-xs">
                    <b className="text-[#071A32]">{reply.sender === "admin" ? "Lakhnavi Libaas Support" : "You"}</b>
                    <span className="text-gray-400">{new Date(reply.createdAt).toLocaleString("en-IN")}</span>
                  </div>
                  <p className="text-sm mt-2 whitespace-pre-wrap">{reply.message}</p>
                </div>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  )
}
