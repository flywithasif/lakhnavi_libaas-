import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

export default function BrandStory() {
  return (
    <section className="bg-brand-ivory px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1300px] items-center gap-12 md:grid-cols-2 md:gap-20">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1200&q=85"
            alt="Traditional Indian textile craftsmanship"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute -bottom-5 -right-3 hidden border border-brand-gold bg-brand-ivory px-7 py-5 md:block">
            <span className="font-display text-3xl italic">Made with grace.</span>
          </div>
        </div>

        <div className="md:py-10">
          <p className="mb-5 text-[10px] tracking-[0.3em] text-brand-gold">OUR HERITAGE · YOUR STORY</p>
          <h2 className="font-display text-5xl leading-[1.08] sm:text-6xl md:text-7xl">
            The beauty of<br /><span className="italic">handmade</span><br />traditions.
          </h2>
          <p className="mt-7 text-sm leading-8 text-brand-muted">
            Inspired by the timeless culture of Lucknow, Lakhnavi Libaas
            brings together the delicate art of Chikankari and the elegance
            of Indian occasion wear.
          </p>
          <p className="mt-4 text-sm leading-8 text-brand-muted">
            Every collection is an ode to craftsmanship, individuality and
            the beauty of dressing with intention.
          </p>
          <Link to="/about" className="mt-9 inline-flex items-center gap-3 border-b border-brand-gold pb-2 text-[10px] tracking-[0.2em]">
            DISCOVER OUR STORY <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
