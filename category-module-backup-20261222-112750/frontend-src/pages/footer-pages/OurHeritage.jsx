import { Link } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  Flower2,
  Heart,
  Crown,
  Sparkles,
  MapPin,
} from "lucide-react"

const values = [
  {
    icon: Flower2,
    title: "The Art of Chikankari",
    text: "Inspired by the delicate beauty of Lucknowi embroidery and its graceful floral patterns.",
  },
  {
    icon: Crown,
    title: "The Spirit of Awadh",
    text: "Celebrating the elegance, warmth and refined aesthetics associated with Lucknow.",
  },
  {
    icon: Heart,
    title: "Tradition with Meaning",
    text: "Bringing traditional design inspiration into the wardrobes of today's women.",
  },
]

export default function OurHeritage() {
  return (
    <main className="overflow-hidden bg-[#F8F5EF] text-[#071A32]">

      {/* HERO */}
      <section className="relative flex min-h-[590px] items-center bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:min-h-[680px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1900&q=90"
            alt="Traditional Indian ethnic fashion"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/85 to-[#071A32]/25" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs tracking-widest text-[#D9BD91] transition hover:text-white"
          >
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <div className="mt-20 flex items-center gap-3 text-[#D9BD91]">
            <Sparkles size={17} strokeWidth={1.3} />
            <p className="text-[10px] font-semibold tracking-[0.4em]">
              OUR STORY · OUR INSPIRATION
            </p>
          </div>

          <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            A celebration of
            <br />
            <span className="italic text-[#D9BD91]">
              heritage & elegance.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            Inspired by the timeless charm of Lucknow, Lakhnavi Libaas
            brings together traditional Indian aesthetics, delicate
            craftsmanship and contemporary style.
          </p>

          <a
            href="#our-story"
            className="mt-10 inline-flex items-center gap-3 border border-[#D9BD91]/70 px-7 py-4 text-[10px] font-semibold tracking-[0.2em] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
          >
            DISCOVER OUR STORY <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="our-story" className="px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              THE ESSENCE OF LAKHNAWI LIBAAS
            </p>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Rooted in tradition.
              <span className="italic text-[#A17D4F]">
                {" "}Made for today.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#71685F]">
              Lucknow has long been admired for its refined culture,
              graceful expressions and distinctive artistic traditions.
              Among its celebrated crafts, Chikankari holds a special
              place for its delicate embroidery and timeless appeal.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              This cultural richness inspires Lakhnavi Libaas. Our vision
              is to celebrate the beauty of Indian ethnic fashion through
              thoughtfully curated styles that honour tradition while
              embracing modern preferences.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              For us, heritage is not simply about looking back. It is
              about carrying forward the beauty of tradition in ways
              that feel relevant, graceful and personal.
            </p>

            <Link
              to="/our-craft"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold tracking-[0.2em] hover:text-[#A17D4F]"
            >
              EXPLORE OUR CRAFT <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1100&q=90"
              alt="Indian ethnic fashion"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 hidden bg-[#D9BD91] p-7 sm:block">
              <p className="font-display text-3xl italic text-[#071A32]">
                The beauty of Awadh.
              </p>
              <p className="mt-2 text-[9px] tracking-[0.2em] text-[#071A32]/70">
                OUR CULTURAL INSPIRATION
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LUCKNOW */}
      <section className="bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1100&q=90"
              alt="Architectural heritage of India"
              className="aspect-[5/4] w-full object-cover opacity-90"
            />
          </div>

          <div>
            <div className="flex items-center gap-3 text-[#D9BD91]">
              <MapPin size={17} />
              <p className="text-[10px] font-semibold tracking-[0.35em]">
                INSPIRED BY LUCKNOW
              </p>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              The city of grace,
              <span className="italic text-[#D9BD91]">
                {" "}culture & craft.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-white/70">
              From its architectural beauty to its celebrated arts,
              Lucknow represents a distinctive expression of Indian
              culture. Its refined aesthetic and traditions continue
              to inspire generations.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/70">
              The delicate language of Chikankari, the beauty of
              traditional textiles and the elegance of ethnic dressing
              are central to the inspiration behind our brand.
            </p>

            <Link
              to="/shop"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#D9BD91] pb-2 text-[10px] font-semibold tracking-[0.2em] text-[#D9BD91] hover:text-white"
            >
              EXPLORE THE COLLECTION <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              WHAT INSPIRES US
            </p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              The values behind our identity.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71685F]">
              The cultural influences and creative principles that
              shape the Lakhnavi Libaas experience.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="border-t border-[#DCCDBB] pt-8"
                >
                  <span className="text-xs tracking-widest text-[#A17D4F]">
                    0{index + 1}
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

      {/* PHILOSOPHY */}
      <section className="px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[10px] font-semibold tracking-[0.4em] text-[#A17D4F]">
            OUR PHILOSOPHY
          </p>

          <div className="mx-auto mt-8 h-px w-16 bg-[#D9BD91]" />

          <h2 className="mt-9 font-display text-4xl leading-tight sm:text-6xl">
            "Tradition is not just what we inherit.
            <span className="italic text-[#A17D4F]">
              {" "}It is what we choose to celebrate."
            </span>
          </h2>

          <p className="mt-8 text-sm leading-8 text-[#71685F]">
            Lakhnavi Libaas celebrates the enduring beauty of Indian
            ethnic fashion, with an appreciation for the artistry,
            culture and individuality behind every style.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#071A32] px-6 py-24 text-center text-[#F8F5EF] sm:px-12">
        <Flower2
          size={29}
          strokeWidth={1.2}
          className="mx-auto text-[#D9BD91]"
        />

        <p className="mt-6 text-[10px] font-semibold tracking-[0.35em] text-[#D9BD91]">
          CELEBRATE THE HERITAGE
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Discover a world of timeless Indian elegance.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">
          Explore our collection and find styles inspired by the
          richness of Indian tradition.
        </p>

        <Link
          to="/shop"
          className="mt-9 inline-flex items-center gap-3 bg-[#D9BD91] px-8 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#071A32] transition hover:bg-white"
        >
          EXPLORE THE COLLECTION <ArrowUpRight size={15} />
        </Link>
      </section>
    </main>
  )
}
