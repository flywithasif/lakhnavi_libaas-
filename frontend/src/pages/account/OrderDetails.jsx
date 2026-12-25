import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../lib/api";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api.orderDetails(id)
      .then((data) => {
        if (active) setOrder(data.order);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load order details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [id]);

  const money = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  if (loading) {
    return <section className="bg-white border rounded-2xl p-6 text-sm text-gray-500">Loading order details...</section>;
  }

  if (error || !order) {
    return (
      <section className="bg-white border rounded-2xl p-6">
        <p className="text-sm text-red-600">{error || "Order not found."}</p>
        <Link to="/account/orders" className="underline text-xs mt-5 inline-block">Back to orders</Link>
      </section>
    );
  }

  const address = order.shippingAddress || {};

  return (
    <section className="space-y-5">
      <div className="bg-white border rounded-2xl p-6">
        <Link to="/account/orders" className="text-xs text-[#A17D4F] underline">← Back to orders</Link>
        <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-5">Order Number</p>
        <h2 className="font-serif text-2xl mt-1">{order.orderNumber || order._id}</h2>
        <p className="text-sm text-gray-500 mt-2">
          {order.createdAt ? new Date(order.createdAt).toLocaleString("en-IN") : ""}
        </p>
        <div className="flex flex-wrap gap-3 mt-5 text-xs">
          <span className="bg-[#F7F3ED] text-[#80613D] rounded-full px-4 py-2">Order: {order.orderStatus || "Placed"}</span>
          <span className="bg-[#F7F3ED] text-[#80613D] rounded-full px-4 py-2">Payment: {order.paymentStatus || "Pending"}</span>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-6">
        <h3 className="font-serif text-xl mb-5">Items Ordered</h3>
        <div className="space-y-4">
          {(order.items || []).map((item, index) => (
            <div key={item._id || index} className="flex justify-between gap-4 border-b last:border-0 pb-4 last:pb-0">
              <div>
                <p className="text-sm font-medium">{item.name || item.product?.name || "Product"}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Quantity: {item.quantity || 1}
                  {item.size ? ` · Size: ${item.size}` : ""}
                </p>
              </div>
              <p className="text-sm font-medium">{money((item.price || 0) * (item.quantity || 1))}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white border rounded-2xl p-6">
          <h3 className="font-serif text-xl mb-4">Delivery Address</h3>
          <p className="text-sm font-medium">{address.fullName || address.name || order.customer?.name || ""}</p>
          <p className="text-sm text-gray-500 mt-2">
            {[address.addressLine1, address.addressLine2, address.city, address.state, address.postalCode, address.pincode, address.country].filter(Boolean).join(", ")}
          </p>
          {address.phone && <p className="text-sm text-gray-500 mt-2">Phone: {address.phone}</p>}
        </div>

        <div className="bg-white border rounded-2xl p-6">
          <h3 className="font-serif text-xl mb-4">Payment Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>{money(order.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{money(order.shipping)}</span></div>
            <div className="border-t pt-3 flex justify-between font-semibold"><span>Total</span><span>{money(order.total)}</span></div>
            <p className="text-xs text-gray-500">Method: {order.paymentMethod || "Not specified"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
