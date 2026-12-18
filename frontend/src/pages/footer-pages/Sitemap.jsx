import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

const groups = [
  { title: "SHOP & COLLECTIONS", links: [["Shop All Collections", "/shop"], ["New Arrivals", "/new-arrivals"], ["Chikankari", "/chikankari"], ["Sarees", "/sarees"], ["Anarkali", "/shop?category=Anarkali"], ["Best Sellers", "/shop?collection=best-sellers"], ["Exclusive Offers", "/offers"]] },
  { title: "OUR BRAND", links: [["Our Story", "/about"], ["Our Craftsmanship", "/our-craft"], ["Authenticity", "/authenticity"], ["Our Heritage", "/our-heritage"], ["Customer Stories", "/testimonials"], ["Sustainability", "/sustainability"], ["Blogs & Journal", "/blogs"], ["Careers", "/careers"]] },
  { title: "CUSTOMER CARE", links: [["Contact Us", "/contact"], ["Frequently Asked Questions", "/faq"], ["Track Your Order", "/track-order"], ["Size Guide", "/size-guide"]] },
  { title: "POLICIES & INFORMATION", links: [["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy-policy"], ["Shipping & Delivery", "/shipping-policy"], ["Returns & Refunds", "/return-policy"], ["Cancellation Policy", "/cancellation-policy"], ["Payment & Security", "/payment-security"], ["Grievance Redressal", "/grievance-redressal"]] }
]

export default function Sitemap() {
  return (
    <main className="min-h-[65vh] bg-[#F8F4EF] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-[#8B735D] hover:text-[#02142E]"><ArrowLeft size={15}/> Back to Home</Link>
        <header className="mt-10 border-b border-[#E5D9CD] pb-10 text-center">
          <p className="text-[10px] font-semibold tracking-[0.3em] text-[#A47C50]">LAKHNAVI LIBAAS</p>
          <h1 className="mt-4 font-display text-5xl text-[#02142E] sm:text-6xl">Explore Our Website</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#766B63]">Find our collections, discover our story and access customer care and important information.</p>
        </header>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map(group => (
            <section key={group.title}>
              <h2 className="mb-6 border-b border-[#D9BD91] pb-3 text-[11px] font-bold tracking-[0.15em] text-[#96764E]">{group.title}</h2>
              <ul className="space-y-4">
                {group.links.map(([label, href]) => (
                  <li key={href + label}><Link to={href} className="text-sm text-[#514943] transition hover:text-[#A17D4F]">{label} →</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="border-t border-[#E5D9CD] pt-8 text-center">
          <p className="font-display text-2xl text-[#02142E]">Need assistance?</p>
          <p className="mt-2 text-sm text-[#766B63]">Our customer care team is here to help.</p>
          <Link to="/contact" className="mt-5 inline-block bg-[#02142E] px-7 py-3 text-[11px] tracking-widest text-white hover:bg-[#96764E]">CONTACT US</Link>
        </div>
      </div>
    </main>
  )
}
