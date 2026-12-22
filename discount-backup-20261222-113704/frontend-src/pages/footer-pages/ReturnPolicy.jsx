import React from "react";
import { Link } from "react-router-dom";
import {
  RefreshCcw,
  PackageCheck,
  ShieldCheck,
  AlertCircle,
  Camera,
  Wallet,
  MessageCircle,
  Mail,
  Clock3,
  ArrowRight,
  Headphones,
  CheckCircle2,
  Package,
} from "lucide-react";

const policies = [
  {
    icon: PackageCheck,
    number: "01",
    title: "Return Eligibility",
    description:
      "Return requests are subject to the product-specific return and exchange conditions communicated on the product page or at the time of purchase. Please review those conditions before placing your order. Applicable consumer rights for defective, deficient, damaged, spurious or incorrectly described products remain unaffected.",
  },
  {
    icon: AlertCircle,
    number: "02",
    title: "Damaged, Defective or Incorrect Items",
    description:
      "If you receive a damaged, defective or incorrect product, please contact our support team with your order details and clear photographs of the product and packaging. Our team will review the concern and guide you through the appropriate resolution.",
  },
  {
    icon: RefreshCcw,
    number: "03",
    title: "Exchange Requests",
    description:
      "Exchange requests depend on the applicable product conditions and stock availability. Please contact customer care before sending any item back. An exchange is not confirmed until our team has reviewed and approved the request, where approval is applicable.",
  },
  {
    icon: Wallet,
    number: "04",
    title: "Refund Process",
    description:
      "Where a refund is accepted or required, it will be processed through the applicable payment method or another appropriate mode. The actual processing time may depend on the payment provider or bank. Our team will communicate the relevant refund details.",
  },
  {
    icon: Package,
    number: "05",
    title: "Return Shipping & Packaging",
    description:
      "Please contact our team for return instructions before shipping an item. Applicable return shipping costs and responsibility will be communicated according to the product's return terms and the reason for the return. Please retain the shipment receipt until the request is resolved.",
  },
  {
    icon: Camera,
    number: "06",
    title: "Product Condition",
    description:
      "For a return or exchange request, please keep the product, original packaging, tags, accessories and invoice available wherever applicable. Do not dispatch an item to an address without first receiving return instructions from our team.",
  },
];

const steps = [
  {
    icon: MessageCircle,
    title: "Contact our team",
    text: "Share your order ID and explain the issue through email or WhatsApp.",
  },
  {
    icon: Camera,
    title: "Share relevant details",
    text: "Provide photographs or other information requested for reviewing your concern.",
  },
  {
    icon: ShieldCheck,
    title: "Review & guidance",
    text: "Our team will review your request and communicate the next steps.",
  },
  {
    icon: CheckCircle2,
    title: "Resolution",
    text: "An accepted return, exchange or refund will be handled according to the applicable terms.",
  },
];

export default function ReturnPolicy() {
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
            Returns <span className="italic text-[#D9BD91]">& Refunds</span>
          </h1>
          <div className="mx-auto my-7 h-px w-16 bg-[#D9BD91]" />
          <p className="mx-auto max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            Your confidence matters to us. Explore our return, exchange and
            refund guidelines before making a purchase.
          </p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/45">
            Thoughtful Service · Clear Communication
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
            Our Promise
          </p>
          <h2 className="font-display text-3xl leading-snug md:text-5xl">
            Every concern deserves <span className="italic">attention.</span>
          </h2>
          <p className="mt-5 text-sm leading-8 text-[#071A32]/60">
            We aim to make the resolution process clear and straightforward.
            If something is not right with your order, our customer care team
            is here to guide you.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Fair Review",
              text: "Every request is reviewed with attention to the order details and applicable terms.",
            },
            {
              icon: MessageCircle,
              title: "Personal Assistance",
              text: "Our support team can guide you through the next steps for your concern.",
            },
            {
              icon: RefreshCcw,
              title: "Clear Resolution",
              text: "We communicate the applicable return, exchange or refund process.",
            },
          ].map((item) => (
            <div key={item.title} className="border border-[#D9BD91]/45 bg-white/60 p-8 text-center">
              <item.icon className="mx-auto mb-5 h-7 w-7 text-[#A17D4F]" strokeWidth={1.3} />
              <h3 className="font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-xs leading-7 text-[#071A32]/55">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#D9BD91]/35 bg-white/45">
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
          <div className="mb-12">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              Policy Details
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              Returns & Refund Guidelines
            </h2>
          </div>

          <div>
            {policies.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.number} className="grid gap-5 border-t border-[#D9BD91]/40 py-8 sm:grid-cols-[70px_1fr]">
                  <div className="flex items-start gap-4 sm:block">
                    <span className="font-display text-2xl italic text-[#B79A70]">{item.number}</span>
                    <Icon className="mt-1 h-5 w-5 text-[#A17D4F] sm:mt-4" strokeWidth={1.4} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-[#071A32]/65">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
            The Process
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            How to request a <span className="italic">return.</span>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative border-t border-[#D9BD91] pt-7">
                <span className="font-display text-3xl italic text-[#B79A70]">0{index + 1}</span>
                <Icon className="my-5 h-6 w-6 text-[#A17D4F]" strokeWidth={1.4} />
                <h3 className="font-display text-xl">{step.title}</h3>
                <p className="mt-3 text-xs leading-7 text-[#071A32]/55">{step.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#071A32] px-5 py-16 text-center text-[#F8F5EF] md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#D9BD91]">
            We are listening
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Need help with an order?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/60">
            Keep your order details handy and reach out to our customer care
            team. We will guide you through the applicable process.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/919217873328"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-[#D9BD91] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071A32] transition hover:bg-white"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
            <a
              href="mailto:support@lakhnavilibaas.com"
              className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#D9BD91] hover:text-[#D9BD91]"
            >
              <Mail size={16} /> Email Support
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-white/55">
            <span className="flex items-center gap-2"><Headphones size={14} /> +91 92178 73328</span>
            <span className="flex items-center gap-2"><Clock3 size={14} /> 10:30 AM – 6:30 PM IST</span>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D9BD91]/40 px-5 py-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#071A32]/45">
          Also read our{" "}
          <Link to="/shipping-policy" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Shipping Policy</Link>
          {" "}and{" "}
          <Link to="/cancellation-policy" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Cancellation Policy</Link>.
        </p>
      </section>
    </main>
  );
}
