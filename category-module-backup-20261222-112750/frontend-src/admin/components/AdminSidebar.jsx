import { NavLink } from "react-router-dom"
import { X, Gem } from "lucide-react"
import { adminNavigation } from "../data/navigation"

export default function AdminSidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#071A32] text-white transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-6">
          <div>
            <div className="flex items-center gap-2">
              <Gem size={21} className="text-[#D9BD91]" />
              <span className="font-serif text-xl tracking-[0.12em]">LAKHNAVI</span>
            </div>
            <p className="mt-1 pl-7 text-[9px] tracking-[0.36em] text-[#D9BD91]">LIBAAS · ADMIN</p>
          </div>
          <button type="button" onClick={onClose} className="lg:hidden" aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {adminNavigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.2em] text-white/40">{group.title}</p>
              <div className="space-y-1">
                {group.items.map(({ label, path, icon: Icon }) => (
                  <NavLink
                    key={path}
                    to={path}
                    end={path === "/admin"}
                    onClick={onClose}
                    className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition ${isActive ? "bg-[#D9BD91] font-semibold text-[#071A32]" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
                  >
                    <Icon size={17} strokeWidth={1.7} />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-white/10 p-5">
          <p className="text-xs text-white/70">LAKHNAVI LIBAAS</p>
          <p className="mt-1 text-[10px] text-white/35">Store Management Portal</p>
        </div>
      </aside>
    </>
  )
}
