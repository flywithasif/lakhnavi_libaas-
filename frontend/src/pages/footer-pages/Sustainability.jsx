import { Link } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  Leaf,
  Heart,
  Recycle,
  Shirt,
  Sparkles,
  Sprout,
  ShoppingBag,
} from "lucide-react"

const principles = [
  {
    icon: Shirt,
    number: "01",
    title: "Choose with intention",
    text: "Choose garments that reflect your personal style and that you can see yourself wearing beyond a single occasion.",
  },
  {
    icon: Heart,
    number: "02",
    title: "Care for every garment",
    text: "Thoughtful washing, proper drying and careful storage can help maintain the beauty of your clothing for longer.",
  },
  {
    icon: Recycle,
    number: "03",
    title: "Make clothing last",
    text: "Reuse, restyle, repair and pass on garments whenever possible instead of treating clothing as disposable.",
  },
]

const careTips = [
  "Always check the garment's individual care label before washing.",
  "Prefer gentle washing methods when suitable for the fabric.",
  "Avoid unnecessary exposure to harsh sunlight.",
  "Store embroidered garments carefully to protect their detailing.",
  "Use appropriate garment covers for long-term storage.",
]

export default function Sustainability() {
  return (
    <main className="overflow-hidden bg-[#F8F5EF] text-[#071A32]">

      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:min-h-[660px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1900&q=90"
            alt="Timeless Indian ethnic fashion"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/90 to-[#071A32]/25" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs tracking-widest text-[#D9BD91] hover:text-white"
          >
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <div className="mt-20 flex items-center gap-3 text-[#D9BD91]">
            <Leaf size={19} strokeWidth={1.3} />
            <p className="text-[10px] font-semibold tracking-[0.4em]">
              A MORE MINDFUL WAY TO DRESS
            </p>
          </div>

          <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            Style that lasts.
            <br />
            <span className="italic text-[#D9BD91]">
              Choices that matter.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            We believe that beautiful clothing deserves thoughtful care.
            Discover our approach to mindful shopping, garment longevity
            and a more considered relationship with fashion.
          </p>

          <a
            href="#our-approach"
            className="mt-10 inline-flex items-center gap-3 border border-[#D9BD91]/70 px-7 py-4 text-[10px] font-semibold tracking-[0.2em] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
          >
            OUR APPROACH <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section id="our-approach" className="px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              OUR PERSPECTIVE
            </p>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Fashion is more meaningful
              <span className="italic text-[#A17D4F]">
                {" "}when it is thoughtful.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#71685F]">
              At Lakhnavi Libaas, we are inspired by the enduring appeal
              of Indian ethnic wear and the beauty of traditional design.
              We believe that a thoughtful wardrobe begins with choosing
              pieces that feel personal and worth caring for.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              Sustainability is a journey that involves many choices.
              We encourage our customers to make mindful purchasing
              decisions, take care of their garments and discover
              creative ways to wear their favourite pieces again.
            </p>

            <Link
              to="/our-craft"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold tracking-[0.2em] hover:text-[#A17D4F]"
            >
              DISCOVER OUR CRAFT <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1100&q=90"
              alt="Indian ethnic clothing"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 hidden bg-[#D9BD91] p-7 sm:block">
              <p className="font-display text-3xl italic text-[#071A32]">
                Wear it. Love it. Keep it.
              </p>
              <p className="mt-2 text-[9px] tracking-[0.2em] text-[#071A32]/70">
                A MINDFUL FASHION PHILOSOPHY
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-white px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              SMALL CHOICES, MEANINGFUL HABITS
            </p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              Our mindful fashion principles.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71685F]">
              We believe thoughtful clothing choices and proper garment
              care can help build a more considered wardrobe.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.number}
                  className="border-t border-[#DCCDBB] pt-8"
                >
                  <span className="text-xs tracking-widest text-[#A17D4F]">
                    {item.number}
                  </span>
                  <Icon
                    size={28}
                    strokeWidth={1.3}
                    className="mt-7 text-[#A17D4F]"
                  />
                  <h3 className="mt-6 font-display text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-[#71685F]">
                    {item.text}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* GARMENT CARE */}
      <section className="px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1100&q=90"
              alt="Clothing and fabric care"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-3 text-[#A17D4F]">
              <Sparkles size={19} />
              <p className="text-[10px] font-semibold tracking-[0.35em]">
                CARE FOR WHAT YOU LOVE
              </p>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Give your garments
              <span className="italic text-[#A17D4F]">
                {" "}a longer life.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#71685F]">
              Traditional and embroidered clothing deserves careful
              handling. The right care routine can help preserve
              its appearance, texture and detailing.
            </p>

            <div className="mt-8 space-y-5">
              {careTips.map((tip, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span className="mt-0.5 text-xs tracking-widest text-[#A17D4F]">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-6 text-[#514A43]">
                    {tip}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/size-guide"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold tracking-[0.2em] hover:text-[#A17D4F]"
            >
              EXPLORE OUR SIZE GUIDE <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-[#EEE7DD] px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <Sprout
            size={30}
            strokeWidth={1.2}
            className="mx-auto text-[#A17D4F]"
          />

          <p className="mt-7 text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
            A THOUGHT TO CARRY FORWARD
          </p>

          <h2 className="mt-8 font-display text-4xl leading-tight sm:text-6xl">
            "The most beautiful wardrobe is one that you
            <span className="italic text-[#A17D4F]">
              {" "}truly cherish."
            </span>
          </h2>

          <p className="mt-8 text-sm leading-8 text-[#71685F]">
            Choose thoughtfully. Wear confidently. Care for every piece.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#071A32] px-6 py-24 text-center text-[#F8F5EF] sm:px-12">
        <Leaf
          size={28}
          strokeWidth={1.3}
          className="mx-auto text-[#D9BD91]"
        />

        <p className="mt-6 text-[10px] font-semibold tracking-[0.35em] text-[#D9BD91]">
          THE FUTURE OF THOUGHTFUL FASHION
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Make every style a story worth keeping.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">
          Explore our thoughtfully curated Indian ethnic wear collection
          and find styles you will love wearing again and again.
        </p>

        <Link
          to="/shop"
          className="mt-9 inline-flex items-center gap-3 bg-[#D9BD91] px-8 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#071A32] transition hover:bg-white"
        >
          <ShoppingBag size={15} />
          EXPLORE THE COLLECTION
          <ArrowUpRight size={15} />
        </Link>
      </section>
    </main>
  )
}
