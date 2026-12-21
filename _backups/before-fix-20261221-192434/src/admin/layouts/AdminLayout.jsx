import { useState } from "react"
import { Outlet, useLocation } from "react-router-dom"
import AdminSidebar from "../components/AdminSidebar"
import AdminHeader from "../components/AdminHeader"

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#252B33]">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-h-screen lg:pl-[270px]">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
        <main key={location.pathname} className="mx-auto w-full max-w-[1600px] p-4 md:p-8">
          <Outlet />
        </main>
        <footer className="px-8 pb-6 text-center text-[10px] tracking-wide text-[#9A958B]">
          © {new Date().getFullYear()} LAKHNAVI LIBAAS · ADMINISTRATION
        </footer>
      </div>
    </div>
  )
}
