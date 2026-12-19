import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowRight, ArrowLeft, Eye, EyeOff, ShieldCheck,
  Mail, Lock, User, Phone, CheckCircle2
} from "lucide-react"

const images = {
  login: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&auto=format&fit=crop&q=85",
  register: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&auto=format&fit=crop&q=85",
  forgot: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=85"
}

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem("lakhnavi-demo-users") || "[]")
  } catch {
    return []
  }
}

async function hashPassword(password) {
  const encoded = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest("SHA-256", encoded)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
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
                © {new Date().getFullYear()} LAKHNAVI LIBAAS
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
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [step, setStep] = useState(1)
  const [otp, setOtp] = useState("")
  const [demoOtp, setDemoOtp] = useState("")
  const [otpExpiry, setOtpExpiry] = useState(0)

  const normalizedEmail = email.trim().toLowerCase()

  function resetMessages() {
    setError("")
    setMessage("")
  }

  async function handleLogin(event) {
    event.preventDefault()
    resetMessages()
    setBusy(true)

    try {
      const user = readUsers().find(
        (item) => item.email === normalizedEmail
      )

      if (!user) {
        setError("Account not found. Please register first.")
        return
      }

      const passwordHash = await hashPassword(password)

      if (user.passwordHash !== passwordHash) {
        setError("Incorrect password. Please try again.")
        return
      }

      sessionStorage.setItem(
        "lakhnavi-demo-session",
        JSON.stringify({
          name: user.name,
          email: user.email,
          loggedInAt: new Date().toISOString()
        })
      )

      navigate("/account")
    } catch {
      setError("Unable to sign in. Please try again.")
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

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setBusy(true)

    try {
      const users = readUsers()

      if (users.some((user) => user.email === normalizedEmail)) {
        setError("An account with this email already exists.")
        return
      }

      const passwordHash = await hashPassword(password)

      const user = {
        id: `LLU${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        phone,
        passwordHash,
        createdAt: new Date().toISOString()
      }

      localStorage.setItem(
        "lakhnavi-demo-users",
        JSON.stringify([...users, user])
      )

      sessionStorage.setItem(
        "lakhnavi-demo-session",
        JSON.stringify({
          name: user.name,
          email: user.email,
          loggedInAt: new Date().toISOString()
        })
      )

      navigate("/account")
    } catch {
      setError("Unable to create your account. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  function sendDemoOtp(event) {
    event.preventDefault()
    resetMessages()

    const user = readUsers().find(
      (item) => item.email === normalizedEmail
    )

    if (!user) {
      setError("No account found with this email address.")
      return
    }

    const code = String(
      Math.floor(100000 + Math.random() * 900000)
    )

    setDemoOtp(code)
    setOtp("")
    setOtpExpiry(Date.now() + 5 * 60 * 1000)
    setStep(2)
    setMessage("Demo OTP generated. Use the code shown below to continue.")
  }

  function verifyDemoOtp(event) {
    event.preventDefault()
    resetMessages()

    if (Date.now() > otpExpiry) {
      setError("OTP expired. Please request a new OTP.")
      return
    }

    if (otp !== demoOtp) {
      setError("Incorrect OTP. Please check and try again.")
      return
    }

    setStep(3)
  }

  async function resetDemoPassword(event) {
    event.preventDefault()
    resetMessages()

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setBusy(true)

    try {
      const users = readUsers()
      const passwordHash = await hashPassword(password)

      const updatedUsers = users.map((user) =>
        user.email === normalizedEmail
          ? { ...user, passwordHash }
          : user
      )

      localStorage.setItem(
        "lakhnavi-demo-users",
        JSON.stringify(updatedUsers)
      )

      setStep(4)
    } catch {
      setError("Unable to reset password. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  async function handleDemoLogin() {
    resetMessages()
    setBusy(true)

    try {
      const demoEmail = "demo@lakhnavi.com"
      const demoPassword = "Demo@123"
      const users = readUsers()
      const passwordHash = await hashPassword(demoPassword)

      const demoUser = {
        id: "LLU-DEMO-001",
        name: "Lakhnavi Demo Customer",
        email: demoEmail,
        phone: "9999999999",
        passwordHash,
        createdAt: new Date().toISOString()
      }

      const updatedUsers = users.some((user) => user.email === demoEmail)
        ? users.map((user) => user.email === demoEmail ? demoUser : user)
        : [...users, demoUser]

      localStorage.setItem("lakhnavi-demo-users", JSON.stringify(updatedUsers))

      sessionStorage.setItem(
        "lakhnavi-demo-session",
        JSON.stringify({
          name: demoUser.name,
          email: demoUser.email,
          loggedInAt: new Date().toISOString()
        })
      )

      localStorage.setItem("ll_customer_session", JSON.stringify({
        name: demoUser.name,
        email: demoUser.email
      }))

      navigate("/account")
    } catch {
      setError("Demo login failed. Please try again.")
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
          {step === 4 ? "Password updated" : "Forgot password?"}
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#8b8176]">
          {step === 1 && "Enter your registered email address to start the password recovery process."}
          {step === 2 && "Enter the six-digit verification code to continue."}
          {step === 3 && "Create a new password for your account."}
          {step === 4 && "Your demo password has been updated successfully."}
        </p>

        {step === 1 && (
          <form onSubmit={sendDemoOtp} className="mt-10 space-y-7">
            <Field
              label="Registered email address"
              icon={Mail}
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
            <button className="flex w-full items-center justify-center gap-3 bg-[#30291f] px-6 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#765b3c]">
              SEND VERIFICATION OTP <ArrowRight size={15} />
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={verifyDemoOtp} className="mt-10 space-y-7">
            <Field
              label="Six-digit OTP"
              icon={ShieldCheck}
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
              placeholder="Enter OTP"
            />
            <div className="border border-[#d9c8aa] bg-[#f4efe6] p-4">
              <p className="text-[9px] uppercase tracking-widest text-[#8b7657]">
                Development demo OTP
              </p>
              <p className="mt-2 text-2xl font-medium tracking-[0.3em] text-[#493b2c]">
                {demoOtp}
              </p>
              <p className="mt-2 text-[10px] text-[#8b8176]">
                This code is displayed only for frontend testing. Real OTP delivery is not connected.
              </p>
            </div>
            <button className="w-full bg-[#30291f] px-6 py-4 text-[10px] tracking-[0.2em] text-white hover:bg-[#765b3c]">
              VERIFY OTP
            </button>
            <button type="button" onClick={sendDemoOtp} className="w-full text-[10px] uppercase tracking-widest text-[#8b7657]">
              Resend OTP
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={resetDemoPassword} className="mt-10 space-y-7">
            <Field
              label="New password"
              icon={Lock}
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Minimum 8 characters"
            />
            <Field
              label="Confirm new password"
              icon={Lock}
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Re-enter new password"
            />
            <button disabled={busy} className="w-full bg-[#30291f] px-6 py-4 text-[10px] tracking-[0.2em] text-white disabled:opacity-50">
              {busy ? "UPDATING..." : "RESET PASSWORD"}
            </button>
          </form>
        )}

        {step === 4 && (
          <div className="mt-9">
            <CheckCircle2 size={42} className="text-[#a98450]" />
            <Link to="/login" className="mt-8 flex w-full items-center justify-center gap-3 bg-[#30291f] px-6 py-4 text-[10px] tracking-[0.2em] text-white">
              BACK TO LOGIN <ArrowRight size={15} />
            </Link>
          </div>
        )}

        {error && <p role="alert" className="mt-5 text-xs text-red-700">{error}</p>}
        {message && <p className="mt-5 text-xs text-[#8b7657]">{message}</p>}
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

      <button
        type="button"
        onClick={handleDemoLogin}
        disabled={busy}
        className="mt-4 w-full border border-[#a98450] bg-[#f4efe6] px-6 py-4 text-[10px] tracking-[0.2em] text-[#514333] transition hover:bg-[#e9dfcf] disabled:opacity-50"
      >
        {busy ? "PLEASE WAIT..." : "CONTINUE WITH DEMO ACCOUNT"}
      </button>

      <p className="mt-3 text-center text-[10px] text-[#8b8176]">
        Demo: demo@lakhnavi.com / Demo@123
      </p>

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

