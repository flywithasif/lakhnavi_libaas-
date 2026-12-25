import { useEffect, useState } from "react"
import { api } from "../../lib/api"

const blank = {
  name: "", phone: "", address: "",
  city: "", state: "", pin: "", type: "Home"
}

export default function AddressBook() {
  const [addresses, setAddresses] = useState([])
  const [form, setForm] = useState(blank)
  const [editingId, setEditingId] = useState(null)
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const loadAddresses = async () => {
    try {
      setError("")
      const data = await api.addresses()
      setAddresses(data.addresses || [])
    } catch (err) {
      setError(err.message || "Unable to load addresses.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAddresses()
  }, [])

  const openAdd = () => {
    setForm(blank)
    setEditingId(null)
    setError("")
    setShow(true)
  }

  const openEdit = (item) => {
    setForm({
      name: item.name || "",
      phone: item.phone || "",
      address: item.address || "",
      city: item.city || "",
      state: item.state || "",
      pin: item.pin || "",
      type: item.type || "Home"
    })
    setEditingId(item._id)
    setError("")
    setShow(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError("")

    try {
      const data = editingId
        ? await api.updateAddress(editingId, form)
        : await api.addAddress(form)

      setAddresses(data.addresses || [])
      setForm(blank)
      setEditingId(null)
      setShow(false)
    } catch (err) {
      setError(err.message || "Unable to save address.")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return

    try {
      setError("")
      const data = await api.deleteAddress(id)
      setAddresses(data.addresses || [])
    } catch (err) {
      setError(err.message || "Unable to delete address.")
    }
  }

  const handleDefault = async (id) => {
    try {
      setError("")
      const data = await api.setDefaultAddress(id)
      setAddresses(data.addresses || [])
    } catch (err) {
      setError(err.message || "Unable to update default address.")
    }
  }

  const fields = [
    ["name", "Full name"],
    ["phone", "Phone"],
    ["address", "Full address"],
    ["city", "City"],
    ["state", "State"],
    ["pin", "PIN code"]
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-serif text-2xl">Saved Addresses</h2>
        <button
          onClick={show ? () => setShow(false) : openAdd}
          className="bg-[#071A32] text-white rounded-full px-5 py-3 text-xs"
        >
          {show ? "Cancel" : "+ Add Address"}
        </button>
      </div>

      {error && (
        <p className="text-red-600 bg-red-50 border border-red-200 rounded-lg p-3 mb-4 text-sm">
          {error}
        </p>
      )}

      {show && (
        <form
          onSubmit={handleSave}
          className="bg-white border rounded-xl p-5 grid sm:grid-cols-2 gap-3 mb-5"
        >
          {fields.map(([key, label]) => (
            <label key={key} className="text-xs">
              {label}
              <input
                required
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                className="w-full border rounded-lg p-3 mt-1"
              />
            </label>
          ))}

          <select
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
            className="border rounded-lg p-3"
          >
            <option>Home</option>
            <option>Work</option>
            <option>Other</option>
          </select>

          <button
            disabled={saving}
            className="bg-[#071A32] text-white rounded-full p-3 text-xs disabled:opacity-50"
          >
            {saving ? "Saving..." : editingId ? "Update Address" : "Save Address"}
          </button>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-gray-500 py-8 text-center">Loading addresses...</p>
      ) : !addresses.length && !show ? (
        <p className="bg-white border rounded-xl p-8 text-center text-sm text-gray-500">
          No saved addresses yet. Add your first address.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {addresses.map(item => (
            <article key={item._id} className="bg-white border rounded-xl p-5">
              <div className="flex justify-between">
                <b>{item.name}</b>
                <span className="text-xs text-[#A17D4F]">
                  {item.isDefault ? "DEFAULT" : item.type}
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-3">
                {item.phone}<br />
                {item.address}<br />
                {item.city}, {item.state} – {item.pin}
              </p>

              <div className="flex flex-wrap gap-4 mt-4 text-xs">
                {!item.isDefault && (
                  <button onClick={() => handleDefault(item._id)}>
                    Set default
                  </button>
                )}
                <button onClick={() => openEdit(item)}>Edit</button>
                <button
                  className="text-red-600"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}