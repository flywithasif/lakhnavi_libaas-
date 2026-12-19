import { useState } from "react"
import { useParams } from "react-router-dom"
import { Search, Download, Plus, MoreHorizontal, SlidersHorizontal } from "lucide-react"
import { moduleConfig } from "../data/modules"

export default function AdminModulePage() {
  const { section } = useParams()
  const config = moduleConfig[section]
  const [search, setSearch] = useState("")

  if (!config) {
    return (
      <div className="rounded-xl border border-[#ECE7DE] bg-white p-10 text-center">
        <h1 className="font-serif text-2xl text-[#071A32]">Page not found</h1>
        <p className="mt-2 text-sm text-[#8A877F]">This admin section does not exist.</p>
      </div>
    )
  }

  const filteredRows = config.rows.filter((row) => row.join(" ").toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-[#A17D50]">STORE MANAGEMENT</p>
          <h1 className="font-serif text-3xl text-[#071A32] md:text-[34px]">{config.title}</h1>
          <p className="mt-2 text-sm text-[#8A877F]">{config.description}</p>
        </div>
        <button type="button" onClick={() => window.alert("This is a frontend demo. Backend functionality will be connected later.")} className="flex items-center gap-2 rounded-lg bg-[#071A32] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#A17D50]">
          <Plus size={15} /> {config.button}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["TOTAL RECORDS", String(config.rows.length), "Sample entries"],
          ["ACTIVE VIEW", config.title, "Current section"],
          ["DATA SOURCE", "Demo mode", "Backend not connected"]
        ].map(([label, value, note]) => (
          <div key={label} className="rounded-xl border border-[#ECE7DE] bg-white p-5">
            <p className="text-[10px] font-semibold tracking-widest text-[#969087]">{label}</p>
            <p className="mt-3 font-serif text-xl text-[#071A32]">{value}</p>
            <p className="mt-1 text-[11px] text-[#A09A90]">{note}</p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-xl border border-[#ECE7DE] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE5] p-5">
          <div>
            <h2 className="font-serif text-xl text-[#071A32]">{config.title} List</h2>
            <p className="mt-1 text-xs text-[#969087]">Showing sample frontend records</p>
          </div>
          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-[#EAE5DC] px-3 py-2 sm:w-56">
              <Search size={15} className="shrink-0 text-[#969087]" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search records..." className="w-full bg-transparent text-xs outline-none placeholder:text-[#AAA49A]" />
            </div>
            <button type="button" aria-label="Filter records" onClick={() => window.alert("Filters will be connected in the next development step.")} className="rounded-lg border border-[#EAE5DC] p-2.5 text-[#77736B] hover:bg-[#F7F5F0]"><SlidersHorizontal size={16} /></button>
            <button type="button" aria-label="Export records" onClick={() => window.alert("Export will be connected with real data later.")} className="rounded-lg border border-[#EAE5DC] p-2.5 text-[#77736B] hover:bg-[#F7F5F0]"><Download size={16} /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#FAF9F6] text-[10px] tracking-wider text-[#89847B]">
              <tr>
                {config.columns.map((column) => <th key={column} className="px-5 py-4 font-semibold">{column}</th>)}
                <th className="px-5 py-4 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, index) => (
                <tr key={index} className="border-t border-[#F1EEE8] text-xs hover:bg-[#FCFBF9]">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className={`px-5 py-4 ${cellIndex === 0 ? "font-semibold text-[#071A32]" : "text-[#77736B]"}`}>
                      {cell}
                    </td>
                  ))}
                  <td className="px-5 py-4 text-right">
                    <button type="button" aria-label="More actions" onClick={() => window.alert("Record actions will be connected later.")} className="rounded p-1 text-[#8A877F] hover:bg-[#F1EEE8]"><MoreHorizontal size={17} /></button>
                  </td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr><td colSpan={config.columns.length + 1} className="px-5 py-12 text-center text-sm text-[#969087]">No matching records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[#F0ECE5] px-5 py-4 text-[11px] text-[#969087]">
          {filteredRows.length} sample record(s)
        </div>
      </section>
      <p className="text-[11px] text-[#A09A90]">Note: This page currently uses sample data. Create, edit, delete, filters and exports require backend integration.</p>
    </div>
  )
}
