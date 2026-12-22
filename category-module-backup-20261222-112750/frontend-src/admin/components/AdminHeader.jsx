import { Bell, Menu, Search, ExternalLink, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminHeader({ onMenuClick, admin, onLogout }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#EAE5DC] bg-white/95 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onMenuClick} className="rounded-lg p-2 text-[#071A32] hover:bg-[#F5F1EA] lg:hidden" aria-label="Open menu">
          <Menu size={21} />
        </button>
        <div className="hidden items-center gap-2 rounded-lg bg-[#F7F5F0] px-3 py-2 text-sm text-[#8A877F] md:flex">
          <Search size={16} />
          <span>Admin Portal</span>
        </div>
        <span className="text-sm font-medium text-[#071A32] md:hidden">Admin Portal</span>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <Link to="/" target="_blank" rel="noreferrer" className="hidden items-center gap-2 text-xs font-medium text-[#81786D] hover:text-[#071A32] sm:flex">
          View Store <ExternalLink size={14} />
        </Link>
        <button type="button" className="relative rounded-full p-2 text-[#071A32] hover:bg-[#F5F1EA]" aria-label="Notifications">
          <Bell size={19} />
        </button>
        <div className="flex items-center gap-2 border-l border-[#EAE5DC] pl-3 md:pl-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071A32] font-serif text-sm uppercase text-[#D9BD91]">
            {(admin?.name || "A").charAt(0)}
          </div>
          <div className="hidden sm:block">
            <p className="max-w-[150px] truncate text-xs font-semibold text-[#071A32]">{admin?.name || "Administrator"}</p>
            <p className="text-[10px] text-[#8A877F]">{admin?.email || "Admin"}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="flex items-center gap-2 rounded-lg border border-[#EAE5DC] px-3 py-2 text-xs font-semibold text-[#071A32] hover:border-[#B77A69] hover:text-[#9A5548]"
          title="Sign out"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
