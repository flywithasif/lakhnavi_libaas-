import { Link } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  Scissors,
  Flower2,
  Layers3,
  Heart,
} from "lucide-react"

const craftSteps = [
  {
    number: "01",
    title: "The Art of Chikankari",
    text: "Chikankari is a delicate embroidery tradition celebrated for its intricate patterns and understated elegance. Every motif brings together patience, precision and artistic expression.",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Inspired by Tradition",
    text: "Floral motifs, delicate patterns and timeless Indian aesthetics inspire our design language. We celebrate the beauty of traditional craftsmanship through thoughtfully curated styles.",
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e8?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "The Beauty of Detail",
    text: "Fine embroidery deserves attention. From the placement of motifs to the overall finish, the smallest details contribute to the character of an outfit.",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
  },
]

export default function OurCraft() {
  return (
    <main className="overflow-hidden bg-[#F8F5EF] text-[#071A32]">
      <section className="relative flex min-h-[570px] items-center bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:min-h-[660px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=90"
            alt="Indian ethnic textile craftsmanship"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A32] via-[#071A32]/90 to-[#071A32]/30" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs tracking-widest text-[#E7D4B8] transition hover:text-white"
          >
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>

          <p className="mt-16 text-[10px] font-semibold tracking-[0.4em] text-[#D9BD91]">
            THE ART OF INDIAN CRAFTSMANSHIP
          </p>

          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            A legacy woven
            <br />
            <span className="italic text-[#D9BD91]">into every detail.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            Discover the beauty of traditional Indian embroidery, delicate
            details and timeless design with Lakhnavi Libaas.
          </p>

          <a
            href="#our-process"
            className="mt-10 inline-flex items-center gap-3 border border-[#D9BD91]/60 px-7 py-4 text-[10px] font-semibold tracking-[0.22em] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
          >
            DISCOVER OUR CRAFT <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              ROOTED IN ARTISTRY
            </p>
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Where tradition meets
              <span className="italic text-[#A17D4F]"> timeless elegance.</span>
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#71685F]">
              At Lakhnavi Libaas, we celebrate the artistry of Indian ethnic
              wear and the enduring charm of traditional craftsmanship.
              Inspired by the elegance of Lucknowi Chikankari, our collections
              bring together graceful silhouettes, intricate details and
              contemporary sensibilities.
            </p>
            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              Our philosophy is simple: honour the beauty of the craft, value
              every detail and make traditional elegance a part of everyday
              celebrations.
            </p>
            <Link
              to="/shop"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold tracking-[0.2em] hover:text-[#A17D4F]"
            >
              EXPLORE THE COLLECTION <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1100&q=90"
              alt="Traditional Indian clothing and embroidery"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 hidden bg-[#D9BD91] p-7 sm:block">
              <p className="font-display text-3xl italic text-[#071A32]">
                Made with meaning.
              </p>
              <p className="mt-2 text-[9px] tracking-[0.2em] text-[#071A32]/70">
                THE LAKHNAVI LIBAAS PHILOSOPHY
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="our-process" className="bg-white px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              CRAFTED WITH CARE
            </p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              The details that tell a story.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71685F]">
              Every beautiful creation begins with an appreciation for
              artistry, culture and thoughtful design.
            </p>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {craftSteps.map((step) => (
              <article key={step.number} className="group">
                <div className="overflow-hidden bg-[#F3EDE5]">
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-7 flex items-start gap-5">
                  <span className="pt-1 text-xs tracking-widest text-[#A17D4F]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[#71685F]">
                      {step.text}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Flower2,
                title: "Inspired by Heritage",
                text: "Celebrating the timeless beauty of Indian artistry.",
              },
              {
                icon: Scissors,
                title: "Attention to Detail",
                text: "Thoughtful design with an eye for fine details.",
              },
              {
                icon: Layers3,
                title: "Graceful Design",
                text: "Traditional inspiration with a contemporary touch.",
              },
              {
                icon: Heart,
                title: "Made to Be Cherished",
                text: "Styles created for moments worth remembering.",
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="border-t border-[#DCCDBB] pt-7">
                  <Icon size={25} strokeWidth={1.2} className="text-[#A17D4F]" />
                  <h3 className="mt-6 font-display text-xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#71685F]">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#071A32] px-6 py-24 text-center text-[#F8F5EF] sm:px-12">
        <Sparkles className="mx-auto text-[#D9BD91]" size={25} strokeWidth={1.2} />
        <p className="mt-6 text-[10px] font-semibold tracking-[0.35em] text-[#D9BD91]">
          THE LAKHNAVI LIBAAS COLLECTION
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Discover the elegance of Indian craftsmanship.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">
          Find a style that celebrates tradition, individuality and timeless
          beauty.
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
