import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { categories } from "../../data/products"
import SectionHeading from "../common/SectionHeading"

export default function CategoryShowcase() {
  return (
    <section className="bg-brand-ivory px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        eyebrow="CURATED FOR YOU"
        title="A World of Timeless Beauty"
        description="Explore collections that celebrate the grace, detail and artistry of Indian craftsmanship."
      />

      <div className="mx-auto mt-14 grid max-w-[1400px] gap-5 md:grid-cols-3">
        {categories.map((category, index) => (
          <Link to={category.link} key={category.name} className="group">
            <div className={`relative overflow-hidden bg-[#eee8df] ${index === 1 ? "md:mt-12" : ""}`}>
              <img src={category.image} alt={category.name}
                className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6 text-white md:p-8">
                <div>
                  <p className="mb-2 text-[9px] tracking-[0.25em] text-white/80">{category.subtitle}</p>
                  <h3 className="font-display text-4xl md:text-5xl">{category.name}</h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 transition group-hover:bg-white group-hover:text-brand-dark">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
