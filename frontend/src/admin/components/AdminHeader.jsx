import { Bell, Menu, Search, ExternalLink } from "lucide-react"
import { Link } from "react-router-dom"

export default function AdminHeader({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#EAE5DC] bg-white/95 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onMenuClick} className="rounded-lg p-2 text-[#071A32] hover:bg-[#F5F1EA] lg:hidden" aria-label="Open menu">
          <Menu size={21} />
        </button>
        <div className="hidden items-center gap-2 rounded-lg bg-[#F7F5F0] px-3 py-2 text-sm text-[#8A877F] md:flex">
          <Search size={16} />
          <span>Search admin...</span>
          <kbd className="ml-8 rounded border border-[#E3DED4] px-1.5 py-0.5 text-[10px]">⌘ K</kbd>
        </div>
        <span className="text-sm font-medium text-[#071A32] md:hidden">Admin Portal</span>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <Link to="/" target="_blank" className="hidden items-center gap-2 text-xs font-medium text-[#81786D] hover:text-[#071A32] sm:flex">
          View Store <ExternalLink size={14} />
        </Link>
        <button type="button" className="relative rounded-full p-2 text-[#071A32] hover:bg-[#F5F1EA]" aria-label="Notifications">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#B77A69]" />
        </button>
        <div className="flex items-center gap-2 border-l border-[#EAE5DC] pl-3 md:pl-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071A32] font-serif text-sm text-[#D9BD91]">A</div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-[#071A32]">Administrator</p>
            <p className="text-[10px] text-[#8A877F]">Store Owner</p>
          </div>
        </div>
      </div>
    </header>
  )
}
