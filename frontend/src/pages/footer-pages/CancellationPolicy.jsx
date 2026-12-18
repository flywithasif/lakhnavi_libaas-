import React from "react";
import { Link } from "react-router-dom";
import {
  XCircle,
  ShoppingBag,
  Clock3,
  Package,
  Wallet,
  RefreshCcw,
  MessageCircle,
  Mail,
  ShieldCheck,
  ArrowRight,
  Headphones,
  CheckCircle2,
  AlertCircle,
  Truck,
} from "lucide-react";

const sections = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "Requesting an Order Cancellation",
    description:
      "If you wish to cancel an order, contact our customer care team as soon as possible with your order ID and registered contact details. Please submit your request promptly, as order processing and dispatch may already be underway.",
  },
  {
    number: "02",
    icon: Clock3,
    title: "Before Dispatch",
    description:
      "Cancellation requests received before dispatch can be reviewed by our team. A request is not confirmed until you receive cancellation confirmation from us. If the order has already moved into fulfilment or dispatch, additional steps may be required.",
  },
  {
    number: "03",
    icon: Truck,
    title: "After Dispatch",
    description:
      "Once an order has been handed over to the courier, it may no longer be possible to stop the shipment through the usual cancellation process. Please contact customer care for guidance. Your applicable rights under consumer law and our Return Policy remain unaffected.",
  },
  {
    number: "04",
    icon: Wallet,
    title: "Prepaid Order Refunds",
    description:
      "If a prepaid order cancellation is accepted, the applicable refund will be processed through the original payment method or another appropriate mode. The time taken for the amount to appear in your account may depend on the payment provider or bank.",
  },
  {
    number: "05",
    icon: Package,
    title: "Cash on Delivery Orders",
    description:
      "For Cash on Delivery orders, contact us as early as possible if you no longer wish to proceed. If the order has already been dispatched, please contact customer care rather than assuming that the cancellation has been completed.",
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Cancellation Charges & Consumer Rights",
    description:
      "Any cancellation charge, if applicable, will be subject to applicable law. Under the Consumer Protection (E-Commerce) Rules, an e-commerce entity cannot impose cancellation charges on consumers cancelling after confirming a purchase unless similar charges are also borne by the entity when it unilaterally cancels the order. Nothing in this policy limits rights available under applicable consumer law.",
  },
  {
    number: "07",
    icon: AlertCircle,
    title: "Order Changes & Incorrect Details",
    description:
      "If you notice an incorrect address, phone number, size or other order detail, contact us immediately. Changes may be possible only before the relevant order processing or dispatch stage and are subject to operational feasibility.",
  },
];

const steps = [
  {
    icon: MessageCircle,
    title: "Reach out",
    text: "Contact our support team with your order ID and cancellation request.",
  },
  {
    icon: Clock3,
    title: "Request review",
    text: "Our team checks the current order and dispatch status.",
  },
  {
    icon: CheckCircle2,
    title: "Confirmation",
    text: "We communicate whether the cancellation has been accepted.",
  },
  {
    icon: Wallet,
    title: "Refund, if applicable",
    text: "Accepted prepaid refunds are initiated through the applicable payment process.",
  },
];

export default function CancellationPolicy() {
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
            Cancellation <span className="italic text-[#D9BD91]">Policy</span>
          </h1>
          <div className="mx-auto my-7 h-px w-16 bg-[#D9BD91]" />
          <p className="mx-auto max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            Plans can change. Here is how to contact us when you need to
            request cancellation of an order placed with Lakhnavi Libaas.
          </p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/45">
            Clear Process · Thoughtful Assistance
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
            A Simple Process
          </p>
          <h2 className="font-display text-3xl leading-snug md:text-5xl">
            We are here to <span className="italic">help.</span>
          </h2>
          <p className="mt-5 text-sm leading-8 text-[#071A32]/60">
            The possibility of cancelling an order depends on its current
            processing and dispatch status. Contact us as early as possible
            so our team can guide you.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Clock3,
              title: "Act Promptly",
              text: "Contact us as soon as you decide to request a cancellation.",
            },
            {
              icon: ShieldCheck,
              title: "Clear Confirmation",
              text: "Wait for our team's confirmation before treating an order as cancelled.",
            },
            {
              icon: Wallet,
              title: "Refund Guidance",
              text: "For accepted prepaid cancellations, we communicate the applicable refund process.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border border-[#D9BD91]/45 bg-white/60 p-8 text-center">
                <Icon className="mx-auto mb-5 h-7 w-7 text-[#A17D4F]" strokeWidth={1.3} />
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-3 text-xs leading-7 text-[#071A32]/55">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-[#D9BD91]/35 bg-white/45">
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-24">
          <div className="mb-12">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              Policy Details
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              Cancellation Guidelines
            </h2>
          </div>

          <div>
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
                    <p className="mt-3 text-sm leading-8 text-[#071A32]/65">{section.description}</p>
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
            How It Works
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Request a <span className="italic">cancellation.</span>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="border-t border-[#D9BD91] pt-7">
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
            Need Assistance?
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Let us know how we can help.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/60">
            Share your order ID and registered mobile number with our team.
            We will check the order status and guide you through the process.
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
              href="mailto:support@lakhnavilibaas.com?subject=Order%20Cancellation%20Request"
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
          <Link to="/return-policy" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Return & Refund Policy</Link>
          {" "}and{" "}
          <Link to="/shipping-policy" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Shipping Policy</Link>.
        </p>
      </section>
    </main>
  );
}
