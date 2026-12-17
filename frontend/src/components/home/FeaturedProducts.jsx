import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { products } from "../../data/products"
import ProductCard from "../product/ProductCard"
import SectionHeading from "../common/SectionHeading"

export default function FeaturedProducts() {
  return (
    <section className="bg-[#f3efe8] px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          eyebrow="THE SIGNATURE EDIT"
          title="Pieces to Treasure"
          description="Thoughtfully selected pieces, made to become a part of your most beautiful moments."
        />

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>

        <div className="mt-14 text-center">
          <Link to="/shop"
            className="inline-flex items-center gap-4 border-b border-brand-gold pb-2 text-[10px] tracking-[0.2em] transition hover:text-brand-gold">
            EXPLORE ALL COLLECTIONS <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
