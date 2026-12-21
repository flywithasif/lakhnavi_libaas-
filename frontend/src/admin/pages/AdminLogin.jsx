import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { api, setToken } from "../../lib/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await api.adminLogin({ email, password });
      if (!result.token || result.user?.role !== "admin") {
        throw new Error("This account does not have administrator access.");
      }
      setToken(result.token);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#071A32] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D9BD91]/40 bg-white/5 text-[#D9BD91]">
            <ShieldCheck size={30} />
          </div>
          <p className="text-xs tracking-[0.35em] text-[#D9BD91]">LAKHNAVI LIBAAS</p>
          <h1 className="mt-3 font-serif text-3xl text-white">Admin Portal</h1>
          <p className="mt-2 text-sm text-white/55">Sign in to manage your store</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white p-7 shadow-2xl sm:p-9">
          <h2 className="mb-1 text-xl font-semibold text-[#071A32]">Administrator Login</h2>
          <p className="mb-7 text-sm text-[#8A877F]">Use your registered admin credentials.</p>

          <label className="mb-2 block text-xs font-semibold text-[#343A40]">EMAIL ADDRESS</label>
          <div className="mb-5 flex items-center gap-3 rounded-lg border border-[#EAE5DC] px-3">
            <Mail size={17} className="text-[#9A958B]" />
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full bg-transparent py-3.5 text-sm text-[#071A32] outline-none"
            />
          </div>

          <label className="mb-2 block text-xs font-semibold text-[#343A40]">PASSWORD</label>
          <div className="mb-5 flex items-center gap-3 rounded-lg border border-[#EAE5DC] px-3">
            <LockKeyhole size={17} className="text-[#9A958B]" />
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-transparent py-3.5 text-sm text-[#071A32] outline-none"
            />
            <button type="button" onClick={() => setShowPassword(v => !v)} className="text-[#8A877F]" aria-label="Toggle password visibility">
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#071A32] py-3.5 text-sm font-semibold tracking-wide text-white transition hover:bg-[#102B4C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In Securely"}
          </button>
          <p className="mt-5 text-center text-[11px] text-[#9A958B]">Restricted access · Authorized administrators only</p>
        </form>
        <p className="mt-6 text-center text-xs text-white/40">© {new Date().getFullYear()} Lakhnavi Libaas</p>
      </div>
    </main>
  );
}
