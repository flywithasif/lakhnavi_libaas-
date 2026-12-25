import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [contact, setContact] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const trackOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    const value = contact.trim();
    const details = {
      orderNumber: orderNumber.trim().toUpperCase(),
      ...(value.includes("@")
        ? { email: value.toLowerCase() }
        : { phone: value })
    };

    try {
      const data = await api.trackOrder(details);
      setOrder(data.order);
    } catch (err) {
      setError(err.message || "Unable to find your order.");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    "placed",
    "confirmed",
    "processing",
    "shipped",
    "delivered"
  ];

  const currentStatus = order?.orderStatus || "placed";
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <section className="bg-white border rounded-2xl p-6 md:p-8 max-w-2xl">
      <h2 className="font-serif text-2xl">Track Your Order</h2>
      <p className="text-sm text-gray-500 mt-2">
        Enter your order number and registered email or mobile number.
      </p>

      <form onSubmit={trackOrder} className="space-y-4 mt-6">
        <div>
          <label className="text-xs font-medium">Order Number</label>
          <input
            required
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="Enter your order number"
            className="w-full border rounded-lg p-3 mt-2 text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-medium">
            Registered Email or Mobile Number
          </label>
          <input
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Enter email or mobile number"
            className="w-full border rounded-lg p-3 mt-2 text-sm"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-[#071A32] text-white rounded-lg py-3 text-xs tracking-widest disabled:opacity-50"
        >
          {loading ? "PLEASE WAIT..." : "TRACK MY ORDER"}
        </button>
      </form>

      {error && (
        <p className="mt-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm">
          {error}
        </p>
      )}

      {order && (
        <div className="mt-8 border-t pt-6">
          <p className="text-xs text-gray-400 tracking-widest">ORDER NUMBER</p>
          <h3 className="font-serif text-xl mt-2">{order.orderNumber}</h3>
          <p className="text-sm text-[#A17D4F] mt-2 capitalize">
            Current status: {currentStatus.replaceAll("_", " ")}
          </p>

          <div className="mt-7 space-y-5">
            {steps.map((step, index) => {
              const completed = currentIndex >= index && currentIndex !== -1;
              return (
                <div key={step} className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full shrink-0 ${completed ? "bg-[#A17D4F]" : "bg-gray-200"}`} />
                  <span className={`text-sm capitalize ${completed ? "text-[#071A32] font-medium" : "text-gray-400"}`}>
                    {step.replaceAll("_", " ")}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <h3 className="font-serif text-lg mb-4">Order Updates</h3>
            {order.shipmentHistory?.length ? (
              <div className="space-y-4">
                {order.shipmentHistory.map((item, index) => (
                  <div key={index} className="border-l-2 border-[#A17D4F] pl-4">
                    <p className="text-sm font-medium capitalize">
                      {item.status?.replaceAll("_", " ")}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                    {item.createdAt && (
                      <p className="text-[11px] text-gray-400 mt-1">
                        {new Date(item.createdAt).toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500">No updates available yet.</p>
            )}
          </div>
        </div>
      )}

      <p className="text-[11px] text-gray-400 mt-6">
        Need assistance with your order?
      </p>
      <Link to="/contact" className="text-xs text-[#A17D4F] underline mt-2 inline-block">
        Contact Us
      </Link>
    </section>
  );
}
