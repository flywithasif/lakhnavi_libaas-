import { Link } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Flower2,
  Eye,
  Heart,
  MessageCircle,
  CheckCircle2,
} from "lucide-react"

const promises = [
  {
    icon: Flower2,
    title: "Craft-inspired designs",
    text: "Our collections celebrate the beauty of Lucknowi Chikankari and the elegance of Indian ethnic wear.",
  },
  {
    icon: Eye,
    title: "Product transparency",
    text: "We believe customers should be able to understand the fabric, design, colour and details of the product they choose.",
  },
  {
    icon: ShieldCheck,
    title: "Careful quality attention",
    text: "We value the finishing, presentation and overall condition of the garments prepared for our customers.",
  },
  {
    icon: Heart,
    title: "Customer-first experience",
    text: "From choosing a design to receiving your order, our team is here to help with product and shopping queries.",
  },
]

const checks = [
  "Product appearance and visible detailing",
  "Stitching and overall finishing",
  "Fabric condition before dispatch",
  "Colour and design presentation",
  "Packaging and order details",
]

export default function Authenticity() {
  return (
    <main className="overflow-hidden bg-[#F8F5EF] text-[#071A32]">
      <section className="relative flex min-h-[560px] items-center bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:min-h-[640px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=90"
            alt="Indian ethnic wear craftsmanship"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/90 to-[#071A32]/30" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs tracking-widest text-[#D9BD91] hover:text-white"
          >
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <div className="mt-16 flex items-center gap-3 text-[#D9BD91]">
            <ShieldCheck size={19} strokeWidth={1.4} />
            <p className="text-[10px] font-semibold tracking-[0.35em]">
              TRUST & TRANSPARENCY
            </p>
          </div>

          <h1 className="mt-7 max-w-3xl font-display text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            Authenticity is
            <br />
            <span className="italic text-[#D9BD91]">in every detail.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            At Lakhnavi Libaas, we believe trust begins with transparency.
            Discover our approach to craftsmanship, product details and
            thoughtful quality attention.
          </p>

          <a
            href="#our-promise"
            className="mt-10 inline-flex items-center gap-3 border border-[#D9BD91]/70 px-7 py-4 text-[10px] font-semibold tracking-[0.2em] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
          >
            OUR COMMITMENT <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              THE LAKHNAVI LIBAAS STANDARD
            </p>
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Beauty deserves
              <span className="italic text-[#A17D4F]"> honesty.</span>
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#71685F]">
              We celebrate the rich design language of Indian ethnic wear,
              inspired by the timeless elegance of Lucknowi Chikankari.
              Our aim is to make every shopping experience clear, thoughtful
              and dependable.
            </p>
            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              We encourage our customers to explore product descriptions,
              fabric information, photographs and available details before
              making a purchase. If something needs clarification, our
              customer support team is happy to assist.
            </p>
            <Link
              to="/shop"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold tracking-[0.2em] hover:text-[#A17D4F]"
            >
              EXPLORE OUR COLLECTION <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1100&q=90"
              alt="Traditional Indian clothing details"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 hidden bg-[#D9BD91] p-7 sm:block">
              <p className="font-display text-3xl italic text-[#071A32]">
                Trust in every choice.
              </p>
              <p className="mt-2 text-[9px] tracking-[0.2em] text-[#071A32]/70">
                OUR CUSTOMER PROMISE
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="our-promise" className="bg-white px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              WHAT MATTERS TO US
            </p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              A promise built on care.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71685F]">
              Every part of the experience matters. These are the principles
              that guide the way we present our collections and serve you.
            </p>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((item, index) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="border-t border-[#DCCDBB] pt-7"
                >
                  <span className="text-xs tracking-widest text-[#A17D4F]">
                    0{index + 1}
                  </span>
                  <Icon
                    size={27}
                    strokeWidth={1.3}
                    className="mt-7 text-[#A17D4F]"
                  />
                  <h3 className="mt-6 font-display text-xl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#71685F]">
                    {item.text}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              BEFORE YOUR ORDER LEAVES US
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              Attention to the little things.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#71685F]">
              We understand that buying clothing online requires confidence.
              Our quality attention focuses on the visible condition and
              presentation of your selected garment.
            </p>

            <div className="mt-9 space-y-5">
              {checks.map((check) => (
                <div key={check} className="flex items-start gap-4">
                  <CheckCircle2
                    size={18}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-[#A17D4F]"
                  />
                  <p className="text-sm text-[#514A43]">{check}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#EEE7DD] p-7 sm:p-12">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-[#A17D4F]">
              A NOTE ON HANDCRAFTED DETAILS
            </p>
            <h3 className="mt-6 font-display text-3xl leading-snug">
              Every handcrafted detail has its own character.
            </h3>
            <p className="mt-6 text-sm leading-8 text-[#71685F]">
              In handcrafted and embroidered garments, minor variations in
              stitch, texture or appearance may occur. These variations can
              be part of the character of artisan-led work. Please refer to
              the individual product description for its specific fabric
              and craftsmanship details.
            </p>
            <Link
              to="/our-craft"
              className="mt-8 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] text-[#8D6B42] hover:text-[#071A32]"
            >
              DISCOVER OUR CRAFT <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#071A32] px-6 py-24 text-center text-[#F8F5EF] sm:px-12">
        <MessageCircle
          size={27}
          strokeWidth={1.3}
          className="mx-auto text-[#D9BD91]"
        />
        <p className="mt-6 text-[10px] font-semibold tracking-[0.35em] text-[#D9BD91]">
          WE ARE HERE TO HELP
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Questions about a product? Let's talk.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">
          Need more information about fabric, embroidery, sizing or your
          order? Our team would be happy to assist.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/919217873328"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#D9BD91] px-8 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#071A32] transition hover:bg-white"
          >
            CHAT ON WHATSAPP <ArrowUpRight size={15} />
          </a>
          <a
            href="mailto:support@lakhnavilibaas.com"
            className="inline-flex items-center gap-3 border border-white/30 px-8 py-4 text-[10px] font-semibold tracking-[0.2em] transition hover:border-[#D9BD91] hover:text-[#D9BD91]"
          >
            EMAIL OUR TEAM <ArrowUpRight size={15} />
          </a>
        </div>

        <p className="mt-8 text-xs text-white/55">
          +91 92178 73328 &nbsp; | &nbsp; support@lakhnavilibaas.com
        </p>
      </section>
    </main>
  )
}
