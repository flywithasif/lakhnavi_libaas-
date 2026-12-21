import { Link } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  Star,
  MessageCircle,
  Heart,
  Quote,
  ShoppingBag,
  Send,
} from "lucide-react"

const reviewHighlights = [
  {
    number: "01",
    title: "The Design",
    description:
      "Thoughtfully curated ethnic styles inspired by the elegance of Indian craftsmanship.",
  },
  {
    number: "02",
    title: "The Experience",
    description:
      "A shopping journey designed around clarity, care and attention to detail.",
  },
  {
    number: "03",
    title: "The Occasion",
    description:
      "Discover outfits for celebrations, special moments and everyday elegance.",
  },
]

export default function Testimonials() {
  return (
    <main className="overflow-hidden bg-[#F8F5EF] text-[#071A32]">
      <section className="relative flex min-h-[570px] items-center bg-[#071A32] px-6 py-24 text-[#F8F5EF] sm:px-12 lg:min-h-[650px]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=90"
            alt="Elegant Indian ethnic fashion"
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

          <p className="mt-20 text-[10px] font-semibold tracking-[0.4em] text-[#D9BD91]">
            THE CUSTOMER JOURNAL
          </p>

          <h1 className="mt-7 max-w-3xl font-display text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            Stories that make
            <br />
            <span className="italic text-[#D9BD91]">us who we are.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
            Every connection matters. We believe in celebrating the people
            who choose Lakhnavi Libaas and the moments they make memorable.
          </p>

          <a
            href="#customer-experience"
            className="mt-10 inline-flex items-center gap-3 border border-[#D9BD91]/70 px-7 py-4 text-[10px] font-semibold tracking-[0.2em] transition hover:bg-[#D9BD91] hover:text-[#071A32]"
          >
            EXPLORE OUR PHILOSOPHY <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              MORE THAN A PURCHASE
            </p>
            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
              Fashion is personal.
              <span className="italic text-[#A17D4F]"> So is trust.</span>
            </h2>
            <p className="mt-7 text-sm leading-8 text-[#71685F]">
              Choosing an outfit is about more than what you wear. It is
              about how you express yourself, the occasions you celebrate
              and the memories you create.
            </p>
            <p className="mt-5 text-sm leading-8 text-[#71685F]">
              At Lakhnavi Libaas, we want every customer to feel informed,
              valued and confident throughout their shopping experience.
              Your feedback helps us keep improving.
            </p>
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#A17D4F] pb-2 text-[10px] font-semibold tracking-[0.2em] hover:text-[#A17D4F]"
            >
              GET IN TOUCH <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1100&q=90"
              alt="Indian ethnic fashion collection"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-5 -left-5 hidden bg-[#D9BD91] p-7 sm:block">
              <p className="font-display text-3xl italic text-[#071A32]">
                Every story matters.
              </p>
              <p className="mt-2 text-[9px] tracking-[0.2em] text-[#071A32]/70">
                OUR CUSTOMER PROMISE
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="customer-experience"
        className="bg-white px-6 py-24 sm:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
              THE LAKHNAVI LIBAAS EXPERIENCE
            </p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              What makes every experience special.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#71685F]">
              Our approach is guided by three simple values that shape
              the way we present our collections and serve our customers.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {reviewHighlights.map((item) => (
              <article
                key={item.number}
                className="border-t border-[#DCCDBB] pt-8"
              >
                <span className="text-xs tracking-widest text-[#A17D4F]">
                  {item.number}
                </span>
                <h3 className="mt-7 font-display text-3xl">{item.title}</h3>
                <p className="mt-5 text-sm leading-7 text-[#71685F]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.35em] text-[#A17D4F]">
                YOUR VOICE MATTERS
              </p>
              <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
                Help us make every experience better.
              </h2>
              <p className="mt-6 text-sm leading-8 text-[#71685F]">
                Have recently shopped with us? We would love to hear about
                your experience, from selecting your outfit to receiving
                your order.
              </p>

              <a
                href="https://wa.me/919217873328?text=Hello%20Lakhnavi%20Libaas%2C%20I%20would%20like%20to%20share%20my%20shopping%20experience."
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-3 bg-[#071A32] px-8 py-4 text-[10px] font-semibold tracking-[0.2em] text-white transition hover:bg-[#A17D4F]"
              >
                <MessageCircle size={16} />
                SHARE YOUR EXPERIENCE
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="bg-[#EEE7DD] p-8 sm:p-12">
              <Quote size={30} strokeWidth={1.2} className="text-[#A17D4F]" />
              <h3 className="mt-7 font-display text-3xl leading-snug">
                Your experience deserves to be heard.
              </h3>
              <p className="mt-5 text-sm leading-8 text-[#71685F]">
                We welcome genuine feedback from our customers. Share your
                thoughts with our team and help us improve our products
                and service.
              </p>
              <div className="mt-8 border-t border-[#D3C4B1] pt-7">
                <div className="flex items-center gap-2 text-[#A17D4F]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      strokeWidth={1.3}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[10px] tracking-[0.18em] text-[#71685F]">
                  WE VALUE YOUR HONEST FEEDBACK
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#071A32] px-6 py-24 text-center text-[#F8F5EF] sm:px-12">
        <Heart
          size={27}
          strokeWidth={1.3}
          className="mx-auto text-[#D9BD91]"
        />
        <p className="mt-6 text-[10px] font-semibold tracking-[0.35em] text-[#D9BD91]">
          THANK YOU FOR BEING HERE
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
          Be part of the Lakhnavi Libaas story.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">
          Discover thoughtfully curated ethnic styles and find something
          that feels truly yours.
        </p>
        <Link
          to="/shop"
          className="mt-9 inline-flex items-center gap-3 bg-[#D9BD91] px-8 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#071A32] transition hover:bg-white"
        >
          <ShoppingBag size={15} />
          SHOP THE COLLECTION
          <ArrowUpRight size={15} />
        </Link>
      </section>
    </main>
  )
}
