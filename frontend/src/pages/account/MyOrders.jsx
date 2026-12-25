import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api.myOrders()
      .then((data) => {
        if (active) setOrders(data.orders || []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load orders.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const money = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  if (loading) {
    return <section className="bg-white border rounded-2xl p-8 text-center text-sm text-gray-500">Loading your orders...</section>;
  }

  return (
    <section>
      <h2 className="font-serif text-2xl mb-5">Order History</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm mb-5">
          {error}
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="bg-white border rounded-2xl p-8 text-center">
          <h3 className="font-serif text-xl">No orders yet</h3>
          <p className="text-sm text-gray-500 mt-2">Your placed orders will appear here.</p>
          <Link to="/shop" className="inline-block mt-5 bg-[#071A32] text-white rounded-full px-6 py-3 text-xs">
            Explore Collection
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <article key={order._id} className="bg-white border rounded-2xl p-5">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Order Number</p>
                <h3 className="font-serif text-lg mt-1">{order.orderNumber || order._id}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : ""}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#A17D4F]">{order.orderStatus || "Placed"}</p>
                <p className="font-semibold mt-2">{money(order.total)}</p>
              </div>
            </div>

            <div className="border-t mt-4 pt-4 flex flex-wrap justify-between items-center gap-3">
              <p className="text-xs text-gray-500">
                {order.items?.length || 0} item(s) · Payment: {order.paymentStatus || "Pending"}
              </p>
              <Link
                to={`/account/orders/${order._id}`}
                className="text-xs text-[#A17D4F] underline underline-offset-4"
              >
                View Order Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
