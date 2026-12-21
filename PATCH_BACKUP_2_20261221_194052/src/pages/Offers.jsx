import { Link } from "react-router-dom"
import { ArrowRight, Sparkles, Tag, ShieldCheck } from "lucide-react"

const offers = []

export default function Offers() {
  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#071A32]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071A32]">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2000&q=85"
            alt="Elegant Indian ethnic fashion"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/90 to-[#071A32]/35" />
        </div>

        <div className="mx-auto flex min-h-[440px] max-w-7xl items-center px-6 py-20 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D9BD91]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D9BD91]">
                The Lakhnavi Privilege
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[1.12] text-[#F8F5EF] sm:text-6xl lg:text-7xl">
              Something special,
              <span className="block italic text-[#D9BD91]">just for you.</span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-[#E7DED2] sm:text-base">
              Discover exclusive privileges, thoughtfully curated offers
              and special moments from the world of Lakhnavi Libaas.
            </p>

            <a
              href="#available-offers"
              className="mt-9 inline-flex items-center gap-3 border border-[#D9BD91] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F8F5EF] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
            >
              Explore Offers <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A17D4F]">
            A little something extra
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Exclusive Offers
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#776D63]">
            Beautiful pieces, special privileges and carefully selected
            opportunities to make your shopping experience even more special.
          </p>
        </div>
      </section>

      {/* OFFERS */}
      <section id="available-offers" className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mb-8 flex items-end justify-between border-b border-[#E5DCD0] pb-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A17D4F]">
              Curated for you
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl">
              Available Offers
            </h2>
          </div>
          <span className="hidden text-xs text-[#8B8177] sm:block">
            Lakhnavi Libaas · Offers Zone
          </span>
        </div>

        {offers.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {offers.map((offer) => (
              <article key={offer.id} className="overflow-hidden border border-[#E7DED2] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EDE5DA]">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-[#071A32] px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white">
                    {offer.badge}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A17D4F]">
                    {offer.subtitle}
                  </p>
                  <h3 className="mt-3 font-display text-2xl">{offer.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#776D63]">{offer.description}</p>
                  <p className="mt-4 text-xs text-[#8B8177]">{offer.terms}</p>
                  <Link to={offer.link || "/shop"} className="mt-6 inline-flex items-center gap-2 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold uppercase tracking-[0.18em]">
                    Shop Now <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-[#E5DCD0] bg-white px-6 py-16 text-center sm:py-20">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5EEE5] text-[#A17D4F]">
              <Sparkles size={23} strokeWidth={1.4} />
            </div>
            <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A17D4F]">
              A special experience awaits
            </p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">
              New offers are being curated.
            </h3>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#776D63]">
              Our exclusive offers will appear here as soon as they are announced.
              In the meantime, discover the latest pieces from our collections.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#071A32] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#A17D4F]"
            >
              Explore Collections <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </section>

      {/* BRAND PROMISE */}
      <section className="border-y border-[#E5DCD0] bg-[#F1ECE4]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-3 sm:px-10 lg:px-16">
          <div className="flex items-center justify-center gap-4">
            <Tag className="shrink-0 text-[#A17D4F]" size={23} strokeWidth={1.3} />
            <div>
              <p className="font-display text-lg">Thoughtful Privileges</p>
              <p className="mt-1 text-xs text-[#776D63]">Special moments, curated for you.</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <Sparkles className="shrink-0 text-[#A17D4F]" size={23} strokeWidth={1.3} />
            <div>
              <p className="font-display text-lg">Timeless Collections</p>
              <p className="mt-1 text-xs text-[#776D63]">Discover elegant ethnic wear.</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <ShieldCheck className="shrink-0 text-[#A17D4F]" size={23} strokeWidth={1.3} />
            <div>
              <p className="font-display text-lg">Dedicated Support</p>
              <p className="mt-1 text-xs text-[#776D63]">Here to help with your experience.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}