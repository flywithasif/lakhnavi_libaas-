import { Link, useLocation } from "react-router-dom"
import { ArrowLeft, Mail, Phone, MessageCircle } from "lucide-react"

const pages = {
  "/terms": {
    title: "Terms & Conditions",
    subtitle: "The terms that govern your use of Lakhnavi Libaas.",
    sections: [
      ["Website Use", "By using this website, you agree to use its services lawfully and provide accurate information when placing an order."],
      ["Orders & Pricing", "Product availability, descriptions and prices are displayed on the relevant product pages. An order is subject to confirmation."],
      ["Intellectual Property", "Website content, branding, product photography and designs may not be copied or reused without permission."],
      ["Support", "For questions about these terms, contact our customer care team."]
    ]
  },
  "/shipping-policy": {
    title: "Shipping & Delivery",
    subtitle: "Delivery information for orders across India.",
    sections: [
      ["Pan-India Delivery", "Lakhnavi Libaas aims to serve customers across India. Serviceability depends on the delivery PIN code."],
      ["Shipping Charges", "Applicable shipping charges, if any, will be shown at checkout before payment."],
      ["Delivery Updates", "Order and shipment updates will be shared using the contact details provided at checkout."],
      ["Need Help?", "Contact customer care for assistance with a delivery."]
    ]
  },
  "/return-policy": {
    title: "Returns & Refunds",
    subtitle: "Need help with an order? We are here to assist.",
    sections: [
      ["Return Requests", "Please contact customer care with your order number and details of the issue. Return eligibility will be assessed under the applicable product and order policy."],
      ["Damaged or Incorrect Items", "Please contact us promptly with clear photographs and your order details if an item arrives damaged or incorrect."],
      ["Refunds", "Where a refund is approved, the applicable refund method and processing details will be communicated to you."],
      ["Contact", "Email support@lakhnavilibaas.com for return and refund assistance."]
    ]
  },
  "/cancellation-policy": {
    title: "Cancellation Policy",
    subtitle: "Information about cancelling an order.",
    sections: [
      ["Cancellation Requests", "Contact customer care as soon as possible with your order number to request a cancellation."],
      ["Order Status", "Cancellation depends on the order's processing and dispatch status."],
      ["Refunds", "If cancellation is approved and payment has been collected, refund details will be shared with you."],
      ["Assistance", "Call or WhatsApp +91 92178 73328 for help."]
    ]
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    subtitle: "Your privacy matters to us.",
    sections: [
      ["Information We Collect", "Information you provide while browsing, creating an account, contacting us or placing an order may be used to provide our services."],
      ["How Information Is Used", "Information may be used for order processing, customer support, service improvement and relevant communications."],
      ["Data Protection", "We take reasonable steps to protect information and limit access to authorised purposes."],
      ["Your Questions", "For privacy-related questions, contact support@lakhnavilibaas.com."]
    ]
  },
  "/contact": {
    title: "Contact Us",
    subtitle: "We would love to hear from you.",
    sections: [
      ["Call Us", "+91 92178 73328"],
      ["WhatsApp", "Chat with our customer care team for order assistance."],
      ["Email", "support@lakhnavilibaas.com"],
      ["Customer Care Hours", "10:30 AM â€“ 6:30 PM IST"]
    ]
  },
  "/faq": {
    title: "Frequently Asked Questions",
    subtitle: "Quick answers to common questions.",
    sections: [
      ["Do you deliver across India?", "We aim to provide Pan-India delivery, subject to PIN code serviceability."],
      ["Is Cash on Delivery available?", "COD availability is subject to order and PIN code eligibility. Check checkout for available options."],
      ["How can I track my order?", "Use the order details shared with you or contact customer care for assistance."],
      ["How can I contact you?", "Call or WhatsApp +91 92178 73328 or email support@lakhnavilibaas.com."]
    ]
  },
  "/about": {
    title: "Our Story",
    subtitle: "The elegance of Indian craftsmanship.",
    sections: [
      ["Lakhnavi Libaas", "A celebration of timeless Indian ethnic wear, inspired by the graceful artistry and heritage of Lucknow."],
      ["Our Collection", "Explore Chikankari-inspired suits, sarees, Anarkalis and thoughtfully curated ethnic styles."],
      ["Our Promise", "We aim to make traditional elegance accessible through a thoughtful shopping experience."]
    ]
  },
  "/authenticity": {
    title: "Craftsmanship & Authenticity",
    subtitle: "Inspired by the heritage of Lucknow.",
    sections: [
      ["Inspired by Tradition", "Our collections celebrate the beauty of Indian ethnic design and Lucknowi-inspired craftsmanship."],
      ["Product Details", "Please refer to each product page for its specific fabric, embroidery, care and product information."],
      ["Questions", "Contact our team if you need help understanding a product before ordering."]
    ]
  },
  "/careers": {
    title: "Careers",
    subtitle: "Grow with Lakhnavi Libaas.",
    sections: [
      ["Work With Us", "We welcome interest from people passionate about Indian fashion, customer experience and e-commerce."],
      ["Get in Touch", "Share your profile and area of interest at support@lakhnavilibaas.com."]
    ]
  },
  "/track-order": {
    title: "Track Your Order",
    subtitle: "We are here to help you with your order.",
    sections: [
      ["Order Tracking", "For shipment updates, please check the order communication shared with your registered contact details."],
      ["Need Assistance?", "Contact +91 92178 73328 with your order number for tracking support."]
    ]
  },
  "/payment-security": {
    title: "Payment Information",
    subtitle: "Payment options available at checkout.",
    sections: [
      ["Payment Methods", "Available payment methods are displayed during checkout and may include UPI, cards, net banking and Cash on Delivery."],
      ["Secure Checkout", "Please use the checkout flow on our website and never share your OTP, PIN or password with anyone."],
      ["Payment Help", "For payment-related questions, contact support@lakhnavilibaas.com."]
    ],
  },
  "/offers": {
    title: "Exclusive Offers",
    subtitle: "Discover special offers from Lakhnavi Libaas.",
    sections: [["Coming Soon", "Our exclusive offers and promotions will be featured here."]]
  },
  "/new-arrivals": {
    title: "New Arrivals",
    subtitle: "Discover the latest additions to our collections.",
    sections: [["Coming Soon", "Our latest collections will be showcased here."]]
  },
  "/sitemap": {
    title: "Sitemap",
    subtitle: "Explore Lakhnavi Libaas.",
    sections: [["Website Navigation", "Browse our collections, brand pages, customer care and policies."]]
  },
  "/blogs": {
    title: "The Journal",
    subtitle: "Stories of fashion, culture and craftsmanship.",
    sections: [["Coming Soon", "Our editorial stories and fashion blogs will appear here."]]
  },
  "/our-craft": {
    title: "Our Craftsmanship",
    subtitle: "Celebrating the art of Indian craftsmanship.",
    sections: [["Coming Soon", "Discover the artistry and techniques behind our collections."]]
  },
  "/testimonials": {
    title: "Customer Stories",
    subtitle: "Experiences from the Lakhnavi Libaas community.",
    sections: [["Coming Soon", "Customer stories and verified feedback will be featured here."]]
  },
  "/our-heritage": {
    title: "Our Heritage",
    subtitle: "Inspired by the timeless elegance of Lucknow.",
    sections: [["Coming Soon", "Explore the heritage and inspiration behind our brand."]]
  },
  "/sustainability": {
    title: "Sustainability",
    subtitle: "Our approach to thoughtful fashion.",
    sections: [["Coming Soon", "Our sustainability initiatives and practices will be shared here."]]
  },
  "/size-guide": {
    title: "Size Guide",
    subtitle: "Find the right fit for your style.",
    sections: [["Coming Soon", "Detailed garment measurements and fitting guidance will be available here."]]
  },
  "/grievance-redressal": {
    title: "Grievance Redressal",
    subtitle: "A dedicated channel for customer concerns.",
    sections: [["Customer Grievances", "For assistance, contact support@lakhnavilibaas.com or call +91 92178 73328 during customer care hours, 10:30 AM to 6:30 PM IST."]]
  },
}

const sitemapGroups = [
  {
    title: "SHOP & COLLECTIONS",
    links: [
      ["Shop All Collections", "/shop"],
      ["New Arrivals", "/new-arrivals"],
      ["Chikankari", "/chikankari"],
      ["Sarees", "/sarees"],
      ["Anarkali", "/shop?category=Anarkali"],
      ["Best Sellers", "/shop?collection=best-sellers"],
      ["Exclusive Offers", "/offers"]
    ]
  },
  {
    title: "OUR BRAND",
    links: [
      ["Our Story", "/about"],
      ["Our Craftsmanship", "/our-craft"],
      ["Authenticity", "/authenticity"],
      ["Our Heritage", "/our-heritage"],
      ["Customer Stories", "/testimonials"],
      ["Sustainability", "/sustainability"],
      ["Blogs & Journal", "/blogs"],
      ["Careers", "/careers"]
    ]
  },
  {
    title: "CUSTOMER CARE",
    links: [
      ["Contact Us", "/contact"],
      ["Frequently Asked Questions", "/faq"],
      ["Track Your Order", "/track-order"],
      ["Size Guide", "/size-guide"]
    ]
  },
  {
    title: "POLICIES & INFORMATION",
    links: [
      ["Terms & Conditions", "/terms"],
      ["Privacy Policy", "/privacy-policy"],
      ["Shipping & Delivery", "/shipping-policy"],
      ["Returns & Refunds", "/return-policy"],
      ["Cancellation Policy", "/cancellation-policy"],
      ["Payment & Security", "/payment-security"],
      ["Grievance Redressal", "/grievance-redressal"]
    ]
  }
]
export default function InformationPage() {
  const location = useLocation()
  const page = pages[location.pathname] || pages["/contact"]

  if (location.pathname === "/sitemap") {
    return (
      <main className="min-h-[65vh] bg-[#F8F4EF] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Link to="/" className="text-xs text-[#8B735D] hover:text-[#02142E]">
            ← Back to Home
          </Link>

          <div className="mt-10 border-b border-[#E5D9CD] pb-10 text-center">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-[#A47C50]">
              LAKHNAVI LIBAAS
            </p>
            <h1 className="mt-4 font-display text-5xl text-[#02142E] sm:text-6xl">
              Explore Our Website
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#766B63]">
              Find our collections, discover our story and access customer care
              and important information.
            </p>
          </div>

          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {sitemapGroups.map(group => (
              <section key={group.title}>
                <h2 className="mb-6 border-b border-[#D9BD91] pb-3 text-[11px] font-bold tracking-[0.15em] text-[#96764E]">
                  {group.title}
                </h2>
                <ul className="space-y-4">
                  {group.links.map(([label, href]) => (
                    <li key={href + label}>
                      <Link
                        to={href}
                        className="text-sm text-[#514943] transition hover:text-[#A17D4F]"
                      >
                        {label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="border-t border-[#E5D9CD] pt-8 text-center">
            <p className="font-display text-2xl text-[#02142E]">
              Need assistance?
            </p>
            <p className="mt-2 text-sm text-[#766B63]">
              Our customer care team is here to help.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-block bg-[#02142E] px-7 py-3 text-[11px] tracking-widest text-white transition hover:bg-[#96764E]"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[65vh] bg-[#F8F4EF] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-[#8B735D] hover:text-[#02142E]">
          <ArrowLeft size={15} /> Back to Home
        </Link>
        <p className="mt-10 text-[10px] font-semibold tracking-[0.3em] text-[#A47C50]">LAKHNAVI LIBAAS</p>
        <h1 className="mt-3 font-display text-4xl text-[#02142E] sm:text-5xl">{page.title}</h1>
        <p className="mt-4 text-sm text-[#766B63]">{page.subtitle}</p>

        <div className="mt-10 space-y-7">
          {page.sections.map(([heading, content]) => (
            <section key={heading} className="border-b border-[#E5D9CD] pb-6">
              <h2 className="font-display text-xl text-[#02142E]">{heading}</h2>
              <p className="mt-3 text-sm leading-7 text-[#655D57]">{content}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-5 text-sm text-[#02142E]">
          <a href="tel:+919217873328" className="inline-flex items-center gap-2"><Phone size={16}/> Call Us</a>
          <a href="https://wa.me/919217873328" className="inline-flex items-center gap-2"><MessageCircle size={16}/> WhatsApp</a>
          <a href="mailto:support@lakhnavilibaas.com" className="inline-flex items-center gap-2"><Mail size={16}/> Email Us</a>
        </div>
      </div>
    </main>
  )
}

