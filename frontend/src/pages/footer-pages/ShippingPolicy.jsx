import React from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  PackageCheck,
  MapPin,
  Clock3,
  ShieldCheck,
  Headphones,
  ArrowRight,
  MessageCircle,
  Mail,
  CreditCard,
  Package,
  AlertCircle,
} from "lucide-react";

const sections = [
  {
    number: "01",
    title: "Order Processing",
    icon: PackageCheck,
    text: "Once your order is successfully placed, our team will begin processing it. Processing and dispatch may take time depending on product availability, order verification, and operational requirements. Any applicable update will be shared through your registered contact details.",
  },
  {
    number: "02",
    title: "Shipping & Delivery",
    icon: Truck,
    text: "We offer delivery across India, subject to service availability at the delivery pincode. The estimated delivery date shown at checkout or communicated in your order confirmation is the best available estimate for your shipment.",
  },
  {
    number: "03",
    title: "Shipping Charges",
    icon: CreditCard,
    text: "Applicable shipping or handling charges, if any, will be displayed during checkout before you complete your purchase. Please review the final order total, including any delivery charges and applicable taxes, before placing your order.",
  },
  {
    number: "04",
    title: "Order Tracking",
    icon: MapPin,
    text: "Once your order is dispatched, tracking details will be shared when available. You can also visit our Track Order page and enter your order details to check the latest shipment status.",
  },
  {
    number: "05",
    title: "Delivery Delays",
    icon: Clock3,
    text: "Delivery may be affected by courier operations, weather conditions, public holidays, remote locations, or other circumstances beyond our reasonable control. If your shipment appears delayed, please contact our support team with your order details.",
  },
  {
    number: "06",
    title: "Delivery Assistance",
    icon: Headphones,
    text: "Please ensure that your shipping address and contact number are accurate. If a delivery attempt fails or the courier needs additional information, contact our team promptly so we can guide you on the next steps.",
  },
];

export default function ShippingPolicy() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">
      <section className="relative overflow-hidden bg-[#071A32] px-5 py-24 text-center text-[#F8F5EF] md:py-32">
        <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full border border-[#D9BD91]/20" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-[#D9BD91]/20" />
        <div className="relative mx-auto max-w-4xl">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.42em] text-[#D9BD91]">
            Lakhnavi Libaas · Customer Care
          </p>
          <h1 className="font-display text-5xl font-normal leading-tight md:text-7xl">
            Shipping <span className="italic text-[#D9BD91]">Policy</span>
          </h1>
          <div className="mx-auto my-7 h-px w-16 bg-[#D9BD91]" />
          <p className="mx-auto max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            Every order deserves thoughtful care. Discover how we prepare,
            dispatch and deliver your Lakhnavi Libaas order to your doorstep.
          </p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/45">
            Pan-India Delivery · COD Available
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
            From our house to yours
          </p>
          <h2 className="font-display text-3xl leading-snug md:text-5xl">
            A little care at every <span className="italic">step.</span>
          </h2>
          <p className="mt-5 text-sm leading-8 text-[#071A32]/60">
            We want your shopping experience to feel as considered as the
            pieces you choose. Here is what to expect after placing an order.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: PackageCheck, title: "Careful Processing", desc: "Orders are reviewed and prepared before dispatch." },
            { icon: Truck, title: "Pan-India Delivery", desc: "Delivery is available across serviceable Indian pincodes." },
            { icon: ShieldCheck, title: "Clear Checkout", desc: "Applicable delivery charges are shown before payment." },
          ].map((item) => (
            <div key={item.title} className="border border-[#D9BD91]/45 bg-white/60 p-8 text-center">
              <item.icon className="mx-auto mb-5 h-7 w-7 text-[#A17D4F]" strokeWidth={1.3} />
              <h3 className="font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-xs leading-7 text-[#071A32]/55">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#D9BD91]/35 bg-white/45">
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
          <div className="mb-12">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              The details
            </p>
            <h2 className="font-display text-3xl md:text-4xl">Our Shipping Guidelines</h2>
          </div>

          <div className="space-y-0">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <article key={section.number} className="grid gap-5 border-t border-[#D9BD91]/40 py-8 sm:grid-cols-[70px_1fr]">
                  <div className="flex items-start gap-4 sm:block">
                    <span className="font-display text-2xl italic text-[#B79A70]">{section.number}</span>
                    <Icon className="mt-1 h-5 w-5 text-[#A17D4F] sm:mt-4" strokeWidth={1.4} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl">{section.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-[#071A32]/65">{section.text}</p>
                    {section.number === "04" && (
                      <Link to="/track-order" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8D6B3E] hover:text-[#071A32]">
                        Track your order <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              Need a little help?
            </p>
            <h2 className="font-display text-3xl leading-snug md:text-5xl">
              We are here to make it <span className="italic">easy.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-8 text-[#071A32]/60">
              Have a question about your delivery or need assistance with an
              existing order? Our customer care team will be happy to help.
            </p>
            <div className="mt-7 space-y-3 text-sm text-[#071A32]/75">
              <p className="flex items-center gap-3"><Mail size={16} className="text-[#A17D4F}" /> support@lakhnavilibaas.com</p>
              <p className="flex items-center gap-3"><Headphones size={16} className="text-[#A17D4F}" /> +91 92178 73328</p>
              <p className="flex items-center gap-3"><Clock3 size={16} className="text-[#A17D4F]" /> 10:30 AM – 6:30 PM IST</p>
            </div>
            <a href="https://wa.me/919217873328" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 bg-[#071A32] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#A17D4F]">
              <MessageCircle size={16} /> Chat with us
            </a>
          </div>

          <div className="relative border border-[#D9BD91]/50 bg-[#071A32] p-9 text-[#F8F5EF] md:p-12">
            <Package className="mb-8 h-9 w-9 text-[#D9BD91]" strokeWidth={1.2} />
            <p className="font-display text-3xl leading-snug">
              Thoughtfully chosen. Carefully delivered.
            </p>
            <div className="my-7 h-px w-12 bg-[#D9BD91]" />
            <p className="text-sm leading-8 text-white/60">
              Thank you for choosing Lakhnavi Libaas. We appreciate your trust
              and look forward to being part of your wardrobe.
            </p>
            <Link to="/shop" className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9BD91] hover:text-white">
              Explore the collection <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <div className="border-t border-[#D9BD91]/40 px-5 py-7 text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#071A32]/45">
          For returns and exchanges, please read our{" "}
          <Link to="/return-policy" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Return & Refund Policy</Link>.
        </p>
      </div>
    </main>
  );
}
