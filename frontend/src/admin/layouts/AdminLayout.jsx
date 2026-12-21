import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";
import { api, getToken, setToken } from "../../lib/api";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authStatus, setAuthStatus] = useState("checking");
  const [admin, setAdmin] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      if (!getToken()) {
        if (active) setAuthStatus("unauthorized");
        return;
      }

      try {
        const result = await api.me();
        if (!active) return;

        if (result.user?.role !== "admin") {
          setToken("");
          setAuthStatus("unauthorized");
          return;
        }

        setAdmin(result.user);
        setAuthStatus("authorized");
      } catch {
        if (active) {
          setToken("");
          setAuthStatus("unauthorized");
        }
      }
    }

    verifyAdmin();
    return () => { active = false; };
  }, []);

  function handleLogout() {
    setToken("");
    setAdmin(null);
    navigate("/admin/login", { replace: true });
  }

  if (authStatus === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071A32] text-sm text-white">
        Verifying administrator access...
      </div>
    );
  }

  if (authStatus !== "authorized") {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#252B33]">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="min-h-screen lg:pl-[270px]">
        <AdminHeader
          onMenuClick={() => setSidebarOpen(true)}
          admin={admin}
          onLogout={handleLogout}
        />
        <main key={location.pathname} className="mx-auto w-full max-w-[1600px] p-4 md:p-8">
          <Outlet />
        </main>
        <footer className="px-8 pb-6 text-center text-[10px] tracking-wide text-[#9A958B]">
          © {new Date().getFullYear()} LAKHNAVI LIBAAS · ADMINISTRATION
        </footer>
      </div>
    </div>
  );
}
