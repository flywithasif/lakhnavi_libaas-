import { useCallback, useEffect, useState } from "react";
import {
  Truck, Package, Clock, CheckCircle, RefreshCw, Save,
  Search, AlertCircle, X
} from "lucide-react";
import { apiRequest } from "../../lib/api";

const initialSettings = {
  freeShippingThreshold: 1999,
  flatRate: 99,
  minDeliveryDays: 3,
  maxDeliveryDays: 7,
  enabled: true
};

const statusOptions = [
  "pending", "ready_to_ship", "shipped", "in_transit",
  "out_for_delivery", "delivered", "failed_delivery", "rto", "returned"
];

const returnOptions = ["none", "requested", "approved", "rejected", "received"];
const refundOptions = ["none", "requested", "processing", "completed", "failed"];

const pretty = (value = "") =>
  String(value).replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

function Field({ label, value, onChange, type = "text", ...props }) {
  return (
    <label className="block text-sm text-slate-600">
      {label}
      <input type={type} value={value ?? ""} onChange={e => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        {...props} />
    </label>
  );
}

export default function Shipping() {
  const [orders, setOrders] = useState([]);
  const [settings, setSettings] = useState(initialSettings);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [dashboard, config] = await Promise.all([
        apiRequest("/shipping/dashboard"),
        apiRequest("/shipping/settings")
      ]);
      setOrders(dashboard.orders || []);
      setStats(dashboard.stats || {});
      setSettings(current => ({ ...current, ...(config.settings || {}) }));
    } catch (err) {
      setError(err.message || "Unable to load shipping data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const updateShipment = (key, value) => {
    setSelected(current => ({
      ...current,
      shipment: { ...(current.shipment || {}), [key]: value }
    }));
  };

  const updateField = (key, value) => {
    setSelected(current => ({ ...current, [key]: value }));
  };

  const saveSettings = async e => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await apiRequest("/shipping/settings", {
        method: "PUT",
        body: JSON.stringify(settings)
      });
      setMessage("Shipping settings saved.");
    } catch (err) {
      setError(err.message || "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  const saveShipment = async e => {
    e.preventDefault();
    if (!selected?._id) return;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const payload = {
        shipment: selected.shipment || {},
        description: selected.description || "",
        internalNote: selected.internalNote || "",
        returnStatus: selected.returnStatus || "none",
        returnNote: selected.returnNote || "",
        cancellationReason: selected.cancellationReason || "",
        refund: selected.refund || {}
      };
      await apiRequest(`/shipping/orders/${selected._id}`, {
        method: "PATCH",
        body: JSON.stringify(payload)
      });
      setSelected(null);
      setMessage("Order shipping records updated successfully.");
      await load();
    } catch (err) {
      setError(err.message || "Could not update order.");
    } finally {
      setSaving(false);
    }
  };

  const filteredOrders = orders.filter(order => {
    const term = search.toLowerCase();
    return [
      order.orderNumber, order.customer?.name, order.customer?.email,
      order.customer?.phone, order.shipment?.awb, order.shipment?.courier
    ].some(value => String(value || "").toLowerCase().includes(term));
  });

  const cards = [
    { label: "Total Orders", value: stats.total ?? orders.length, icon: Package },
    { label: "Pending", value: stats.pending ?? 0, icon: Clock },
    { label: "In Transit", value: stats.inTransit ?? 0, icon: Truck },
    { label: "Delivered", value: stats.delivered ?? 0, icon: CheckCircle }
  ];

  return (
    <div className="space-y-7 p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Shipping Management</h1>
          <p className="mt-1 text-sm text-slate-500">Manage courier, delivery, returns and refunds manually.</p>
        </div>
        <button type="button" onClick={load}
          className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <div className="flex gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"><AlertCircle size={18} />{error}</div>}
      {message && <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">{message}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{label}</span>
              <Icon size={20} className="text-amber-600" />
            </div>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold">Shipping Settings</h2>
        <form onSubmit={saveSettings} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["freeShippingThreshold", "Free shipping above (₹)"],
            ["flatRate", "Flat shipping rate (₹)"],
            ["minDeliveryDays", "Minimum delivery days"],
            ["maxDeliveryDays", "Maximum delivery days"]
          ].map(([key, label]) => (
            <Field key={key} label={label} type="number" min="0"
              value={settings[key]}
              onChange={value => setSettings(s => ({ ...s, [key]: Number(value) }))} />
          ))}
          <label className="flex items-center gap-2 self-end pb-3 text-sm text-slate-700">
            <input type="checkbox" checked={settings.enabled}
              onChange={e => setSettings(s => ({ ...s, enabled: e.target.checked }))} />
            Enable shipping charges
          </label>
          <div>
            <button disabled={saving} className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm text-white disabled:opacity-50">
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
          <h2 className="text-lg font-semibold">All Shipment Orders</h2>
          <div className="flex items-center gap-2 rounded-lg border px-3">
            <Search size={16} className="text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search order, customer, AWB..." className="w-56 py-2 text-sm outline-none" />
          </div>
        </div>

        {loading ? <p className="p-8 text-center text-slate-500">Loading shipments...</p>
          : filteredOrders.length === 0 ? <p className="p-8 text-center text-slate-500">No orders found.</p>
          : <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="p-4">Order</th><th className="p-4">Customer</th>
                  <th className="p-4">Courier / AWB</th><th className="p-4">Shipment</th>
                  <th className="p-4">Order / Payment</th><th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredOrders.map(order => (
                  <tr key={order._id}>
                    <td className="p-4 font-medium">{order.orderNumber}<div className="text-xs text-slate-400">₹{order.total}</div></td>
                    <td className="p-4">{order.customer?.name || "—"}<div className="text-xs text-slate-400">{order.customer?.phone}</div></td>
                    <td className="p-4">{order.shipment?.courier || "Not assigned"}<div className="text-xs text-slate-500">{order.shipment?.awb || "No AWB"}</div></td>
                    <td className="p-4">{pretty(order.shipment?.status || "pending")}</td>
                    <td className="p-4">{pretty(order.orderStatus)}<div className="text-xs text-slate-500">{pretty(order.paymentStatus)}</div></td>
                    <td className="p-4">
                      <button type="button" onClick={() => setSelected({
                        ...order,
                        shipment: { ...(order.shipment || {}) },
                        returnStatus: order.returnRequest?.status || "none",
                        returnNote: order.returnRequest?.adminNote || "",
                        refund: { ...(order.refund || {}) }
                      })} className="rounded-lg border px-3 py-2 text-xs font-medium hover:bg-slate-50">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>}
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
          <form onSubmit={saveShipment} className="max-h-[94vh] w-full max-w-3xl space-y-5 overflow-y-auto rounded-xl bg-white p-5 md:p-7">
            <div className="sticky top-0 flex items-center justify-between bg-white pb-3">
              <div><h2 className="text-xl font-semibold">Manage Order</h2><p className="text-sm text-slate-500">{selected.orderNumber}</p></div>
              <button type="button" onClick={() => setSelected(null)}><X /></button>
            </div>

            <section className="space-y-3">
              <h3 className="font-semibold">Courier & Shipment</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Courier name" value={selected.shipment?.courier} onChange={v => updateShipment("courier", v)} />
                <Field label="AWB / Tracking number" value={selected.shipment?.awb} onChange={v => updateShipment("awb", v)} />
                <Field label="Courier tracking URL" value={selected.shipment?.trackingUrl} onChange={v => updateShipment("trackingUrl", v)} />
                <Field label="Shipping cost (₹)" type="number" min="0" value={selected.shipment?.shippingCost} onChange={v => updateShipment("shippingCost", Number(v))} />
                <Field label="Estimated delivery" type="date" value={selected.shipment?.estimatedDelivery ? String(selected.shipment.estimatedDelivery).slice(0, 10) : ""} onChange={v => updateShipment("estimatedDelivery", v)} />
                <Field label="Dispatch date" type="date" value={selected.shipment?.dispatchedAt ? String(selected.shipment.dispatchedAt).slice(0, 10) : ""} onChange={v => updateShipment("dispatchedAt", v)} />
                <Field label="Delivery date" type="date" value={selected.shipment?.deliveredAt ? String(selected.shipment.deliveredAt).slice(0, 10) : ""} onChange={v => updateShipment("deliveredAt", v)} />
                <Field label="Received by" value={selected.shipment?.deliveryRecipient} onChange={v => updateShipment("deliveryRecipient", v)} />
                <Field label="Delivery receipt / proof reference" value={selected.shipment?.deliveryReference} onChange={v => updateShipment("deliveryReference", v)} />
              </div>
              <label className="block text-sm text-slate-600">Shipment status
                <select value={selected.shipment?.status || "pending"} onChange={e => updateShipment("status", e.target.value)} className="mt-1 w-full rounded-lg border p-2.5">
                  {statusOptions.map(s => <option key={s} value={s}>{pretty(s)}</option>)}
                </select>
              </label>
              <Field label="Customer-visible update" value={selected.description} onChange={v => updateField("description", v)} />
              <label className="block text-sm text-slate-600">Internal note (not shown to customer)
                <textarea rows="2" value={selected.internalNote || ""} onChange={e => updateField("internalNote", e.target.value)} className="mt-1 w-full rounded-lg border p-3" />
              </label>
              <label className="block text-sm text-slate-600">Shipment notes
                <textarea rows="2" value={selected.shipment?.notes || ""} onChange={e => updateShipment("notes", e.target.value)} className="mt-1 w-full rounded-lg border p-3" />
              </label>
            </section>

            <section className="space-y-3 border-t pt-5">
              <h3 className="font-semibold">Cancellation & Return</h3>
              <Field label="Cancellation reason / admin record" value={selected.cancellationReason || selected.cancellation?.reason} onChange={v => updateField("cancellationReason", v)} />
              <label className="block text-sm text-slate-600">Return request status
                <select value={selected.returnStatus || "none"} onChange={e => updateField("returnStatus", e.target.value)} className="mt-1 w-full rounded-lg border p-2.5">
                  {returnOptions.map(s => <option key={s} value={s}>{pretty(s)}</option>)}
                </select>
              </label>
              <Field label="Return admin note" value={selected.returnNote} onChange={v => updateField("returnNote", v)} />
            </section>

            <section className="space-y-3 border-t pt-5">
              <h3 className="font-semibold">Refund Record</h3>
              <label className="block text-sm text-slate-600">Refund status
                <select value={selected.refund?.status || "none"} onChange={e => updateField("refund", { ...selected.refund, status: e.target.value })} className="mt-1 w-full rounded-lg border p-2.5">
                  {refundOptions.map(s => <option key={s} value={s}>{pretty(s)}</option>)}
                </select>
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Refund amount (₹)" type="number" min="0" value={selected.refund?.amount} onChange={v => updateField("refund", { ...selected.refund, amount: Number(v) })} />
                <Field label="Refund method" value={selected.refund?.method} onChange={v => updateField("refund", { ...selected.refund, method: v })} />
                <Field label="Transaction reference" value={selected.refund?.transactionReference} onChange={v => updateField("refund", { ...selected.refund, transactionReference: v })} />
              </div>
              <label className="block text-sm text-slate-600">Refund note
                <textarea rows="2" value={selected.refund?.note || ""} onChange={e => updateField("refund", { ...selected.refund, note: e.target.value })} className="mt-1 w-full rounded-lg border p-3" />
              </label>
              <p className="text-xs text-amber-700">Only select Completed after the refund is actually confirmed and the transaction reference is entered. This form records the refund; it does not initiate a Razorpay refund.</p>
            </section>

            <div className="sticky bottom-0 flex justify-end gap-3 border-t bg-white pt-4">
              <button type="button" onClick={() => setSelected(null)} className="rounded-lg border px-4 py-2 text-sm">Close</button>
              <button type="submit" disabled={saving} className="rounded-lg bg-slate-900 px-5 py-2 text-sm text-white disabled:opacity-50">
                {saving ? "Saving..." : "Save Order Records"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
