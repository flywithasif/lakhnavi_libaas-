import { Link } from "react-router-dom"
import { Camera as Instagram, Users as Facebook, ArrowUpRight } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-brand-dark px-6 pb-8 pt-16 text-brand-ivory md:px-12 md:pt-20">
      <div className="mx-auto grid max-w-[1400px] gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <Link to="/" className="font-display text-4xl">Lakhnavi Libaas</Link>
          <p className="mt-5 max-w-sm text-xs leading-7 text-white/55">
            Celebrating the timeless artistry of Lucknow. Discover clothing
            crafted with heritage, elegance and a love for detail.
          </p>
          <div className="mt-6 flex gap-5">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /></a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={19} /></a>
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-[10px] tracking-[0.2em] text-brand-gold">EXPLORE</h3>
          <div className="flex flex-col gap-4 text-xs text-white/65">
            <Link to="/shop">All Collections</Link>
            <Link to="/chikankari">Chikankari</Link>
            <Link to="/sarees">Sarees</Link>
            <Link to="/about">Our Story</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-[10px] tracking-[0.2em] text-brand-gold">CLIENT CARE</h3>
          <div className="flex flex-col gap-4 text-xs text-white/65">
            <Link to="/contact">Contact Us</Link>
            <Link to="/shipping">Shipping Information</Link>
            <Link to="/returns">Returns & Exchanges</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-4 pt-7 text-[9px] tracking-[0.12em] text-white/45 sm:flex-row">
        <p>© {new Date().getFullYear()} LAKHNAVI LIBAAS. ALL RIGHTS RESERVED.</p>
        <p>CRAFTED WITH AN APPRECIATION FOR TRADITION.</p>
      </div>
    </footer>
  )
}

