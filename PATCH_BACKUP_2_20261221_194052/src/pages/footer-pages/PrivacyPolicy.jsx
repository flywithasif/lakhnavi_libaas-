import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Database,
  ShoppingBag,
  CreditCard,
  Truck,
  Cookie,
  Eye,
  Mail,
  MessageCircle,
  Clock3,
  ArrowRight,
  FileText,
  Settings,
  Fingerprint,
} from "lucide-react";

const sections = [
  {
    number: "01",
    icon: UserRound,
    title: "Information We May Collect",
    description:
      "Depending on how you use our website, we may collect information such as your name, email address, mobile number, billing and delivery address, order details and communications you send to our team. Technical information such as browser type, device information and website usage data may also be collected through website technologies.",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "How We Use Your Information",
    description:
      "Your information may be used to process and fulfil orders, arrange deliveries, provide order updates, respond to customer enquiries, manage returns and refunds, improve website functionality, prevent fraudulent activity and meet applicable legal obligations. Promotional communications, where applicable, should be handled in accordance with your preferences and applicable requirements.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Payments & Transaction Information",
    description:
      "Online payments may be handled by third-party payment service providers. Payment details are processed according to the relevant provider's systems and policies. Lakhnavi Libaas does not intend to request or store your complete card PIN, CVV or banking passwords through customer support messages.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Sharing Information with Service Providers",
    description:
      "Information may be shared with service providers where reasonably necessary to operate the store and fulfil your requests. These may include payment processors, courier and logistics partners, website hosting providers, technology providers and customer support services. Information should be limited to what is needed for the relevant purpose.",
  },
  {
    number: "05",
    icon: LockKeyhole,
    title: "Data Security",
    description:
      "We aim to use appropriate technical and organisational safeguards to protect information handled through our website and business operations. No method of internet transmission or electronic storage can be guaranteed to be completely secure. If you believe your information has been exposed or misused, please contact us promptly.",
  },
  {
    number: "06",
    icon: Cookie,
    title: "Cookies & Website Technologies",
    description:
      "Our website may use cookies or similar technologies to support essential website functions, remember preferences, understand website usage and improve the shopping experience. The technologies actually used depend on the website configuration and third-party integrations. Browser settings may allow you to manage certain cookies.",
  },
  {
    number: "07",
    icon: Clock3,
    title: "Data Retention",
    description:
      "Personal information should be retained only for as long as necessary for the relevant purpose, including order fulfilment, customer support, accounting, legal compliance and dispute resolution. Applicable legal retention requirements may require certain records to be retained for longer periods.",
  },
  {
    number: "08",
    icon: Eye,
    title: "Your Privacy Choices & Rights",
    description:
      "Subject to applicable law, you may request information about personal data associated with you, seek correction or updating of inaccurate information, request erasure where applicable, withdraw consent where processing is based on consent, and raise a privacy concern. Some information may need to be retained where required by law or for legitimate transaction-related requirements.",
  },
  {
    number: "09",
    icon: Fingerprint,
    title: "Third-Party Websites",
    description:
      "Our website may contain links to third-party services or websites. Their privacy practices are governed by their own policies. We encourage you to review those policies before sharing personal information with an external service.",
  },
  {
    number: "10",
    icon: FileText,
    title: "Updates to This Policy",
    description:
      "This Privacy Policy may be updated when our website, business processes or applicable legal requirements change. The updated version will be published on this page with its revised effective date. Please review this page periodically.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">
      <section className="relative overflow-hidden bg-[#071A32] px-5 py-24 text-center text-[#F8F5EF] md:py-32">
        <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full border border-[#D9BD91]/20" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-[#D9BD91]/20" />
        <div className="relative mx-auto max-w-4xl">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.42em] text-[#D9BD91]">
            Lakhnavi Libaas · Your Trust Matters
          </p>
          <h1 className="font-display text-5xl font-normal leading-tight md:text-7xl">
            Privacy <span className="italic text-[#D9BD91]">Policy</span>
          </h1>
          <div className="mx-auto my-7 h-px w-16 bg-[#D9BD91]" />
          <p className="mx-auto max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            Your personal information deserves care and transparency.
            Learn how information may be collected, used and protected
            when you visit and shop with us.
          </p>
          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/45">
            Privacy · Transparency · Trust
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
            A Note on Privacy
          </p>
          <h2 className="font-display text-3xl leading-snug md:text-5xl">
            Your trust is part of <span className="italic">our craft.</span>
          </h2>
          <p className="mt-5 text-sm leading-8 text-[#071A32]/60">
            This policy explains the categories of information that may be
            handled when you browse our website, place an order or contact
            our team. Actual collection and processing depend on the
            features and services enabled on the website.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Responsible Handling",
              text: "Information should be handled for clear and appropriate purposes.",
            },
            {
              icon: LockKeyhole,
              title: "Security Awareness",
              text: "We aim to protect information through appropriate safeguards.",
            },
            {
              icon: Settings,
              title: "Your Choices",
              text: "You can contact us with privacy questions and applicable requests.",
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
              The Details
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              How We Handle Information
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
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#A17D4F]">
              Privacy Enquiries
            </p>
            <h2 className="font-display text-3xl leading-snug md:text-5xl">
              Questions about your <span className="italic">data?</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-8 text-[#071A32]/60">
              For privacy-related questions or requests, contact our team
              using the details below. Please include enough information
              for us to identify your enquiry. Avoid sending passwords,
              OTPs or complete payment credentials.
            </p>
            <div className="mt-7 space-y-3 text-sm text-[#071A32]/75">
              <p className="flex items-center gap-3"><Mail size={16} className="text-[#A17D4F}" /> support@lakhnavilibaas.com</p>
              <p className="flex items-center gap-3"><MessageCircle size={16} className="text-[#A17D4F]" /> +91 92178 73328</p>
              <p className="flex items-center gap-3"><Clock3 size={16} className="text-[#A17D4F]" /> 10:30 AM – 6:30 PM IST</p>
            </div>
            <a href="mailto:support@lakhnavilibaas.com?subject=Privacy%20Enquiry" className="mt-8 inline-flex items-center gap-3 bg-[#071A32] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#A17D4F]">
              <Mail size={16} /> Contact Us
            </a>
          </div>

          <div className="border border-[#D9BD91]/50 bg-[#071A32] p-9 text-[#F8F5EF] md:p-12">
            <ShieldCheck className="mb-8 h-9 w-9 text-[#D9BD91]" strokeWidth={1.2} />
            <p className="font-display text-3xl leading-snug">
              Transparency builds lasting trust.
            </p>
            <div className="my-7 h-px w-12 bg-[#D9BD91]" />
            <p className="text-sm leading-8 text-white/60">
              We encourage customers to review this policy and contact us
              whenever they have a question about the information associated
              with their shopping experience.
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9BD91] hover:text-white">
              Visit Contact Page <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D9BD91]/40 px-5 py-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#071A32]/45">
          Also read our{" "}
          <Link to="/terms" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Terms & Conditions</Link>
          {" "}and{" "}
          <Link to="/payment-security" className="font-semibold text-[#8D6B3E] underline underline-offset-4">Payment Security</Link>.
        </p>
      </section>
    </main>
  );
}
