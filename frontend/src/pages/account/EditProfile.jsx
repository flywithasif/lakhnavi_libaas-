import { useEffect, useState } from "react"
import { useAccount } from "../../context/AccountContext"
import { api } from "../../lib/api"

export default function EditProfile() {
  const { profile, setProfile } = useAccount()
  const [f, F] = useState(profile)
  const [busy, B] = useState(false)
  const [done, D] = useState("")
  const [error, E] = useState("")

  useEffect(() => {
    F(profile)
  }, [profile])

  async function handleSubmit(e) {
    e.preventDefault()
    B(true)
    D("")
    E("")

    try {
      const result = await api.updateProfile({
        name: f.name,
        phone: f.phone || ""
      })

      setProfile(result.user)
      F(result.user)
      D("Your profile has been updated successfully.")
    } catch (err) {
      E(err.message || "Unable to update profile.")
    } finally {
      B(false)
    }
  }

  return (
    <section className="bg-white rounded-2xl border p-6">
      <h2 className="font-serif text-2xl mb-6">Edit Profile</h2>

      <form className="grid sm:grid-cols-2 gap-4" onSubmit={handleSubmit}>
        <label className="text-xs">
          Full name
          <input
            required
            type="text"
            value={f.name || ""}
            onChange={e => F({ ...f, name: e.target.value })}
            className="block w-full mt-2 border rounded-lg p-3 text-sm"
          />
        </label>

        <label className="text-xs">
          Email address
          <input
            type="email"
            value={f.email || ""}
            readOnly
            className="block w-full mt-2 border rounded-lg p-3 text-sm bg-gray-50"
          />
        </label>

        <label className="text-xs">
          Mobile number
          <input
            type="tel"
            value={f.phone || ""}
            onChange={e => F({ ...f, phone: e.target.value })}
            className="block w-full mt-2 border rounded-lg p-3 text-sm"
          />
        </label>

        <button
          disabled={busy}
          className="sm:col-span-2 bg-[#071A32] text-white rounded-full p-3 text-sm disabled:opacity-60"
        >
          {busy ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {done && <p className="text-green-700 text-xs mt-3">{done}</p>}
      {error && <p className="text-red-600 text-xs mt-3">{error}</p>}
    </section>
  )
}