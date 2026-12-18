import React from "react";
import { Link } from "react-router-dom";
import {
  MessageSquareText,
  Headphones,
  Clock3,
  ShieldCheck,
  Mail,
  Phone,
  FileText,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
  Scale,
  MessageCircle,
  AlertCircle,
  UserRound,
} from "lucide-react";

const stages = [
  {
    number: "01",
    icon: FileText,
    title: "Submit your grievance",
    text: "Write to our support team with your order ID, registered contact details and a clear description of the issue.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Acknowledgement",
    text: "The grievance officer is required to acknowledge receipt of a consumer complaint within 48 hours.",
  },
  {
    number: "03",
    icon: MessageSquareText,
    title: "Review & investigation",
    text: "The concern is reviewed with reference to the order, communication and supporting information provided.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Resolution",
    text: "The grievance is to be redressed within one month from the date of receipt, in accordance with applicable rules.",
  },
];

const topics = [
  "Order or payment concerns",
  "Delivery and shipment issues",
  "Returns, refunds or exchanges",
  "Product quality or incorrect item",
  "Website or account-related concerns",
  "Other customer grievances",
];

export default function GrievanceRedressal() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">
      <section className="relative overflow-hidden bg-[#071A32] px-5 py-24 text-center text-[#F8F5EF] md:py-32">
        <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full border border-[#D9BD91]/20" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-[#D9BD91]/20" />
        <div className="relative mx-auto max-w-4xl">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.42em] text-[#D9BD91]">
            Lakhnavi Libaas · Customer Support
          </p>
          <h1 className="font-display text-5xl font-normal leading-tight md:text-7xl">
            Grievance <span className="italic text-[#D9BD91]">Redressal</span>
          </h1>
          <div className="mx-auto my-7 h-px w-16 bg-[#D9BD91]" />
          <p className="mx-auto max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            Your concerns deserve to be heard. We are committed to a clear,
            accessible and responsible process for handling customer grievances.
          </p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/45">
            Listen · Review · Resolve
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
            We Value Your Feedback
          </p>
          <h2 className="font-display text-3xl leading-snug md:text-5xl">
            Every voice <span className="italic">matters.</span>
          </h2>
          <p className="mt-5 text-sm leading-8 text-[#071A32]/60">
            If you have experienced an issue with an order or our services,
            please reach out to us. We encourage you to share the relevant
            details so your concern can be reviewed appropriately.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageSquareText,
              title: "Accessible Support",
              text: "A clear channel for submitting your consumer grievance.",
            },
            {
              icon: Clock3,
              title: "Defined Timelines",
              text: "Acknowledgement within 48 hours and redressal within one month.",
            },
            {
              icon: ShieldCheck,
              title: "Responsible Review",
              text: "Concerns are reviewed with attention to relevant order details.",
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
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
          <div className="mb-14 text-center">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              Our Process
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              How grievances are handled
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {stages.map((stage) => {
              const Icon = stage.icon;
              return (
                <article key={stage.number} className="flex gap-5 border-t border-[#D9BD91]/50 pt-7">
                  <div className="shrink-0">
                    <span className="font-display text-2xl italic text-[#B79A70]">{stage.number}</span>
                    <Icon className="mt-4 h-6 w-6 text-[#A17D4F]" strokeWidth={1.4} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl">{stage.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-[#071A32]/65">{stage.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              What to Include
            </p>
            <h2 className="font-display text-3xl leading-snug md:text-4xl">
              Help us understand your concern.
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#071A32]/60">
              When submitting a grievance, please include the details
              relevant to your concern.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                "Your name and registered mobile number",
                "Order ID, if your concern relates to a purchase",
                "A clear description of the issue",
                "Relevant photographs, invoice or supporting documents",
                "Your preferred resolution, where applicable",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-7 text-[#071A32]/70">
                  <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#A17D4F]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#D9BD91]/50 bg-[#071A32] p-8 text-[#F8F5EF] md:p-10">
            <UserRound className="mb-7 h-8 w-8 text-[#D9BD91]" strokeWidth={1.3} />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D9BD91]">
              Grievance Officer
            </p>
            <h3 className="mt-4 font-display text-3xl">Official Contact Details</h3>
            <div className="my-6 h-px w-12 bg-[#D9BD91]" />
            <p className="text-sm leading-8 text-white/65">
              The name, designation, direct email address and contact number
              of the appointed Grievance Officer must be published here by
              Lakhnavi Libaas before this page is made publicly available.
            </p>
            <div className="mt-7 space-y-3 border-t border-white/15 pt-6 text-sm text-white/75">
              <p className="flex items-center gap-3"><Mail size={16} className="text-[#D9BD91]" /> support@lakhnavilibaas.com</p>
              <p className="flex items-center gap-3"><Phone size={16} className="text-[#D9BD91]" /> +91 92178 73328</p>
              <p className="flex items-center gap-3"><Clock3 size={16} className="text-[#D9BD91]" /> 10:30 AM – 6:30 PM IST</p>
            </div>
            <p className="mt-6 text-xs leading-6 text-white/45">
              Customer care contact details shown above are not a substitute
              for publishing the appointed officer's name and designation.
            </p>
            <a
              href="mailto:support@lakhnavilibaas.com?subject=Customer%20Grievance"
              className="mt-8 inline-flex items-center gap-3 bg-[#D9BD91] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071A32] transition hover:bg-white"
            >
              <Mail size={16} /> Submit a Grievance
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#F1EADF] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              Common Concerns
            </p>
            <h2 className="font-display text-3xl md:text-4xl">What can you raise?</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => (
              <div key={topic} className="flex items-center gap-3 border border-[#D9BD91]/40 bg-white/60 p-5 text-sm text-[#071A32]/75">
                <ArrowRight size={15} className="shrink-0 text-[#A17D4F]" />
                {topic}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071A32] px-5 py-16 text-center text-[#F8F5EF] md:py-20">
        <div className="mx-auto max-w-3xl">
          <Scale className="mx-auto mb-6 h-9 w-9 text-[#D9BD91]" strokeWidth={1.2} />
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#D9BD91]">
            Additional Assistance
          </p>
          <h2 className="font-display text-3xl md:text-5xl">
            Need further assistance?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/60">
            If your concern remains unresolved, you may also approach the
            National Consumer Helpline through its official channels.
          </p>
          <a
            href="https://consumerhelpline.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 border border-[#D9BD91]/60 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9BD91] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
          >
            National Consumer Helpline <ArrowRight size={15} />
          </a>
          <p className="mt-6 text-xs text-white/40">
            Official consumer grievance portal of the Government of India.
          </p>
        </div>
      </section>

      <section className="border-t border-[#D9BD91]/40 px-5 py-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#071A32]/45">
          Also read our{" "}
          <Link to="/contact" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Contact Page</Link>
          {" "}and{" "}
          <Link to="/faq" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Frequently Asked Questions</Link>.
        </p>
      </section>
    </main>
  );
}
