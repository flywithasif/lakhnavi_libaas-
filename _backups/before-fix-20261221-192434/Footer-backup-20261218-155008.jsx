import { Truck, ShieldCheck, CreditCard, Mail, Phone, MapPin, Clock } from "lucide-react"
import { Link } from "react-router-dom"

const columns = [
  {
    title: "QUICK LINKS",
    links: [
      ["What Is Lakhnavi Libaas", "/about"],
      ["Contact Us", "/contact"],
      ["Exclusive Offers", "/offers"],
      ["New Arrivals", "/new-arrivals"],
      ["Sitemap", "/sitemap"],
      ["Blogs", "/blogs"],
      ["FAQs", "/faq"],
      ["Order Tracking", "/track-order"],
      ["Shop All Collections", "/shop"]
    ]
  },
  {
    title: "BRAND",
    links: [
      ["About Us", "/about"],
      ["Who We Are", "/about"],
      ["Our Craftsmanship", "/our-craft"],
      ["Authenticity", "/authenticity"],
      ["Our Collections", "/shop"],
      ["Customer Stories", "/testimonials"],
      ["Our Heritage", "/our-heritage"],
      ["Sustainability", "/sustainability"],
      ["Careers", "/careers"]
    ]
  },
  {
    title: "CUSTOMER CARE",
    links: [
      ["Contact Us", "/contact"],
      ["Customer Support", "/contact"],
      ["FAQs", "/faq"],
      ["Order Tracking", "/track-order"],
      ["Shipping Information", "/shipping-policy"],
      ["Returns & Exchanges", "/return-policy"],
      ["Size Guide", "/size-guide"]
    ]
  },
  {
    title: "POLICIES & INFORMATION",
    links: [
      ["Cancellation & Return", "/return-policy"],
      ["Terms & Conditions", "/terms"],
      ["Shipping & Delivery", "/shipping-policy"],
      ["Return and Refund Policy", "/return-policy"],
      ["Payment & Security", "/payment-security"],
      ["Privacy Policy", "/privacy-policy"],
      ["Order Cancellation Policy", "/cancellation-policy"],
      ["Grievance Redressal", "/grievance-redressal"]
    ]
  }
]
const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    color: "#E4405F",
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    color: "#1877F2",
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z"/></svg>'
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/",
    color: "#FF0000",
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM9.6 15.5v-7l6 3.5z"/></svg>'
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/919217873328",
    color: "#25D366",
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8 8.2c.4-.7.8-.6 1.1-.6l.8 1.8-.8 1c.7 1.5 1.8 2.5 3.3 3.2l.9-.9 1.8.8"/></svg>'
  }
]

export default function Footer() {
  return (
    <footer className="w-full bg-[#26212A] text-white">
      {/* MAIN FOOTER */}
      <div className="mx-auto grid max-w-[1500px] gap-12 px-6 py-14 md:px-10 lg:grid-cols-[1.7fr_1fr_1fr_1fr_1.3fr] lg:gap-10 lg:py-16">
        <div>
          <img src="/logo/logo.png" alt="Lakhnavi Libaas" className="mb-5 h-16 w-auto object-contain" />
          <p className="mb-5 text-[10px] tracking-[0.28em] text-[#C6A77D]">THE ART OF ELEGANCE</p>
          <p className="max-w-sm text-sm leading-7 text-[#B8B1BC]">
            Discover the timeless beauty of Lucknowi Chikankari. Thoughtfully
            curated ethnic wear celebrating traditional craftsmanship and
            modern elegance.
          </p>
          <div className="mt-6 space-y-3 text-sm text-[#B8B1BC]">
            <a href="mailto:support@lakhnavilibaas.com" className="flex items-center gap-3 hover:text-[#E4C99B]">
              <Mail size={17} className="text-[#D58A58]" /> support@lakhnavilibaas.com
            </a>
            <a href="tel:+919217873328" className="flex items-center gap-3 hover:text-[#E4C99B]">
              <Phone size={17} className="text-[#D58A58]" /> +91-92178 73328
            </a>
            <a href="https://wa.me/919217873328" className="flex items-center gap-3 hover:text-[#E4C99B]">
              <span className="text-[#25D366]">●</span> WhatsApp Support
            </a>
            <p className="flex items-center gap-3">
              <MapPin size={17} className="text-[#D58A58]" /> Serving customers across India
            </p>
          </div>

          <h4 className="mt-8 text-xs font-bold tracking-widest text-[#E4C06A]">FOLLOW LAKHNAVI LIBAAS</h4>
          <div className="mt-4 flex gap-3">
            {socials.map(s => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer"
                aria-label={s.name} title={s.name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:border-transparent"
                style={{ color: s.color }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = s.color
                  e.currentTarget.style.color = "#FFFFFF"
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = "transparent"
                  e.currentTarget.style.color = s.color
                }}>
                <span className="h-5 w-5" dangerouslySetInnerHTML={{ __html: s.svg }} />
              </a>
            ))}
          </div>
        </div>

        {columns.map(col => (
          <div key={col.title}>
            <h3 className="mb-7 text-[11px] font-bold tracking-[0.13em] text-[#E4C06A]">{col.title}</h3>
            <ul className="space-y-5">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-[13px] text-[#B8B1BC] transition hover:text-[#E4C99B]">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>


      {/* CONTACT INFORMATION - SEPARATE SECTION */}
      <div className="border-b border-white/10 bg-[#211D25]">
        <div className="mx-auto grid max-w-[1500px] gap-6 px-6 py-8 text-sm md:grid-cols-2 lg:grid-cols-4 lg:px-10">
          <a href="tel:+919217873328" className="flex items-center gap-3 text-[#D6CFD9] hover:text-[#E4C99B]">
            <Phone size={19} className="text-[#D58A58]" />
            <span><span className="block text-[10px] tracking-widest text-[#938A99]">CALL</span>+91-92178 73328</span>
          </a>
          <a href="https://wa.me/919217873328" className="flex items-center gap-3 text-[#D6CFD9] hover:text-[#25D366]">
            <span className="text-xl text-[#25D366]">●</span>
            <span><span className="block text-[10px] tracking-widest text-[#938A99]">WHATSAPP</span>+91-92178 73328</span>
          </a>
          <a href="mailto:support@lakhnavilibaas.com" className="flex items-center gap-3 text-[#D6CFD9] hover:text-[#E4C99B]">
            <Mail size={19} className="text-[#D58A58]" />
            <span><span className="block text-[10px] tracking-widest text-[#938A99]">MAIL US</span>support@lakhnavilibaas.com</span>
          </a>
          <div className="flex items-center gap-3 text-[#D6CFD9]">
            <Clock size={19} className="text-[#D58A58]" />
            <span><span className="block text-[10px] tracking-widest text-[#938A99]">CUSTOMER CARE</span>10:30 AM – 6:30 PM IST</span>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="px-5 py-6 text-center">
        <p className="text-[10px] tracking-[0.15em] text-[#B8B1BC]">
          PAN-INDIA DELIVERY <span className="mx-2 text-[#D58A58]">|</span> COD AVAILABLE
        </p>
        <p className="mt-3 text-[10px] tracking-wider text-[#938A99]">
          © {new Date().getFullYear()} LAKHNAVI LIBAAS. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  )
}




