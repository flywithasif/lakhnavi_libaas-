import { useState } from "react"
import { api, setToken } from "../lib/api"
import { Link } from "react-router-dom"
import {
  ArrowRight, ArrowLeft, Eye, EyeOff,
  Mail, Lock, User, Phone
} from "lucide-react"

const images = {
  login: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&auto=format&fit=crop&q=85",
  register: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&auto=format&fit=crop&q=85",
  forgot: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=85"
}

function Field({ label, icon: Icon, type = "text", ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.16em] text-[#83796e]">
        {label}
      </span>
      <span className="flex items-center border-b border-[#ded5c9] transition focus-within:border-[#a98450]">
        {Icon && <Icon size={17} strokeWidth={1.4} className="mr-3 text-[#a98450]" />}
        <input
          type={type}
          {...props}
          className="w-full bg-transparent py-3 text-sm text-[#29251f] outline-none placeholder:text-[#b5ada3]"
        />
      </span>
    </label>
  )
}

function AuthShell({ mode, children }) {
  const image = images[mode] || images.login

  const captions = {
    login: ["A WORLD OF", "TIMELESS ELEGANCE"],
    register: ["DISCOVER YOUR", "SIGNATURE STYLE"],
    forgot: ["YOUR JOURNEY", "CONTINUES HERE"]
  }

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#29251f]">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="relative min-h-[260px] overflow-hidden bg-[#40372e] lg:min-h-screen">
          <img
            src={image}
            alt="Lakhnavi Libaas fashion editorial"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/75 via-[#17130f]/15 to-[#17130f]/20" />

          <Link to="/" className="absolute left-7 top-7 z-10 font-display text-xl tracking-wide text-white md:left-12 md:top-10 md:text-2xl">
            LAKHNAVI LIBAAS
          </Link>

          <div className="absolute bottom-8 left-7 z-10 text-white md:bottom-16 md:left-12">
            <p className="mb-3 text-[9px] tracking-[0.35em] text-[#e6c99a]">
              THE ART OF INDIAN CRAFT
            </p>
            <h2 className="font-display text-3xl leading-tight md:text-5xl">
              {captions[mode][0]}
              <br />
              {captions[mode][1]}
            </h2>
            <p className="mt-4 max-w-sm text-xs leading-6 text-white/75 md:text-sm">
              Celebrating the beauty of handcrafted Indian fashion and the
              timeless heritage of Lucknow.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-12 md:px-12 lg:px-16 xl:px-24">
          <div className="w-full max-w-[440px]">
            <Link to="/" className="mb-12 inline-block font-display text-xl tracking-wide text-[#30291f] lg:hidden">
              LAKHNAVI LIBAAS
            </Link>
            {children}
            <div className="mt-12 border-t border-[#e9e2d8] pt-6 text-center">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#9b9185]">
                Â© {new Date().getFullYear()} LAKHNAVI LIBAAS
              </p>
              <p className="mt-2 text-[10px] text-[#aaa196]">
                Crafted with love. Rooted in heritage.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default function Auth({ mode = "login" }) {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const normalizedEmail = email.trim().toLowerCase()

  function resetMessages() {
    setError("")
  }

  async function handleLogin(event) {
    event.preventDefault()
    resetMessages()
    setBusy(true)

    try {
      const data = await api.login({
        email: normalizedEmail,
        password
      })

      if (!data.token || data.user?.role !== "customer") {
        throw new Error("Customer account could not be verified.")
      }

      setToken(data.token)
      localStorage.setItem("ll_profile", JSON.stringify({
        name: data.user.name || "",
        email: data.user.email || normalizedEmail,
        phone: data.user.phone || ""
      }))
      localStorage.setItem("ll_customer_session", JSON.stringify(data.user))
      window.location.assign("/account")
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  async function handleRegister(event) {
    event.preventDefault()
    resetMessages()

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.")
      return
    }

    setBusy(true)

    try {
      const data = await api.register({
        name: name.trim(),
        email: normalizedEmail,
        password,
        phone
      })

      if (!data.token || data.user?.role !== "customer") {
        throw new Error("Customer account could not be created.")
      }

      setToken(data.token)
      localStorage.setItem("ll_profile", JSON.stringify({
        name: data.user.name || name.trim(),
        email: data.user.email || normalizedEmail,
        phone: phone || ""
      }))
      localStorage.setItem("ll_customer_session", JSON.stringify(data.user))
      window.location.assign("/account")
    } catch (err) {
      setError(err.message || "Unable to create account. Please try again.")
    } finally {
      setBusy(false)
    }
  }
  if (mode === "forgot") {
    return (
      <AuthShell mode="forgot">
        <Link to="/login" className="mb-10 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#8b8074] hover:text-[#a98450]">
          <ArrowLeft size={14} /> Back to login
        </Link>
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#a98450]">
          ACCOUNT RECOVERY
        </p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">
          Forgot password?
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#8b8176]">
          Online password recovery is not available yet. Please contact our customer support team for assistance. Your password has not been changed.
        </p>
        <Link to="/contact" className="mt-8 flex w-full items-center justify-center gap-3 bg-[#30291f] px-6 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#765b3c]">
          CONTACT SUPPORT <ArrowRight size={15} />
        </Link>
      </AuthShell>
    )
  }
  if (mode === "register") {
    return (
      <AuthShell mode="register">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#a98450]">
          BECOME A PART OF OUR WORLD
        </p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">
          Create account.
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#8b8176]">
          Join us to discover timeless Indian craftsmanship.
        </p>

        <form onSubmit={handleRegister} className="mt-9 space-y-6">
          <Field
            label="Full name"
            icon={User}
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your full name"
          />
          <Field
            label="Email address"
            icon={Mail}
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
          <Field
            label="Mobile number"
            icon={Phone}
            type="tel"
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength={10}
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))}
            placeholder="10-digit mobile number"
          />
          <Field
            label="Create password"
            icon={Lock}
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 8 characters"
          />
          <Field
            label="Confirm password"
            icon={Lock}
            type="password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Enter password again"
          />

          {error && <p role="alert" className="text-xs text-red-700">{error}</p>}

          <button disabled={busy} className="flex w-full items-center justify-center gap-3 bg-[#30291f] px-6 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#765b3c] disabled:opacity-50">
            {busy ? "CREATING ACCOUNT..." : "CREATE MY ACCOUNT"}
            <ArrowRight size={15} />
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-[#8b8176]">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-[#8d6d43] underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </AuthShell>
    )
  }

  return (
    <AuthShell mode="login">
      <p className="text-[10px] uppercase tracking-[0.25em] text-[#a98450]">
        WELCOME BACK
      </p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">
        Sign in.
      </h1>
      <p className="mt-4 text-sm leading-7 text-[#8b8176]">
        Your personal world of timeless elegance awaits.
      </p>

      <form onSubmit={handleLogin} className="mt-10 space-y-7">
        <Field
          label="Email address"
          icon={Mail}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />

        <div>
          <Field
            label="Password"
            icon={Lock}
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#8b8176]"
          >
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            {showPassword ? "Hide password" : "Show password"}
          </button>
        </div>

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-[10px] tracking-wide text-[#8d6d43] underline underline-offset-4">
            Forgot password?
          </Link>
        </div>

        {error && <p role="alert" className="text-xs text-red-700">{error}</p>}

        <button disabled={busy} className="flex w-full items-center justify-center gap-3 bg-[#30291f] px-6 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#765b3c] disabled:opacity-50">
          {busy ? "SIGNING IN..." : "SIGN IN"}
          <ArrowRight size={15} />
        </button>
      </form>
<div className="my-8 flex items-center gap-4">
        <span className="h-px flex-1 bg-[#e9e2d8]" />
        <span className="text-[9px] uppercase tracking-widest text-[#aaa196]">New here?</span>
        <span className="h-px flex-1 bg-[#e9e2d8]" />
      </div>

      <Link to="/register" className="block w-full border border-[#b9a88e] px-6 py-4 text-center text-[10px] tracking-[0.2em] text-[#514333] transition hover:bg-[#f0ebe2]">
        CREATE AN ACCOUNT
      </Link>

      <p className="mt-8 text-center text-[10px] leading-5 text-[#aaa196]">
        By continuing, you agree to our Terms & Privacy Policy.
      </p>
    </AuthShell>
  )
}


